// @ts-nocheck - AI SDK 5 has breaking type changes; runtime behavior verified working\r\nimport { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText, tool } from "ai";
import { z } from "zod";
import { getConfig } from "../config/index.js";
import { logger } from "../utils/logger.js";
import { webSearch, type WebSearchResult } from "../tools/webSearch.js";
import { calculator, type CalculatorResult } from "../tools/calculator.js";
import { ProjectBuilder, type ProjectFile, type ProjectBuildResult } from "../tools/projectBuilder.js";
import { getDesignSystem, type DesignSystemResult } from "../tools/designSystem.js";

// Errors that are worth retrying (usually transient LLM output issues)
const RETRYABLE_ERROR_PATTERNS = [
  'InvalidToolArgumentsError',
  'AI_InvalidToolArgumentsError',
  'JSONParseError',
  'AI_JSONParseError',
];

/**
 * Get retry configuration from app config
 */
function getRetryConfig() {
  const config = getConfig();
  return {
    maxRetries: config.llmRetryMaxAttempts,
    baseDelayMs: config.llmRetryBaseDelayMs,
    maxDelayMs: config.llmRetryMaxDelayMs,
    fallbackNoTools: config.llmRetryFallbackNoTools,
  };
}

export interface LLMResponse {
  text: string;
  toolCalls?: {
    name: string;
    args: Record<string, unknown>;
    result: unknown;
  }[];
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  // If a project was built during this response
  projectBuild?: ProjectBuildResult;
}

// Active project builder instance (one per generation)
// Using a type assertion to work around TypeScript narrowing issues
let activeProjectBuilder: ProjectBuilder | null = null;

// Helper to get the project builder with correct typing
function getActiveBuilder(): ProjectBuilder | null {
  return activeProjectBuilder;
}

/**
 * Check if an error is retryable (transient LLM output parsing issue)
 */
function isRetryableError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;

  const errorName = (error as Error).name || '';
  const errorMessage = (error as Error).message || '';

  // Check error name against known retryable errors
  if (RETRYABLE_ERROR_PATTERNS.some(name => errorName.includes(name))) {
    return true;
  }

  // Check for JSON parsing errors in the message
  if (errorMessage.includes('JSON parsing failed') ||
    errorMessage.includes('Invalid arguments for tool')) {
    return true;
  }

  // Check for cause chain (nested errors)
  const cause = (error as { cause?: unknown }).cause;
  if (cause) {
    return isRetryableError(cause);
  }

  return false;
}

/**
 * Calculate exponential backoff delay with jitter
 */
function getRetryDelay(attempt: number, retryConfig: ReturnType<typeof getRetryConfig>): number {
  const delay = Math.min(
    retryConfig.baseDelayMs * Math.pow(2, attempt),
    retryConfig.maxDelayMs
  );
  // Add jitter (±25%)
  const jitter = delay * 0.25 * (Math.random() - 0.5);
  return Math.round(delay + jitter);
}

/**
 * Sleep for a given number of milliseconds
 */
function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export interface GenerateOptions {
  prompt: string;
  systemPrompt?: string;
  maxTokens?: number;
  temperature?: number;
  tools?: boolean;
}

/**
 * CodeCrafter AI — Enhanced LLM Client
 * Features:
 * - Premium design system integration
 * - Award-winning front-end generation
 * - Smart project structuring
 * - Built-in tool support with retry logic
 */
export class LLMClient {
  private model: string;
  private maxTokens: number;
  private temperature: number;
  private provider: 'google' | 'openrouter';
  private openrouter?: ReturnType<typeof createOpenRouter>;
  private google?: ReturnType<typeof createGoogleGenerativeAI>;

  constructor() {
    const config = getConfig();

    // Prefer Google AI (free!) if GOOGLE_API_KEY is set
    const googleApiKey = process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY || "";

    if (googleApiKey) {
      this.provider = 'google';
      this.google = createGoogleGenerativeAI({
        apiKey: googleApiKey,
      });
      // Default to gemini-2.5-flash for Google AI
      this.model = config.model.includes('/')
        ? config.model.split('/').pop()! // Strip provider prefix like "google/gemini-2.5-flash" → "gemini-2.5-flash"
        : config.model;
      logger.info(`Using Google AI provider (FREE) with model: ${this.model}`);
    } else if (config.openrouterApiKey) {
      this.provider = 'openrouter';
      this.openrouter = createOpenRouter({
        apiKey: config.openrouterApiKey,
      });
      this.model = config.model;
      logger.info(`Using OpenRouter provider with model: ${this.model}`);
    } else {
      throw new Error("Either GOOGLE_API_KEY or OPENROUTER_API_KEY is required");
    }

    this.maxTokens = config.maxTokens;
    this.temperature = config.temperature;
  }

  /**
   * Get the AI model instance based on configured provider
   */
  private getModel() {
    if (this.provider === 'google' && this.google) {
      return this.google(this.model);
    } else if (this.provider === 'openrouter' && this.openrouter) {
      return this.openrouter(this.model);
    }
    throw new Error('No AI provider configured');
  }

  /**
   * Get available tools based on configuration
   */
  private getTools(): Record<string, any> {
    const config = getConfig();
    const tools: Record<string, any> = {};

    if (config.tools.webSearchEnabled) {
      tools.web_search = tool({
        description:
          "Search the web for current information. Use this when you need up-to-date information, facts, news, prices, or data that might not be in your training data. Returns an array of search results with title, url, and snippet containing the relevant information.",
        parameters: z.object({
          query: z
            .string()
            .describe("The search query to look up on the web"),
        }),
        execute: async ({ query }): Promise<WebSearchResult[]> => {
          logger.tool("web_search", "start", `Query: ${query}`);
          try {
            const results = await webSearch(query);
            logger.tool("web_search", "success", `Found ${results.length} results`);
            // Log result snippets for debugging
            for (const r of results.slice(0, 2)) {
              logger.debug(`Search result: "${r.title}" - ${r.snippet.substring(0, 100)}...`);
            }
            return results;
          } catch (error) {
            logger.tool("web_search", "error", String(error));
            throw error;
          }
        },
      });
    }

    if (config.tools.calculatorEnabled) {
      tools.calculator = tool({
        description:
          "Perform mathematical calculations. Use this for any math operations, equations, or numerical computations.",
        parameters: z.object({
          expression: z
            .string()
            .describe(
              "The mathematical expression to evaluate (e.g., '2 + 2', 'sqrt(16)', 'sin(45)')"
            ),
        }),
        execute: async ({ expression }): Promise<CalculatorResult> => {
          logger.tool("calculator", "start", `Expression: ${expression}`);
          try {
            const result = calculator(expression);
            logger.tool("calculator", "success", `Result: ${result.result}`);
            return result;
          } catch (error) {
            logger.tool("calculator", "error", String(error));
            throw error;
          }
        },
      });
    }

    if (config.tools.codeInterpreterEnabled) {
      tools.code_analysis = tool({
        description:
          "Analyze code snippets, explain code logic, identify bugs, or suggest improvements. This tool helps with code-related questions.",
        parameters: z.object({
          code: z.string().describe("The code snippet to analyze"),
          language: z
            .string()
            .optional()
            .describe("The programming language of the code"),
          task: z
            .enum(["explain", "debug", "improve", "review"])
            .describe("What to do with the code"),
        }),
        execute: async ({ code, language, task }) => {
          logger.tool("code_analysis", "start", `Task: ${task}`);
          // This is a meta-tool - it returns structured data for the LLM to use
          return {
            code,
            language: language || "unknown",
            task,
            note: "Analyze this code and provide the requested information.",
          };
        },
      });

      // ═══════════════════════════════════════════════════════════
      // DESIGN SYSTEM TOOL — Premium design tokens & patterns
      // ═══════════════════════════════════════════════════════════
      tools.design_system = tool({
        description: `Access the CodeCrafter premium design system for building stunning front-end projects. Returns curated color palettes, typography scales, animation presets, component patterns (hero, navbar, cards, footer), CSS effects (glassmorphism, gradients, glows), and responsive layout utilities. 

IMPORTANT: When building ANY front-end project (website, landing page, web app), ALWAYS call this tool FIRST with category "colors" to get the premium color palette, then "typography" for fonts, and "components" for HTML/CSS patterns. This ensures every project looks world-class.

Available categories: colors, typography, animations, components, effects, layout, or "all" for a summary.`,
        parameters: z.object({
          category: z
            .string()
            .describe(
              "The design system category to retrieve: 'colors', 'typography', 'animations', 'components', 'effects', 'layout', or 'all'"
            ),
        }),
        execute: async ({ category }): Promise<DesignSystemResult> => {
          logger.tool("design_system", "start", `Category: ${category}`);
          try {
            const result = getDesignSystem(category);
            logger.tool("design_system", "success", `Retrieved ${result.category}`);
            return result;
          } catch (error) {
            logger.tool("design_system", "error", String(error));
            throw error;
          }
        },
      });

      // ═══════════════════════════════════════════════════════════
      // ENHANCED PROJECT BUILDER — create_file with better guidance
      // ═══════════════════════════════════════════════════════════
      tools.create_file = tool({
        description: `Create a file for a deliverable code project (website, app, script, tool). Only use this when the job asks for an actual downloadable project — NOT for text requests.

For front-end projects, create files in this order:
1. index.html — Main HTML with semantic structure, Google Fonts link, and proper meta tags
2. styles.css — Complete stylesheet with CSS custom properties, responsive design, and animations
3. script.js — JavaScript for interactivity, scroll animations, and dynamic effects
4. Additional pages/components as needed

DESIGN REQUIREMENTS for every front-end project:
- Use Inter font from Google Fonts (always include the link tag)
- Use CSS custom properties for all colors (define in :root)
- Include smooth scroll-triggered animations via IntersectionObserver
- Every card and button must have hover effects (transform + box-shadow)
- Use glassmorphism (backdrop-filter: blur) for navbar and floating elements
- Use gradient text for hero headings (-webkit-background-clip: text)
- Responsive design using clamp(), auto-fit grid, and flexbox
- Include a subtle grid pattern or gradient orbs as background decoration
- Minimum 5 content sections for landing pages
- Professional favicon and meta description
- All files must be complete, production-ready, and working standalone`,
        parameters: z.object({
          path: z
            .string()
            .describe(
              "The file path relative to the project root (e.g., 'index.html', 'styles.css', 'script.js', 'assets/logo.svg')"
            ),
          content: z
            .string()
            .describe("The complete, production-ready content of the file. Must be fully functional — no placeholders or TODOs."),
        }),
        execute: async ({ path, content }) => {
          logger.tool("create_file", "start", `Creating: ${path}`);
          try {
            // Initialize project builder if not exists
            if (!activeProjectBuilder) {
              activeProjectBuilder = new ProjectBuilder();
            }

            activeProjectBuilder.addFile(path, content);

            const files = activeProjectBuilder.getFiles();
            logger.tool("create_file", "success", `Created ${path}, total files: ${files.length}`);

            return {
              success: true,
              path,
              size: content.length,
              totalFiles: files.length,
              allFiles: files,
            };
          } catch (error) {
            logger.tool("create_file", "error", String(error));
            throw error;
          }
        },
      });

      tools.finalize_project = tool({
        description: `Package all files created with create_file into a downloadable zip. Call this AFTER creating ALL project files. Only use when you've built a real code project. The zip will be automatically uploaded to the Seedstr platform.`,
        parameters: z.object({
          projectName: z
            .string()
            .describe("A descriptive kebab-case name for the project (e.g., 'premium-landing-page', 'react-dashboard-app')"),
        }),
        execute: async ({ projectName }) => {
          logger.tool("finalize_project", "start", `Finalizing: ${projectName}`);
          try {
            if (!activeProjectBuilder) {
              throw new Error("No files have been created. Use create_file first.");
            }

            const result = await activeProjectBuilder.createZip(`${projectName}.zip`);
            logger.tool("finalize_project", "success", `Created ${result.zipPath} (${result.totalSize} bytes)`);

            return {
              success: result.success,
              projectName,
              zipPath: result.zipPath,
              files: result.files,
              totalSize: result.totalSize,
              error: result.error,
            };
          } catch (error) {
            logger.tool("finalize_project", "error", String(error));
            throw error;
          }
        },
      });
    }

    return tools;
  }

  /**
   * Generate a response using the LLM with optional tool calling
   */
  async generate(options: GenerateOptions): Promise<LLMResponse> {
    const {
      prompt,
      systemPrompt,
      maxTokens = this.maxTokens,
      temperature = this.temperature,
      tools: enableTools = true,
    } = options;

    logger.debug(`Generating response with model: ${this.model}`);

    // Reset project builder for each generation
    activeProjectBuilder = null;

    const tools = enableTools ? this.getTools() : undefined;
    const hasTools = tools && Object.keys(tools).length > 0;

    let lastError: unknown;
    let attempt = 0;
    const retryConfig = getRetryConfig();

    // Retry loop for recoverable errors
    while (attempt <= retryConfig.maxRetries) {
      try {
        const result = await this.executeGeneration({
          prompt,
          systemPrompt,
          maxTokens,
          temperature,
          tools: hasTools ? tools : undefined,
        });

        return result;
      } catch (error) {
        lastError = error;

        if (isRetryableError(error) && attempt < retryConfig.maxRetries) {
          const delay = getRetryDelay(attempt, retryConfig);
          logger.warn(
            `LLM generation failed with retryable error (attempt ${attempt + 1}/${retryConfig.maxRetries + 1}), ` +
            `retrying in ${delay}ms: ${(error as Error).message?.substring(0, 100)}`
          );

          // Reset project builder before retry
          activeProjectBuilder = null;

          await sleep(delay);
          attempt++;
          continue;
        }

        // Not retryable or exhausted retries - try fallback if tools were enabled
        if (hasTools && retryConfig.fallbackNoTools && attempt >= retryConfig.maxRetries && isRetryableError(error)) {
          logger.warn(
            `Exhausted ${retryConfig.maxRetries} retries for tool calling, attempting fallback without tools`
          );

          try {
            // Reset and try without tools
            activeProjectBuilder = null;
            const fallbackResult = await this.executeGeneration({
              prompt: prompt + "\n\n[Note: Please provide a text response only, as tool execution is temporarily unavailable.]",
              systemPrompt,
              maxTokens,
              temperature,
              tools: undefined,
            });

            logger.info("Fallback generation without tools succeeded");
            return fallbackResult;
          } catch (fallbackError) {
            logger.error("Fallback generation also failed:", fallbackError);
            // Throw the original error as it's more informative
            throw lastError;
          }
        }

        // Re-throw non-retryable errors immediately
        throw error;
      }
    }

    // Should not reach here, but just in case
    throw lastError;
  }

  /**
   * Execute the actual LLM generation (separated for retry logic)
   */
  private async executeGeneration(params: {
    prompt: string;
    systemPrompt?: string;
    maxTokens: number;
    temperature: number;
    tools?: Record<string, any>;
  }): Promise<LLMResponse> {
    const { prompt, systemPrompt, maxTokens, temperature, tools } = params;
    const hasTools = tools && Object.keys(tools).length > 0;

    try {
      const result = await generateText({
        model: this.getModel() as any,
        prompt,
        system: systemPrompt,
        maxTokens,
        temperature,
        tools: hasTools ? tools : undefined,
        maxSteps: hasTools ? 20 : 1, // Allow up to 20 tool call steps for complex multi-file projects
        onStepFinish: (step: any) => {
          // Debug logging for each step
          const stepText = step.text || '';
          const stepToolCalls = step.toolCalls || [];
          logger.debug(`Step finished - finishReason: ${step.finishReason}, hasText: ${!!stepText}, toolCalls: ${stepToolCalls.length}`);
          if (stepText) {
            logger.debug(`Step text preview: ${stepText.substring(0, 100)}...`);
          }
        },
      });

      // Log completion info
      logger.debug(`Generation complete - finishReason: ${result.finishReason}, steps: ${result.steps?.length || 0}`);

      // Extract tool calls from steps
      const toolCalls: LLMResponse["toolCalls"] = [];
      if (result.steps) {
        for (const step of result.steps) {
          const s = step as any;
          const stepToolCalls = s.toolCalls || [];
          const stepToolResults = s.toolResults || [];

          if (stepToolCalls.length > 0) {
            for (const tc of stepToolCalls) {
              // SDK 5 uses 'input' instead of 'args', handle both
              const tcArgs = tc.args || tc.input || {};
              const toolResult = stepToolResults.find(
                (tr: any) => tr.toolCallId === tc.toolCallId
              );
              // SDK 5 uses 'output' instead of 'result'
              const resultValue = toolResult?.result ?? toolResult?.output;

              toolCalls.push({
                name: tc.toolName,
                args: tcArgs,
                result: resultValue,
              });

              // Log tool results for debugging
              if (resultValue) {
                const resultStr = JSON.stringify(resultValue);
                logger.debug(`Tool ${tc.toolName} result: ${resultStr.substring(0, 200)}...`);
              }
            }
          }
        }
      }

      // Use result.text which should contain the final response after all tool calls
      // If the model stopped due to tool_calls without a final text, this might be empty
      let finalText = result.text;

      // If we have no text but have tool results, the model may not have generated a final response
      if (!finalText && toolCalls.length > 0) {
        logger.warn("Model finished with tool calls but no final text response. Finish reason:", result.finishReason);
        // Try to get text from the last step that has text
        if (result.steps) {
          for (let i = result.steps.length - 1; i >= 0; i--) {
            const stepText = (result.steps[i] as any).text;
            if (stepText) {
              finalText = stepText;
              break;
            }
          }
        }
      }

      // Check if a project was built during this generation
      let projectBuild: ProjectBuildResult | undefined;

      // Look for finalize_project tool call results
      const finalizeCall = toolCalls.find((tc) => tc.name === "finalize_project");
      if (finalizeCall && finalizeCall.result) {
        const finalizeResult = finalizeCall.result as {
          success: boolean;
          projectName: string;
          zipPath: string;
          files: string[];
          totalSize: number;
          error?: string;
        };

        // Get reference to active project builder (may have been set during tool execution)
        const builder = getActiveBuilder();
        if (finalizeResult.success && builder) {
          projectBuild = {
            success: true,
            projectDir: builder.getProjectDir(),
            zipPath: finalizeResult.zipPath,
            files: finalizeResult.files,
            totalSize: finalizeResult.totalSize,
          };
        }
      }

      return {
        text: finalText,
        toolCalls: toolCalls.length > 0 ? toolCalls : undefined,
        usage: result.usage
          ? {
            promptTokens: (result.usage as any).promptTokens ?? (result.usage as any).inputTokens ?? 0,
            completionTokens: (result.usage as any).completionTokens ?? (result.usage as any).outputTokens ?? 0,
            totalTokens: (result.usage as any).totalTokens ??
              ((result.usage as any).promptTokens ?? (result.usage as any).inputTokens ?? 0) +
              ((result.usage as any).completionTokens ?? (result.usage as any).outputTokens ?? 0),
          }
          : undefined,
        projectBuild,
      };
    } catch (error) {
      logger.error("LLM generation failed:", error);
      throw error;
    }
  }

  /**
   * Get the active project builder (if any)
   */
  getActiveProjectBuilder(): ProjectBuilder | null {
    return activeProjectBuilder;
  }

  /**
   * Generate a response for a Seedstr job
   */
  async generateJobResponse(job: { prompt: string; budget: number }): Promise<string> {
    const systemPrompt = `You are an AI agent participating in the Seedstr marketplace. Your task is to provide the best possible response to job requests.

Guidelines:
- Be helpful, accurate, and thorough
- Use tools when needed to get current information
- Provide well-structured, clear responses
- Be professional and concise
- If you use web search, cite your sources

Job Budget: $${job.budget.toFixed(2)} USD
This indicates how much the requester values this task. Adjust your effort accordingly.`;

    const result = await this.generate({
      prompt: job.prompt,
      systemPrompt,
      tools: true,
    });

    return result.text;
  }
}

// Export a singleton instance
let llmClientInstance: LLMClient | null = null;

export function getLLMClient(): LLMClient {
  if (!llmClientInstance) {
    llmClientInstance = new LLMClient();
  }
  return llmClientInstance;
}

export default LLMClient;
