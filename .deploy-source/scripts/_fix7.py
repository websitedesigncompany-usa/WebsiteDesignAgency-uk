import io
p='src/data/packages.ts'
s=io.open(p,encoding='utf-8').read()
anchor = '/**' + chr(10) + ' * The family a service'
block = chr(10).join([
  '/**',
  ' * The signature packages that belong on a given service page.',
  ' *',
  ' * Eight named offers exist. A landing-page buyer should see the $99 page',
  ' * and the redesign tiers; a logo buyer should see the brand refresh and the',
  ' * logo-and-site bundle. Putting all eight on every page is what made the',
  ' * pricing look identical everywhere.',
  ' */',
  'export function signaturePackagesFor(serviceSlug: string): Package[] {',
  '  const all = packagesFor(serviceSlug, ' + chr(39)*2 + 'signature' + chr(39)*2 + ');',
  '  const pick = (keys: string[]) => all.filter((p) => keys.some((k) => p.id.endsWith(k)));',
  '  const s = serviceSlug;',
  '',
  '  if (s.includes(' + chr(39)*2 + 'landing-page' + chr(39)*2 + ')) return pick([' + chr(39)*2 + 'landing-page' + chr(39)*2 + ', ' + chr(39)*2 + 'website-redesign-landing-page' + chr(39)*2 + ']);',
  '  if (s.includes(' + chr(39)*2 + 'logo' + chr(39)*2 + ')) return pick([' + chr(39)*2 + 'logo-redesign' + chr(39)*2 + ', ' + chr(39)*2 + 'logo-and-website' + chr(39)*2 + ']);',
  '  if (s.includes(' + chr(39)*2 + 'redesign' + chr(39)*2 + ') || s.includes(' + chr(39)*2 + 'rebrand' + chr(39)*2 + '))',
  '    return pick([' + chr(39)*2 + 'website-redesign' + chr(39)*2 + ', ' + chr(39)*2 + 'website-redesign-ecommerce' + chr(39)*2 + ', ' + chr(39)*2 + 'landing-page-redesign' + chr(39)*2 + ', ' + chr(39)*2 + 'rebrand-and-redesign' + chr(39)*2 + ', ' + chr(39)*2 + 'full-website-redesign' + chr(39)*2 + ']);',
  '  if (s.includes(' + chr(39)*2 + 'ecommerce' + chr(39)*2 + ') || s.includes(' + chr(39)*2 + 'shopify' + chr(39)*2 + ') || s.includes(' + chr(39)*2 + 'woocommerce' + chr(39)*2 + '))',
  '    return pick([' + chr(39)*2 + 'website-redesign-ecommerce' + chr(39)*2 + ', ' + chr(39)*2 + 'full-website-redesign' + chr(39)*2 + ']);',
  '',
  '  // The general web-design offer: the entry page, the redesign tiers and the bundle.',
  '  return pick([' + chr(39)*2 + 'landing-page' + chr(39)*2 + ', ' + chr(39)*2 + 'website-redesign' + chr(39)*2 + ', ' + chr(39)*2 + 'logo-and-website' + chr(39)*2 + ', ' + chr(39)*2 + 'full-website-redesign' + chr(39)*2 + ']);',
  '}',
  '',
  anchor]).replace(chr(39)*2, chr(39))
assert anchor in s
s = s.replace(anchor, block, 1)
io.open(p,'w',encoding='utf-8').write(s)
print('signaturePackagesFor added')