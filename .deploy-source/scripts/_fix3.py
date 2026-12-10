import io,re
p='src/data/packages.ts'
s=io.open(p,encoding='utf-8').read()
start=s.index('export const SERVICE_PRICE_SCALE: Record<string, number> = {')
end=s.index('};', start)+2
scale = '''export const SERVICE_PRICE_SCALE: Record<string, number> = {
  '': 1,
  // Website family - the ladder already counts pages, so the multiplier
  // only expresses how much more work a given service is.
  'website-design-services': 1,
  'website-development': 1.25,
  'wordpress-website-design': 0.9,
  'landing-page-design': 1,
  'bespoke-website-design': 1.3,
  'corporate-website-design': 1.2,
  'wix-squarespace-design': 0.7,
  'white-label-services': 1.1,
  'webflow-development': 0.8,
  'website-redesign': 1,
  'ui-ux-design': 0.9,
  'accessibility-compliance-services': 0.9,
  // E-commerce
  'ecommerce-website-design': 1,
  'shopify-website-design': 1.15,
  'woocommerce-website-design': 1.05,
  'bigcommerce-development': 1.1,
  'magento-development': 1.3,
  // Identity
  'logo-design-services': 1,
  '3d-logo-design': 1.5,
  'branding-services': 1,
  'print-design-services': 0.6,
  'rebranding-services': 1,
  'logo-and-website-design': 1,
  // 3D
  '3d-website-design': 1,
  // Care
  'website-maintenance': 1,
  'web-hosting-services': 1,
  // Video and audio
  'video-production-services': 1,
  'video-editing-services': 0.5,
  'video-animation-services': 1.2,
  'motion-graphics-animation': 1.1,
  'explainer-video-services': 0.9,
  'podcast-editing-services': 0.4,
  'audio-production-services': 0.5,
  // Content
  'content-marketing-services': 1.1,
  'content-writing-services': 1,
  'seo-content-writing-services': 1,
  'blog-writing-services': 1.1,
  'copywriting-services': 1,
  'ebook-design-services': 0.8,
  'graphic-design-services': 0.7,
  // Marketing
  'social-media-marketing': 1,
  'social-media-management': 1,
  'social-media-optimization': 0.7,
  'email-marketing-services': 0.9,
  'marketing-automation-services': 1.3,
  'influencer-marketing-services': 1.2,
  'newsletter-marketing-services': 0.8,
  'public-relations-services': 1.2,
  'call-tracking-services': 0.7,
  // Software
  'mobile-app-development': 1,
  'custom-software-development': 1,
  'mvp-development': 0.7,
  'saas-development': 1.2,
  'ai-integration-services': 0.8,
  'chatbot-development': 0.8,
  'crm-integration-services': 0.9,
  'custom-erp-crm-services': 1.1,
  'api-integration-services': 0.7,
  'cloud-devops-services': 0.9,
  'web-security-services': 1,
  // Growth
  'conversion-rate-optimization': 1,
  'analytics-setup-services': 0.8,
  'web-analytics-consulting': 1,
};

s = s[:start] + scale + s[end:]

# signature packages lead only the website family (and the bundle service)
old = s[s.index('const SIGNATURE_SERVICE_ALLOW = new Set(['):s.index(']);', s.index('const SIGNATURE_SERVICE_ALLOW = new Set(['))+3]
new = '''const SIGNATURE_SERVICE_ALLOW = new Set([
  '', 'website-design-services', 'website-development', 'wordpress-website-design',
  'landing-page-design', 'website-redesign', 'ecommerce-website-design',
  'shopify-website-design', 'woocommerce-website-design', 'white-label-services',
  'corporate-website-design', 'bespoke-website-design', 'logo-and-website-design',
]);'''
s = s.replace(old, new, 1)
io.open(p,'w',encoding='utf-8').write(s)
print('scale + signature scope rewritten')