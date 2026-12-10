import io
p='src/data/services.ts'
s=io.open(p,encoding='utf-8').read()
anchor = '/** Look up by URL slug. The homepage service uses the empty slug. */'
block = chr(10).join([
  '/**',
  ' * The entry price follows the package ladder.',
  ' *',
  ' * A service entry-price claim has to match the cheapest package a visitor',
  ' * can actually buy on that page, so it is derived rather than hand-written.',
  ' */',
  'for (const s of SERVICES) {',
  '  const ladder = packagesFor(s.slug, s.packageSet);',
  '  if (ladder.length) s.fromPrice = Math.min(...ladder.map((p) => p.usd));',
  '}',
  '',
  anchor])
assert anchor in s
s = s.replace(anchor, block, 1)
imp = "import { packagesFor } from './packages.js';"
if imp not in s:
    marker = 'export type ServiceCategory ='
    assert marker in s
    s = s.replace(marker, imp + chr(10) + chr(10) + marker, 1)
io.open(p,'w',encoding='utf-8').write(s)
print('services.ts fromPrice derived')