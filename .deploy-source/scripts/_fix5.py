import io
p='src/build/index.ts'
s=io.open(p,encoding='utf-8').read()

# 1. imports
old_imp = "import { packagesFor, formatPrice, priceForSchema, SEO_PACKAGES, PPC_PACKAGES, STANDARD_TIERS, Package } from '../data/packages.js';"
new_imp = old_imp + chr(10) + "import { packageFamilyFor } from '../data/packages.js';" + chr(10) + "import { localisePackages } from '../content/package-local.js';"
assert old_imp in s, 'import not found'
s = s.replace(old_imp, new_imp, 1)

# 2. service page packages
old = "  const packages = packagesFor(service.slug, service.packageSet);"
new = chr(10).join([
  '  const packages = localisePackages(packagesFor(service.slug, service.packageSet), {',
  '    country,',
  '    family: packageFamilyFor(service),',
  '    city,',
  '  });'])
assert old in s, 'service packages not found'
s = s.replace(old, new, 1)

io.open(p,'w',encoding='utf-8').write(s)
print('build wired for service pages')