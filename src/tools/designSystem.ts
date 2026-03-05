/**
 * Design System Tool - Provides premium design tokens, component patterns,
 * and modern CSS utilities for building stunning web interfaces.
 * 
 * This tool gives the LLM access to a curated design system so it can
 * produce visually exceptional front-end code consistently.
 */

export interface DesignSystemResult {
  category: string;
  tokens: Record<string, string | Record<string, string>>;
  cssSnippets: string[];
  recommendations: string[];
}

/**
 * Premium color palettes for different themes
 */
const COLOR_PALETTES = {
  midnight: {
    background: '#0a0a0f',
    surface: '#13131a',
    surfaceHover: '#1a1a24',
    border: 'rgba(255,255,255,0.06)',
    borderHover: 'rgba(255,255,255,0.12)',
    text: '#e8e8ed',
    textSecondary: '#8b8b9e',
    textMuted: '#5a5a6e',
    primary: '#6366f1',
    primaryHover: '#818cf8',
    primaryGlow: 'rgba(99,102,241,0.15)',
    accent: '#06b6d4',
    accentGlow: 'rgba(6,182,212,0.15)',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    gradient1: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
    gradient2: 'linear-gradient(135deg, #0a0a0f 0%, #1e1b4b 100%)',
    gradientText: 'linear-gradient(135deg, #c7d2fe 0%, #818cf8 50%, #06b6d4 100%)',
  },
  aurora: {
    background: '#0f172a',
    surface: '#1e293b',
    surfaceHover: '#334155',
    border: 'rgba(148,163,184,0.1)',
    borderHover: 'rgba(148,163,184,0.2)',
    text: '#f1f5f9',
    textSecondary: '#94a3b8',
    textMuted: '#64748b',
    primary: '#3b82f6',
    primaryHover: '#60a5fa',
    primaryGlow: 'rgba(59,130,246,0.15)',
    accent: '#a855f7',
    accentGlow: 'rgba(168,85,247,0.15)',
    success: '#22c55e',
    warning: '#eab308',
    error: '#ef4444',
    gradient1: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
    gradient2: 'linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)',
    gradientText: 'linear-gradient(135deg, #93c5fd 0%, #c4b5fd 50%, #f9a8d4 100%)',
  },
  ember: {
    background: '#0c0a09',
    surface: '#1c1917',
    surfaceHover: '#292524',
    border: 'rgba(245,158,11,0.1)',
    borderHover: 'rgba(245,158,11,0.2)',
    text: '#fafaf9',
    textSecondary: '#a8a29e',
    textMuted: '#78716c',
    primary: '#f97316',
    primaryHover: '#fb923c',
    primaryGlow: 'rgba(249,115,22,0.15)',
    accent: '#ef4444',
    accentGlow: 'rgba(239,68,68,0.15)',
    success: '#22c55e',
    warning: '#eab308',
    error: '#dc2626',
    gradient1: 'linear-gradient(135deg, #f97316 0%, #ef4444 50%, #ec4899 100%)',
    gradient2: 'linear-gradient(135deg, #0c0a09 0%, #1c1917 100%)',
    gradientText: 'linear-gradient(135deg, #fed7aa 0%, #fca5a5 50%, #f9a8d4 100%)',
  },
  ocean: {
    background: '#f8fafc',
    surface: '#ffffff',
    surfaceHover: '#f1f5f9',
    border: 'rgba(15,23,42,0.08)',
    borderHover: 'rgba(15,23,42,0.15)',
    text: '#0f172a',
    textSecondary: '#475569',
    textMuted: '#94a3b8',
    primary: '#0ea5e9',
    primaryHover: '#38bdf8',
    primaryGlow: 'rgba(14,165,233,0.1)',
    accent: '#6366f1',
    accentGlow: 'rgba(99,102,241,0.1)',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    gradient1: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
    gradient2: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)',
    gradientText: 'linear-gradient(135deg, #0369a1 0%, #4f46e5 100%)',
  },
};

/**
 * Typography scale
 */
const TYPOGRAPHY = {
  fontStack: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  monoStack: "'JetBrains Mono', 'Fira Code', 'SF Mono', Consolas, monospace",
  sizes: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
    '7xl': '4.5rem',   // 72px
  },
  lineHeights: {
    tight: '1.1',
    snug: '1.25',
    normal: '1.5',
    relaxed: '1.65',
  },
  weights: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
};

/**
 * Spacing & Layout
 */
const SPACING = {
  containerWidth: '1200px',
  sectionPadding: 'clamp(3rem, 8vw, 7rem)',
  cardRadius: '16px',
  buttonRadius: '12px',
  inputRadius: '10px',
  gap: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
};

/**
 * Animation presets
 */
const ANIMATIONS = {
  transitions: {
    fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
    normal: '250ms cubic-bezier(0.4, 0, 0.2, 1)',
    slow: '400ms cubic-bezier(0.4, 0, 0.2, 1)',
    spring: '500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
  },
  keyframes: {
    fadeIn: `@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`,
    fadeInUp: `@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`,
    fadeInDown: `@keyframes fadeInDown { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }`,
    scaleIn: `@keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }`,
    slideInLeft: `@keyframes slideInLeft { from { opacity: 0; transform: translateX(-30px); } to { opacity: 1; transform: translateX(0); } }`,
    slideInRight: `@keyframes slideInRight { from { opacity: 0; transform: translateX(30px); } to { opacity: 1; transform: translateX(0); } }`,
    pulse: `@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.7; } }`,
    shimmer: `@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`,
    float: `@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }`,
    gradientFlow: `@keyframes gradientFlow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }`,
  },
};

/**
 * CSS utility snippets for common premium patterns
 */
const CSS_PATTERNS = {
  glassmorphism: `
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  `,
  glassmorphismLight: `
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  `,
  cardElevation: `
    box-shadow: 0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.04);
    transition: box-shadow 250ms ease, transform 250ms ease;
  `,
  cardElevationHover: `
    box-shadow: 0 8px 30px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06);
    transform: translateY(-2px);
  `,
  textGradient: `
    background: var(--gradient-text);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  `,
  glowEffect: `
    box-shadow: 0 0 20px var(--primary-glow), 0 0 60px var(--primary-glow);
  `,
  borderGlow: `
    position: relative;
    &::before {
      content: '';
      position: absolute;
      inset: -1px;
      border-radius: inherit;
      background: var(--gradient-1);
      z-index: -1;
      opacity: 0;
      transition: opacity 300ms ease;
    }
    &:hover::before { opacity: 1; }
  `,
  scrollbarHidden: `
    scrollbar-width: none;
    -ms-overflow-style: none;
    &::-webkit-scrollbar { display: none; }
  `,
  smoothScroll: `
    scroll-behavior: smooth;
    scroll-padding-top: 80px;
  `,
  focusRing: `
    &:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }
  `,
};

/**
 * HTML component pattern templates
 */
const COMPONENT_PATTERNS = {
  heroSection: `<!-- Premium hero with gradient text and animated background -->
<section class="hero">
  <div class="hero-bg-effects">
    <div class="gradient-orb orb-1"></div>
    <div class="gradient-orb orb-2"></div>
    <div class="grid-pattern"></div>
  </div>
  <div class="container">
    <span class="hero-badge">✨ Badge Text</span>
    <h1 class="hero-title">
      <span class="gradient-text">Headline</span>
      <br>Subheadline
    </h1>
    <p class="hero-description">Description text</p>
    <div class="hero-cta">
      <button class="btn btn-primary">Primary Action</button>
      <button class="btn btn-secondary">Secondary Action</button>
    </div>
  </div>
</section>`,
  featureCard: `<!-- Glassmorphic feature card with icon and hover effect -->
<div class="feature-card">
  <div class="feature-icon">
    <svg><!-- icon --></svg>
  </div>
  <h3 class="feature-title">Feature Title</h3>
  <p class="feature-description">Feature description</p>
</div>`,
  navbar: `<!-- Sticky transparent navbar with blur -->
<nav class="navbar">
  <div class="container nav-content">
    <a href="#" class="nav-logo">
      <span class="logo-icon">◆</span>
      <span class="logo-text">Brand</span>
    </a>
    <div class="nav-links">
      <a href="#features" class="nav-link">Features</a>
      <a href="#pricing" class="nav-link">Pricing</a>
      <a href="#about" class="nav-link">About</a>
    </div>
    <button class="btn btn-primary btn-sm">Get Started</button>
  </div>
</nav>`,
  pricingCard: `<!-- Premium pricing card with popular badge -->
<div class="pricing-card popular">
  <span class="pricing-badge">Most Popular</span>
  <h3 class="pricing-name">Pro</h3>
  <div class="pricing-price">
    <span class="price-currency">$</span>
    <span class="price-amount">29</span>
    <span class="price-period">/mo</span>
  </div>
  <ul class="pricing-features">
    <li><svg class="check-icon">...</svg> Feature 1</li>
    <li><svg class="check-icon">...</svg> Feature 2</li>
  </ul>
  <button class="btn btn-primary btn-full">Choose Plan</button>
</div>`,
  testimonialCard: `<!-- Testimonial with avatar and rating -->
<div class="testimonial-card">
  <div class="testimonial-stars">★★★★★</div>
  <p class="testimonial-text">"Quote text"</p>
  <div class="testimonial-author">
    <img src="" alt="" class="avatar" />
    <div>
      <span class="author-name">Name</span>
      <span class="author-role">Role at Company</span>
    </div>
  </div>
</div>`,
  footer: `<!-- Modern footer with gradient top border -->
<footer class="footer">
  <div class="footer-gradient-border"></div>
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="logo-icon">◆</span>
        <span class="logo-text">Brand</span>
        <p class="footer-tagline">Tagline text</p>
      </div>
      <div class="footer-links">
        <h4>Product</h4>
        <a href="#">Features</a>
        <a href="#">Pricing</a>
      </div>
      <div class="footer-links">
        <h4>Company</h4>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2024 Brand. All rights reserved.</p>
    </div>
  </div>
</footer>`,
};

/**
 * Get design system resources
 */
export function getDesignSystem(category: string): DesignSystemResult {
  switch (category.toLowerCase()) {
    case 'colors':
    case 'palette':
      return {
        category: 'Color Palettes',
        tokens: COLOR_PALETTES,
        cssSnippets: [
          `/* Apply a palette using CSS custom properties */
:root {
  --bg: ${COLOR_PALETTES.midnight.background};
  --surface: ${COLOR_PALETTES.midnight.surface};
  --border: ${COLOR_PALETTES.midnight.border};
  --text: ${COLOR_PALETTES.midnight.text};
  --text-secondary: ${COLOR_PALETTES.midnight.textSecondary};
  --primary: ${COLOR_PALETTES.midnight.primary};
  --primary-hover: ${COLOR_PALETTES.midnight.primaryHover};
  --primary-glow: ${COLOR_PALETTES.midnight.primaryGlow};
  --accent: ${COLOR_PALETTES.midnight.accent};
  --success: ${COLOR_PALETTES.midnight.success};
  --warning: ${COLOR_PALETTES.midnight.warning};
  --error: ${COLOR_PALETTES.midnight.error};
  --gradient-1: ${COLOR_PALETTES.midnight.gradient1};
  --gradient-text: ${COLOR_PALETTES.midnight.gradientText};
}`,
        ],
        recommendations: [
          'Use the midnight or aurora palette for dark themes — they are the most visually striking.',
          'Always use primaryGlow and accentGlow for subtle hover effects.',
          'Apply gradientText to hero headings for a premium look.',
          'Use border colors with rgba for subtle glass-like card borders.',
        ],
      };

    case 'typography':
    case 'fonts':
      return {
        category: 'Typography',
        tokens: TYPOGRAPHY as unknown as Record<string, string | Record<string, string>>,
        cssSnippets: [
          `/* Add to <head> for Google Fonts */
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">`,
          `/* Typography base styles */
body {
  font-family: ${TYPOGRAPHY.fontStack};
  font-size: ${TYPOGRAPHY.sizes.base};
  line-height: ${TYPOGRAPHY.lineHeights.normal};
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
h1 { font-size: clamp(${TYPOGRAPHY.sizes['4xl']}, 5vw, ${TYPOGRAPHY.sizes['7xl']}); font-weight: ${TYPOGRAPHY.weights.extrabold}; line-height: ${TYPOGRAPHY.lineHeights.tight}; letter-spacing: -0.02em; }
h2 { font-size: clamp(${TYPOGRAPHY.sizes['2xl']}, 3vw, ${TYPOGRAPHY.sizes['4xl']}); font-weight: ${TYPOGRAPHY.weights.bold}; line-height: ${TYPOGRAPHY.lineHeights.snug}; letter-spacing: -0.01em; }
h3 { font-size: ${TYPOGRAPHY.sizes.xl}; font-weight: ${TYPOGRAPHY.weights.semibold}; }
code, pre { font-family: ${TYPOGRAPHY.monoStack}; }`,
        ],
        recommendations: [
          'Always use Inter for body text — it has excellent readability.',
          'Use clamp() for responsive typography — no media queries needed.',
          'Apply letter-spacing: -0.02em to large headings for a tighter, modern feel.',
          'Use font-weight 600-800 for headings, 400 for body text.',
        ],
      };

    case 'animations':
    case 'motion':
      return {
        category: 'Animations & Motion',
        tokens: ANIMATIONS as unknown as Record<string, string | Record<string, string>>,
        cssSnippets: [
          Object.values(ANIMATIONS.keyframes).join('\n\n'),
          `/* Intersection Observer for scroll-triggered animations */
<script>
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
</script>

/* CSS for scroll animations */
[data-animate] { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease, transform 0.6s ease; }
[data-animate].animate-in { opacity: 1; transform: translateY(0); }
[data-animate]:nth-child(1) { transition-delay: 0ms; }
[data-animate]:nth-child(2) { transition-delay: 100ms; }
[data-animate]:nth-child(3) { transition-delay: 200ms; }
[data-animate]:nth-child(4) { transition-delay: 300ms; }`,
        ],
        recommendations: [
          'Use fadeInUp for cards and content sections appearing on scroll.',
          'Apply float animation to decorative elements for a lively feel.',
          'Use gradientFlow on background gradients for subtle movement.',
          'Keep transition durations between 150-400ms for natural feel.',
          'Use cubic-bezier(0.34, 1.56, 0.64, 1) for spring-like button interactions.',
        ],
      };

    case 'components':
    case 'patterns':
      return {
        category: 'Component Patterns',
        tokens: {} as Record<string, string>,
        cssSnippets: Object.values(COMPONENT_PATTERNS),
        recommendations: [
          'Start with the navbar, hero, and footer as the structural skeleton.',
          'Use feature cards in a responsive CSS Grid (auto-fit, minmax(300px, 1fr)).',
          'Add gradient orbs as background effects in hero sections.',
          'Every card should have a subtle hover transform and shadow transition.',
          'Use the glassmorphism pattern for overlapping cards.',
        ],
      };

    case 'effects':
    case 'css':
      return {
        category: 'CSS Effects & Patterns',
        tokens: CSS_PATTERNS as unknown as Record<string, string | Record<string, string>>,
        cssSnippets: Object.values(CSS_PATTERNS),
        recommendations: [
          'Use glassmorphism for navbar and floating cards.',
          'Apply textGradient to key headings and CTAs.',
          'Use cardElevation with cardElevationHover for interactive cards.',
          'Add glowEffect to primary CTA buttons.',
          'Use focusRing for accessibility on all interactive elements.',
        ],
      };

    case 'layout':
    case 'spacing':
      return {
        category: 'Layout & Spacing',
        tokens: SPACING as unknown as Record<string, string | Record<string, string>>,
        cssSnippets: [
          `/* Responsive container */
.container {
  width: 100%;
  max-width: ${SPACING.containerWidth};
  margin: 0 auto;
  padding: 0 clamp(1rem, 4vw, 2rem);
}

/* Section spacing */
section {
  padding: ${SPACING.sectionPadding} 0;
}

/* Responsive grid */
.grid { display: grid; gap: ${SPACING.gap.lg}; }
.grid-2 { grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr)); }
.grid-3 { grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); }
.grid-4 { grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); }

/* Flex utilities */
.flex { display: flex; }
.flex-col { flex-direction: column; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.gap-sm { gap: ${SPACING.gap.sm}; }
.gap-md { gap: ${SPACING.gap.md}; }
.gap-lg { gap: ${SPACING.gap.lg}; }
.gap-xl { gap: ${SPACING.gap.xl}; }`,
        ],
        recommendations: [
          'Use clamp() for responsive padding instead of media queries.',
          'Use CSS Grid auto-fit with minmax() for automatic responsive layouts.',
          'Keep max container width at 1200px for optimal readability.',
          'Use consistent gaps: 1rem for tight layouts, 2rem for spacious ones.',
        ],
      };

    default:
      // Return everything
      return {
        category: 'Full Design System',
        tokens: {
          availableCategories: 'colors, typography, animations, components, effects, layout' as string,
        },
        cssSnippets: [
          `/* Available categories: colors, typography, animations, components, effects, layout */
/* Query specific categories for detailed tokens and snippets */`,
        ],
        recommendations: [
          'Query "colors" for premium color palettes (midnight, aurora, ember, ocean).',
          'Query "typography" for font stacks, sizes, and responsive typography.',
          'Query "animations" for keyframe animations and scroll-triggered effects.',
          'Query "components" for HTML/CSS patterns (hero, cards, navbar, footer).',
          'Query "effects" for glassmorphism, gradients, glows, and card elevations.',
          'Query "layout" for responsive grid, container, and spacing utilities.',
          'ALWAYS use Inter font via Google Fonts for professional typography.',
          'ALWAYS include scroll-triggered animations for a dynamic feel.',
          'ALWAYS add hover effects to interactive elements.',
        ],
      };
  }
}

export default getDesignSystem;
