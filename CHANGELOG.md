# Changelog

## v0.1.5

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.1.4...v0.1.5)

### 🏡 Chore

- **docs:** Update dependencies ([f29fee1](https://github.com/BayBreezy/nuxt-pdfmake/commit/f29fee1))

### 🤖 CI

- Publish from tags with trusted publishing and fix Dependabot for Bun ([c57951a](https://github.com/BayBreezy/nuxt-pdfmake/commit/c57951a))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.4

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.1.3...v0.1.4)

### 🩹 Fixes

- Update netlify script to generate docs instead of building ([bf379cf](https://github.com/BayBreezy/nuxt-pdfmake/commit/bf379cf))
- **docs:** Give each prerendered page its own service worker precache URL ([60af0b1](https://github.com/BayBreezy/nuxt-pdfmake/commit/60af0b1))

### 🏡 Chore

- **docs:** Update dependencies ([488e880](https://github.com/BayBreezy/nuxt-pdfmake/commit/488e880))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.3

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.1.2...v0.1.3)

### 🚀 Enhancements

- **fonts:** Add fonts.nuxtFonts to reuse families resolved by @nuxt/fonts ([68ae5b6](https://github.com/BayBreezy/nuxt-pdfmake/commit/68ae5b6))
- **devtools:** Show Nuxt Fonts families, add a font picker, and restyle the panel ([9bb3d5d](https://github.com/BayBreezy/nuxt-pdfmake/commit/9bb3d5d))

### 🩹 Fixes

- **docs:** Add node-gyp devDependency so better-sqlite3 installs on Netlify ([19bf7da](https://github.com/BayBreezy/nuxt-pdfmake/commit/19bf7da))
- **docs:** Drop postinstall nuxi prepare that breaks Netlify's docs-only install ([ba04339](https://github.com/BayBreezy/nuxt-pdfmake/commit/ba04339))
- **docs:** Generate the docs statically for Netlify instead of deploying an SSR function ([bb05141](https://github.com/BayBreezy/nuxt-pdfmake/commit/bb05141))
- **docs:** Prerender /sitemap.xml so the static build ships it ([9aec8b1](https://github.com/BayBreezy/nuxt-pdfmake/commit/9aec8b1))
- **docs:** Generate slashless page files so Netlify serves canonical URLs without a 301 ([a632e2c](https://github.com/BayBreezy/nuxt-pdfmake/commit/a632e2c))
- Silence harmless pdfmake annotation warnings in Nitro builds ([2a45fb3](https://github.com/BayBreezy/nuxt-pdfmake/commit/2a45fb3))
- Use addNitroPlugin and type useServerPDFMake without the global augmentation ([853232f](https://github.com/BayBreezy/nuxt-pdfmake/commit/853232f))
- **docs:** Pin mdast-util-to-markdown to avoid a stack overflow in llms-full.txt ([8328448](https://github.com/BayBreezy/nuxt-pdfmake/commit/8328448))

### 📖 Documentation

- Document nuxtFonts and bring the guides in line with the module ([ff29132](https://github.com/BayBreezy/nuxt-pdfmake/commit/ff29132))
- Add a GitHub link and icons to the landing hero ([e829dba](https://github.com/BayBreezy/nuxt-pdfmake/commit/e829dba))
- Serve the docs fonts through @nuxt/fonts ([bbda532](https://github.com/BayBreezy/nuxt-pdfmake/commit/bbda532))

### 🏡 Chore

- **docs:** Add dev:preview to serve the statically generated docs locally ([d5b3d0f](https://github.com/BayBreezy/nuxt-pdfmake/commit/d5b3d0f))
- Bump deps ([49a007f](https://github.com/BayBreezy/nuxt-pdfmake/commit/49a007f))
- Add a cSpell config for project terms ([0870141](https://github.com/BayBreezy/nuxt-pdfmake/commit/0870141))
- Bump Bun to 1.4.3 on Netlify and build the docs with dev:build ([7cee019](https://github.com/BayBreezy/nuxt-pdfmake/commit/7cee019))

### 🎨 Styles

- **docs:** Format docs/package.json ([444e9d0](https://github.com/BayBreezy/nuxt-pdfmake/commit/444e9d0))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.2

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.1.1...v0.1.2)

### 🚀 Enhancements

- Add preparation step to CI workflow ([7d2968a](https://github.com/BayBreezy/nuxt-pdfmake/commit/7d2968a))

### 🩹 Fixes

- Update netlify script to include build preparation steps ([e491c82](https://github.com/BayBreezy/nuxt-pdfmake/commit/e491c82))
- Increase memory limit for build script in package.json ([4e79ad7](https://github.com/BayBreezy/nuxt-pdfmake/commit/4e79ad7))
- Register devtools via docks API and import createPDFBuffer explicitly ([a7e8e4a](https://github.com/BayBreezy/nuxt-pdfmake/commit/a7e8e4a))

### 💅 Refactors

- Move module from module/ to the repo root ([77363d8](https://github.com/BayBreezy/nuxt-pdfmake/commit/77363d8))

### 📖 Documentation

- Update README for clarity and add usage examples ([01ef223](https://github.com/BayBreezy/nuxt-pdfmake/commit/01ef223))
- Enhance app configuration with GitHub links and navigation options & logo ([72468b8](https://github.com/BayBreezy/nuxt-pdfmake/commit/72468b8))
- Add logo paths for light and dark themes in index.md ([6f6079b](https://github.com/BayBreezy/nuxt-pdfmake/commit/6f6079b))
- Update AGENTS, CONTRIBUTING and README for the flat layout ([8ebb160](https://github.com/BayBreezy/nuxt-pdfmake/commit/8ebb160))
- Add CI, last commit, package size and conventional commits badges to README ([27a39c7](https://github.com/BayBreezy/nuxt-pdfmake/commit/27a39c7))
- Add Netlify deploy status badge to README ([070b154](https://github.com/BayBreezy/nuxt-pdfmake/commit/070b154))

### 📦 Build

- **docs:** Make docs a standalone project that loads the module from src ([35f3b89](https://github.com/BayBreezy/nuxt-pdfmake/commit/35f3b89))

### 🏡 Chore

- Add nuxt-pdfmake dependency to package.json of docs ([918e07a](https://github.com/BayBreezy/nuxt-pdfmake/commit/918e07a))
- Update environment variable names in .env.example ([a2c8e37](https://github.com/BayBreezy/nuxt-pdfmake/commit/a2c8e37))
- Update dependencies ([4d37d97](https://github.com/BayBreezy/nuxt-pdfmake/commit/4d37d97))
- Remove playground in favor of the docs site as the dev app ([c27370f](https://github.com/BayBreezy/nuxt-pdfmake/commit/c27370f))
- Update lock files ([6a926b5](https://github.com/BayBreezy/nuxt-pdfmake/commit/6a926b5))

### 🎨 Styles

- Format docs ([0b4ee27](https://github.com/BayBreezy/nuxt-pdfmake/commit/0b4ee27))

### 🤖 CI

- Add ci:check script, Netlify build script, clean script and commitlint ([d0e1964](https://github.com/BayBreezy/nuxt-pdfmake/commit/d0e1964))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.1.1

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.47...v0.1.1)

### 🚀 Enhancements

- Prepare for major release ([b3abfd7](https://github.com/BayBreezy/nuxt-pdfmake/commit/b3abfd7))

### 📖 Documentation

- 📝 update changelog ([2099fde](https://github.com/BayBreezy/nuxt-pdfmake/commit/2099fde))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.0.47

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.46...v0.0.47)

### 🩹 Fixes

- **module:** Update compatibility to include nuxt 4 ([b6c8775](https://github.com/BayBreezy/nuxt-pdfmake/commit/b6c8775))

### 💅 Refactors

- **playground:** Update folder structure to work with upcoming nuxt 4 update ([81d0b2d](https://github.com/BayBreezy/nuxt-pdfmake/commit/81d0b2d))

### 🏡 Chore

- **release:** V0.0.46 ([3245467](https://github.com/BayBreezy/nuxt-pdfmake/commit/3245467))
- **module:** Add new `includeFontPresets` option to the module ([8ee6a72](https://github.com/BayBreezy/nuxt-pdfmake/commit/8ee6a72))
- **module:** Update pdfmake cdn to latest stable ([d7881aa](https://github.com/BayBreezy/nuxt-pdfmake/commit/d7881aa))
- **module:** Remove unused import ([9f9277e](https://github.com/BayBreezy/nuxt-pdfmake/commit/9f9277e))
- Update package exports ([c919a0b](https://github.com/BayBreezy/nuxt-pdfmake/commit/c919a0b))
- Update release script to include formatting ([56f1957](https://github.com/BayBreezy/nuxt-pdfmake/commit/56f1957))
- Update release script ([04cfd99](https://github.com/BayBreezy/nuxt-pdfmake/commit/04cfd99))

### 🎨 Styles

- Format codebase ([74718bc](https://github.com/BayBreezy/nuxt-pdfmake/commit/74718bc))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](https://github.com/BayBreezy))

## v0.0.46

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.45...v0.0.46)

### 🏡 Chore

- Bump deps ([c15c346](https://github.com/BayBreezy/nuxt-pdfmake/commit/c15c346))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.45

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.44...v0.0.45)

### 🏡 Chore

- **release:** V0.0.44 ([0458350](https://github.com/BayBreezy/nuxt-pdfmake/commit/0458350))
- Bump deps ([c007132](https://github.com/BayBreezy/nuxt-pdfmake/commit/c007132))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.44

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.43...v0.0.44)

### 🏡 Chore

- Bump deps ([76d14c8](https://github.com/BayBreezy/nuxt-pdfmake/commit/76d14c8))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.43

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.39...v0.0.43)

### 📖 Documentation

- Fix error in hero section ([26798b5](https://github.com/BayBreezy/nuxt-pdfmake/commit/26798b5))
- Fix broken docs ([d4906e6](https://github.com/BayBreezy/nuxt-pdfmake/commit/d4906e6))

### 🏡 Chore

- Bump deps ([2527447](https://github.com/BayBreezy/nuxt-pdfmake/commit/2527447))
- Update example of basic table ([3f2d91a](https://github.com/BayBreezy/nuxt-pdfmake/commit/3f2d91a))
- Bump deps ([81c68f4](https://github.com/BayBreezy/nuxt-pdfmake/commit/81c68f4))
- Bump deps ([2c45b00](https://github.com/BayBreezy/nuxt-pdfmake/commit/2c45b00))

### 🤖 CI

- Tried release & some weird stuff happened ([0f514f9](https://github.com/BayBreezy/nuxt-pdfmake/commit/0f514f9))
- Release ([3d3953d](https://github.com/BayBreezy/nuxt-pdfmake/commit/3d3953d))
- Fix pkg file ([c2e85ba](https://github.com/BayBreezy/nuxt-pdfmake/commit/c2e85ba))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.42

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.39...v0.0.42)

### 📖 Documentation

- Fix error in hero section ([26798b5](https://github.com/BayBreezy/nuxt-pdfmake/commit/26798b5))
- Fix broken docs ([d4906e6](https://github.com/BayBreezy/nuxt-pdfmake/commit/d4906e6))

### 🏡 Chore

- Bump deps ([2527447](https://github.com/BayBreezy/nuxt-pdfmake/commit/2527447))
- Update example of basic table ([3f2d91a](https://github.com/BayBreezy/nuxt-pdfmake/commit/3f2d91a))
- Bump deps ([81c68f4](https://github.com/BayBreezy/nuxt-pdfmake/commit/81c68f4))

### 🤖 CI

- Tried release & some weird stuff happened ([0f514f9](https://github.com/BayBreezy/nuxt-pdfmake/commit/0f514f9))
- Release ([3d3953d](https://github.com/BayBreezy/nuxt-pdfmake/commit/3d3953d))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.41

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.39...v0.0.41)

### 📖 Documentation

- Fix error in hero section ([26798b5](https://github.com/BayBreezy/nuxt-pdfmake/commit/26798b5))
- Fix broken docs ([d4906e6](https://github.com/BayBreezy/nuxt-pdfmake/commit/d4906e6))

### 🏡 Chore

- Bump deps ([2527447](https://github.com/BayBreezy/nuxt-pdfmake/commit/2527447))
- Update example of basic table ([3f2d91a](https://github.com/BayBreezy/nuxt-pdfmake/commit/3f2d91a))

### 🤖 CI

- Tried release & some weird stuff happened ([0f514f9](https://github.com/BayBreezy/nuxt-pdfmake/commit/0f514f9))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.40

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.39...v0.0.40)

### 📖 Documentation

- Fix error in hero section ([26798b5](https://github.com/BayBreezy/nuxt-pdfmake/commit/26798b5))
- Fix broken docs ([d4906e6](https://github.com/BayBreezy/nuxt-pdfmake/commit/d4906e6))

### 🏡 Chore

- Bump deps ([2527447](https://github.com/BayBreezy/nuxt-pdfmake/commit/2527447))
- Update example of basic table ([3f2d91a](https://github.com/BayBreezy/nuxt-pdfmake/commit/3f2d91a))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.39

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.38...v0.0.39)

### 🏡 Chore

- Bump deps ([fcf4a19](https://github.com/BayBreezy/nuxt-pdfmake/commit/fcf4a19))
- **deps-dev:** Bump @nuxt/eslint-config from 0.6.1 to 0.7.0 ([10eb4b1](https://github.com/BayBreezy/nuxt-pdfmake/commit/10eb4b1))
- Bump deps ([9113dcf](https://github.com/BayBreezy/nuxt-pdfmake/commit/9113dcf))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.38

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.37...v0.0.38)

### 🏡 Chore

- Bump deps ([0408482](https://github.com/BayBreezy/nuxt-pdfmake/commit/0408482))
- Update dependabot config ([0b5547e](https://github.com/BayBreezy/nuxt-pdfmake/commit/0b5547e))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.37

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.36...v0.0.37)

### 🏡 Chore

- **release:** V0.0.36 ([c6713df](https://github.com/BayBreezy/nuxt-pdfmake/commit/c6713df))
- Bump deps ([f547205](https://github.com/BayBreezy/nuxt-pdfmake/commit/f547205))
- **deps-dev:** Bump vitest from 2.1.3 to 2.1.4 ([21cb058](https://github.com/BayBreezy/nuxt-pdfmake/commit/21cb058))
- **deps-dev:** Bump @nuxt/eslint-config from 0.6.0 to 0.6.1 ([196eb48](https://github.com/BayBreezy/nuxt-pdfmake/commit/196eb48))
- Bump deps ([d13b7d3](https://github.com/BayBreezy/nuxt-pdfmake/commit/d13b7d3))
- Update import in navbar component & format codebase ([52c9dae](https://github.com/BayBreezy/nuxt-pdfmake/commit/52c9dae))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.36

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.35...v0.0.36)

### 🏡 Chore

- **release:** V0.0.35 ([ca43efd](https://github.com/BayBreezy/nuxt-pdfmake/commit/ca43efd))
- Bump deps ([f6f8124](https://github.com/BayBreezy/nuxt-pdfmake/commit/f6f8124))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.35

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.34...v0.0.35)

### 🏡 Chore

- **release:** V0.0.34 ([2872ac4](https://github.com/BayBreezy/nuxt-pdfmake/commit/2872ac4))
- Bump deps ([100f85e](https://github.com/BayBreezy/nuxt-pdfmake/commit/100f85e))
- Bump deps ([17e1ea1](https://github.com/BayBreezy/nuxt-pdfmake/commit/17e1ea1))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.34

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.33...v0.0.34)

### 🏡 Chore

- Bump deps ([8f31139](https://github.com/BayBreezy/nuxt-pdfmake/commit/8f31139))

### 🎨 Styles

- Format codebase ([9a86b06](https://github.com/BayBreezy/nuxt-pdfmake/commit/9a86b06))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.33

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.32...v0.0.33)

### 🏡 Chore

- Bump deps ([29e2129](https://github.com/BayBreezy/nuxt-pdfmake/commit/29e2129))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.32

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.31...v0.0.32)

### 🏡 Chore

- Bump deps ([e70d292](https://github.com/BayBreezy/nuxt-pdfmake/commit/e70d292))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.31

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.30...v0.0.31)

### 🏡 Chore

- Bump deps ([002bf77](https://github.com/BayBreezy/nuxt-pdfmake/commit/002bf77))
- Add license to root of project. closes Add Licence to root of repository #12 ([#12](https://github.com/BayBreezy/nuxt-pdfmake/issues/12))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.30

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.29...v0.0.30)

### 🏡 Chore

- Bump deps ([5321ae1](https://github.com/BayBreezy/nuxt-pdfmake/commit/5321ae1))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.29

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.28...v0.0.29)

### 📖 Documentation

- Update package version and fix basic example table ([d145c32](https://github.com/BayBreezy/nuxt-pdfmake/commit/d145c32))

### 🏡 Chore

- **release:** V0.0.28 ([60d1a8c](https://github.com/BayBreezy/nuxt-pdfmake/commit/60d1a8c))

### 🎨 Styles

- Lint examples ([3982159](https://github.com/BayBreezy/nuxt-pdfmake/commit/3982159))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.28

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.27...v0.0.28)

### 🏡 Chore

- Use window's pdfmake instead ([912c876](https://github.com/BayBreezy/nuxt-pdfmake/commit/912c876))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.27

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.26...v0.0.27)

### 🏡 Chore

- Update import statement for pdfmake ([1277e63](https://github.com/BayBreezy/nuxt-pdfmake/commit/1277e63))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.26

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.25...v0.0.26)

### 🏡 Chore

- Change how pdfmake is imported in the plugin ([8e7ba58](https://github.com/BayBreezy/nuxt-pdfmake/commit/8e7ba58))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.25

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.24...v0.0.25)

### 🏡 Chore

- Remove augmented types ([3b925a0](https://github.com/BayBreezy/nuxt-pdfmake/commit/3b925a0))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.24

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.22...v0.0.24)

### 🏡 Chore

- Remove pdfmake from list of transpiled deps ([cf42f74](https://github.com/BayBreezy/nuxt-pdfmake/commit/cf42f74))
- Change how composable returns instance ([75fbdea](https://github.com/BayBreezy/nuxt-pdfmake/commit/75fbdea))
- **release:** V0.0.23 ([616563a](https://github.com/BayBreezy/nuxt-pdfmake/commit/616563a))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.23

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.22...v0.0.23)

### 🏡 Chore

- Remove pdfmake from list of transpiled deps ([cf42f74](https://github.com/BayBreezy/nuxt-pdfmake/commit/cf42f74))
- Change how composable returns instance ([75fbdea](https://github.com/BayBreezy/nuxt-pdfmake/commit/75fbdea))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.22

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.21...v0.0.22)

### 🏡 Chore

- **deps-dev:** Bump @types/node from 22.4.0 to 22.4.1 ([b19d609](https://github.com/BayBreezy/nuxt-pdfmake/commit/b19d609))
- **deps-dev:** Bump @nuxt/eslint-config from 0.5.0 to 0.5.1 ([481de0f](https://github.com/BayBreezy/nuxt-pdfmake/commit/481de0f))
- Bump deps ([2b78a17](https://github.com/BayBreezy/nuxt-pdfmake/commit/2b78a17))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.21

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.20...v0.0.21)

### 📖 Documentation

- Install package instead of using local link. ([03ccd42](https://github.com/BayBreezy/nuxt-pdfmake/commit/03ccd42))
- Remove nitro override from docs ([fca915e](https://github.com/BayBreezy/nuxt-pdfmake/commit/fca915e))

### 🏡 Chore

- Bump deps ([566e6c6](https://github.com/BayBreezy/nuxt-pdfmake/commit/566e6c6))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.20

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.19...v0.0.20)

### 🏡 Chore

- **release:** V0.0.19 ([70d070e](https://github.com/BayBreezy/nuxt-pdfmake/commit/70d070e))
- Update docs deps ([51961c1](https://github.com/BayBreezy/nuxt-pdfmake/commit/51961c1))
- Recreate docs ([bcf866a](https://github.com/BayBreezy/nuxt-pdfmake/commit/bcf866a))
- Add prepare script ([bf7d625](https://github.com/BayBreezy/nuxt-pdfmake/commit/bf7d625))
- Install husky ([e060199](https://github.com/BayBreezy/nuxt-pdfmake/commit/e060199))

### ❤️ Contributors

- Behon Baker ([@BayBreezy](http://github.com/BayBreezy))

## v0.0.19

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.18...v0.0.19)

### 🏡 Chore

- Change from `src` for types import to `getContents` ([f7a2de4](https://github.com/BayBreezy/nuxt-pdfmake/commit/f7a2de4))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.18

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.17...v0.0.18)

### 🏡 Chore

- **types:** Add types template ([04f6f3a](https://github.com/BayBreezy/nuxt-pdfmake/commit/04f6f3a))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.17

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.16...v0.0.17)

### 🏡 Chore

- **docs:** Add new version of module ([2771259](https://github.com/BayBreezy/nuxt-pdfmake/commit/2771259))
- **playground:** Update playground deps ([de573b8](https://github.com/BayBreezy/nuxt-pdfmake/commit/de573b8))
- **docs:** Bump docs deps ([22929a6](https://github.com/BayBreezy/nuxt-pdfmake/commit/22929a6))
- Bump version of injected script for pdfmake ([2c9dd57](https://github.com/BayBreezy/nuxt-pdfmake/commit/2c9dd57))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>
- BayBreezy <behon.baker@yahoo.com>

## v0.0.16

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.15...v0.0.16)

### 🏡 Chore

- **docs:** Update pdf-make version in docs ([361a30b](https://github.com/BayBreezy/nuxt-pdfmake/commit/361a30b))
- **docs:** Remove ui module from config ([004d39c](https://github.com/BayBreezy/nuxt-pdfmake/commit/004d39c))
- **docs:** Add tailwindcss ([c960ed4](https://github.com/BayBreezy/nuxt-pdfmake/commit/c960ed4))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>

## v0.0.15

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.14...v0.0.15)

### 🏡 Chore

- Update dependencies ([03bc553](https://github.com/BayBreezy/nuxt-pdfmake/commit/03bc553))
- Change playground ui to use UI Thing ([7a1a91b](https://github.com/BayBreezy/nuxt-pdfmake/commit/7a1a91b))
- Add stackblitz config file ([74295c8](https://github.com/BayBreezy/nuxt-pdfmake/commit/74295c8))
- Update stackblitz config file's start command ([22ed8a1](https://github.com/BayBreezy/nuxt-pdfmake/commit/22ed8a1))
- Update start command in stackblitz file ([efc09c0](https://github.com/BayBreezy/nuxt-pdfmake/commit/efc09c0))
- Remove postinstall from scripts for stackblitz ([cf20d60](https://github.com/BayBreezy/nuxt-pdfmake/commit/cf20d60))
- Update stackblitz config ([58dabd5](https://github.com/BayBreezy/nuxt-pdfmake/commit/58dabd5))
- Try build setup for stackblitz ([2a768b9](https://github.com/BayBreezy/nuxt-pdfmake/commit/2a768b9))
- Update stackblitz config ([2415089](https://github.com/BayBreezy/nuxt-pdfmake/commit/2415089))
- Remove stackblitz support ([1dfa40c](https://github.com/BayBreezy/nuxt-pdfmake/commit/1dfa40c))
- Update docs ([9c66858](https://github.com/BayBreezy/nuxt-pdfmake/commit/9c66858))
- **docs:** Display code block ([35fc71c](https://github.com/BayBreezy/nuxt-pdfmake/commit/35fc71c))
- **docs:** Update codeblock components in md files ([5460698](https://github.com/BayBreezy/nuxt-pdfmake/commit/5460698))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>

## v0.0.14

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.13...v0.0.14)

### 🩹 Fixes

- Fix vfs error ([7faaf84](https://github.com/BayBreezy/nuxt-pdfmake/commit/7faaf84))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.13

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.12...v0.0.13)

### 📖 Documentation

- Update package version ([01d5b13](https://github.com/BayBreezy/nuxt-pdfmake/commit/01d5b13))

### 🏡 Chore

- **release:** V0.0.12 ([1138a11](https://github.com/BayBreezy/nuxt-pdfmake/commit/1138a11))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.12

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.11...v0.0.12)

### 🩹 Fixes

- **composable:** Change how composable is exported ([93bde56](https://github.com/BayBreezy/nuxt-pdfmake/commit/93bde56))

### 🏡 Chore

- **release:** V0.0.11 ([beb6616](https://github.com/BayBreezy/nuxt-pdfmake/commit/beb6616))
- Update docs deps ([65c9564](https://github.com/BayBreezy/nuxt-pdfmake/commit/65c9564))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.11

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.10...v0.0.11)

### 🏡 Chore

- **release:** V0.0.10 ([bdfb87e](https://github.com/BayBreezy/nuxt-pdfmake/commit/bdfb87e))
- Change release script to use npm ([f7127f4](https://github.com/BayBreezy/nuxt-pdfmake/commit/f7127f4))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.10

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.9...v0.0.10)

### 🩹 Fixes

- Update deps & fix composable ([609c15a](https://github.com/BayBreezy/nuxt-pdfmake/commit/609c15a))

### 🏡 Chore

- Removed unused vars ([45fdc15](https://github.com/BayBreezy/nuxt-pdfmake/commit/45fdc15))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.9

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.7...v0.0.9)

### 🏡 Chore

- **release:** V0.0.7 ([c785a0c](https://github.com/BayBreezy/nuxt-pdfmake/commit/c785a0c))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>

## v0.0.7

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.7...v0.0.7)

## v0.0.7

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.6...v0.0.7)

### 📖 Documentation

- **docs:** Add composable docs ([a5fdbcc](https://github.com/BayBreezy/nuxt-pdfmake/commit/a5fdbcc))

### 🏡 Chore

- Update deps & change pkg manager to yarn ([507319b](https://github.com/BayBreezy/nuxt-pdfmake/commit/507319b))

### 🎨 Styles

- **playground:** Formatted ([fe0176c](https://github.com/BayBreezy/nuxt-pdfmake/commit/fe0176c))

### ❤️ Contributors

- Behon Baker <behon.baker@yahoo.com>
- BayBreezy <behon.baker@yahoo.com>

## v0.0.6

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.5...v0.0.6)

### 🚀 Enhancements

- **composable:** Add composable & font presets ([1300af2](https://github.com/BayBreezy/nuxt-pdfmake/commit/1300af2))

### 📖 Documentation

- **docs:** Add module to docs from npm ([0e3095c](https://github.com/BayBreezy/nuxt-pdfmake/commit/0e3095c))

### 🏡 Chore

- Add netlify toml file ([8997d19](https://github.com/BayBreezy/nuxt-pdfmake/commit/8997d19))
- **readme:** Add cover image to readme ([99168f9](https://github.com/BayBreezy/nuxt-pdfmake/commit/99168f9))
- **docs:** Update install command on homepage ([b18b8ca](https://github.com/BayBreezy/nuxt-pdfmake/commit/b18b8ca))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>

## v0.0.5

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.4...v0.0.5)

### 📖 Documentation

- **docs:** Update docs ([c0fce7e](https://github.com/BayBreezy/nuxt-pdfmake/commit/c0fce7e))

### 🏡 Chore

- **docs:** Start updating docs ([417b2f7](https://github.com/BayBreezy/nuxt-pdfmake/commit/417b2f7))

### 🎨 Styles

- **lint:** Lint code ([6703849](https://github.com/BayBreezy/nuxt-pdfmake/commit/6703849))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>

## v0.0.4

[compare changes](https://github.com/BayBreezy/nuxt-pdfmake/compare/v0.0.3...v0.0.4)

### 💅 Refactors

- **pdfmake:** Add pdfmake via script instead of esm import ([2e915d7](https://github.com/BayBreezy/nuxt-pdfmake/commit/2e915d7))

### 🏡 Chore

- Update github repo link ([53c7bc4](https://github.com/BayBreezy/nuxt-pdfmake/commit/53c7bc4))

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>

## v0.0.3

[compare changes](https://undefined/undefined/compare/v0.0.2...v0.0.3)

## v0.0.2

### 🚀 Enhancements

- Start (b1a6963)

### ❤️ Contributors

- BayBreezy <behon.baker@yahoo.com>
