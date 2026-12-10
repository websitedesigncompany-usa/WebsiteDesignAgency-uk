import io
p='src/data/packages.ts'
s=io.open(p,encoding='utf-8').read()
old_types = s[s.index("export type BillingPeriod"):s.index("// 1. STANDARD LADDER")]
new_types = """export type { BillingPeriod, Tier, Package } from './package-types.js';

import type { BillingPeriod, Tier, Package } from './package-types.js';
import { FAMILY_LADDERS, familyFor, type FamilyKey } from './package-families.js';

export { FAMILY_LADDERS, familyFor };
export type { FamilyKey };

"""
s = s.replace(old_types, new_types, 1)
start = s.index("export const STANDARD_TIERS: Tier[] = [")
end = s.index("];", s.index("key: 'custom'"))+3
block = """/**
 * The website ladder.
 *
 * Kept under its historical name because the packages index page and the
 * schema builder both reference it. Every other service now resolves its own
 * family ladder - see `package-families.ts`.
 */
export const STANDARD_TIERS: Tier[] = FAMILY_LADDERS.website;
"""
s = s[:start] + block + s[end:]
old = "  const scale = SERVICE_PRICE_SCALE[serviceSlug] ?? 1;\n  const ladder = STANDARD_TIERS.map((t) => ({"
new = "  const scale = SERVICE_PRICE_SCALE[serviceSlug] ?? 1;\n  const family = familyFor(serviceSlug);\n  const ladder = FAMILY_LADDERS[family].map((t) => ({"
assert old in s, 'ladder block not found'
s = s.replace(old, new, 1)
s = s.replace(""" * Three package families:
 *   1. STANDARD - one ladder reused across every service (per the brief).
 *   2. SEO       - the retainers from the client-supplied package document.
 *   3. PPC       - likewise.""",
""" * Four package sources:
 *   1. FAMILY    - a ladder per service family, so a logo buyer never sees a
 *                  page-count package (see `package-families.ts`).
 *   2. SEO       - the retainers from the client-supplied package document.
 *   3. PPC       - likewise.
 *   4. SIGNATURE - the named entry packages: a $99 landing page, the redesign
 *                  family, the logo-and-site bundle.""")
io.open(p,'w',encoding='utf-8').write(s)
print('packages.ts rewired')