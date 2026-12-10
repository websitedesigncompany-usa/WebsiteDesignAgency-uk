import io,re
p='src/data/packages.ts'
s=io.open(p,encoding='utf-8').read()
s=s.replace("  | 'security';", "  | 'security'"+chr(10)+"  | 'seo'"+chr(10)+"  | 'ppc';",1)
s=s.replace("export const FAMILY_LADDERS: Record<FamilyKey, Tier[]> = {","/** The ladder families. SEO and PPC keep their own lists in the price book. */"+chr(10)+"export type LadderKey = Exclude<FamilyKey, 'seo' | 'ppc'>;"+chr(10)+chr(10)+"export const FAMILY_LADDERS: Record<LadderKey, Tier[]> = {",1)
s=re.sub(r"(  'seo-[a-z-]+': 'seo',"+chr(10)+")+", "", s)
s=re.sub(r"(  '[a-z-]*ads-[a-z-]*': 'ppc',"+chr(10)+")+", "", s)
s=s.replace("export function familyFor(serviceSlug: string): FamilyKey {","export function familyFor(serviceSlug: string): LadderKey {",1)
s=s.replace("  return SERVICE_FAMILY[serviceSlug] ?? 'website';","  return (SERVICE_FAMILY[serviceSlug] as LadderKey) ?? 'website';",1)
io.open(p,'w',encoding='utf-8').write(s)
print('families fixed; seo entries left:', s.count(": 'seo',"), 'ppc entries left:', s.count(": 'ppc',"))

p2='src/data/packages.ts'
t=io.open(p2,encoding='utf-8').read()
t=t.replace("import { FAMILY_LADDERS, familyFor, type FamilyKey } from './package-families.js';","import { FAMILY_LADDERS, familyFor, type FamilyKey, type LadderKey } from './package-families.js';",1)
t=t.replace("  const family = familyFor(serviceSlug);"+chr(10)+"  const ladder = FAMILY_LADDERS[family].map((t) => ({","  const familyKey = familyFor(serviceSlug);"+chr(10)+"  const ladder = FAMILY_LADDERS[familyKey].map((t) => ({",1)
helper = "/**"+chr(10)+" * The family a service's packages belong to, including the SEO and PPC lists"+chr(10)+" * that live in this module rather than in the family ladders."+chr(10)+" */"+chr(10)+"export function packageFamilyFor(service: { slug: string; packageSet: string }): FamilyKey {"+chr(10)+"  if (service.packageSet === 'seo') return 'seo';"+chr(10)+"  if (service.packageSet === 'ppc') return 'ppc';"+chr(10)+"  return familyFor(service.slug);"+chr(10)+"}"+chr(10)+chr(10)
t=t.replace("/** The cheapest package for a service, used for \"from $X\" schema and CTAs. */", helper + "/** The cheapest package for a service, used for \"from $X\" schema and CTAs. */",1)
io.open(p2,'w',encoding='utf-8').write(t)
print('packages.ts fixed')