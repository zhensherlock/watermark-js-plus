## [1.6.9](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.8...v1.6.9) (2026-12-23)

### 🎫 Chores | 其他更新

* **deps:** update Node 22 and development dependencies ([8b4b5f6](https://github.com/zhensherlock/watermark-js-plus/commit/8b4b5f6f3b115c39c80cf1bef9bec191a872e1e8))
* **lint:** check JavaScript tools in ESLint and lint-staged ([543d26b](https://github.com/zhensherlock/watermark-js-plus/commit/543d26bd51ebeafba29fb4e32e61a1924b58cae9))

### 🐛 Bug Fixes | Bug 修复

* **docs:** sequence demo actions and handle watermark rendering errors ([d3b2021](https://github.com/zhensherlock/watermark-js-plus/commit/d3b20215561fa5b96822c7e72b89621495b44916))
* preserve caller options when appending watermark settings ([9d7f554](https://github.com/zhensherlock/watermark-js-plus/commit/9d7f554cf4443c3c897982cc0f1e8da4bd3b37a2))
* **test:** provide WritableStream in jsdom environment ([2fbc69f](https://github.com/zhensherlock/watermark-js-plus/commit/2fbc69fc154666af75fa48a72f7c027da79a37a3))

### 👷‍ Build System | 构建

* report bundle sizes after successful builds and rebuilds ([476a047](https://github.com/zhensherlock/watermark-js-plus/commit/476a0478a260a1cb1b442b5a94b2ef0bcaf57026))
* upgrade to Rollup 5 and run bundle analysis on demand ([ccc62a9](https://github.com/zhensherlock/watermark-js-plus/commit/ccc62a9822f74e612544f5e299233ea4e3f5ec89))

### 📝 Documentation | 文档

* clarify watermark lifecycles and correct asynchronous examples ([da59d90](https://github.com/zhensherlock/watermark-js-plus/commit/da59d906c43a0bd62594ed75421571e66e7eb32a))
* document automatic and standalone bundle size checks ([8e9620e](https://github.com/zhensherlock/watermark-js-plus/commit/8e9620e8c494b12010028cfefd3c978b035360b2))
* **readme:** explain cross-origin images and link the online tools ([3410ad1](https://github.com/zhensherlock/watermark-js-plus/commit/3410ad1d26ae4021cb0a107b2a449b5ebccacf54))

## [1.6.8](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.7...v1.6.8) (2026-11-29)

### 🎫 Chores | 其他更新

* update dependencies ([3a60c5a](https://github.com/zhensherlock/watermark-js-plus/commit/3a60c5a1ee4afd0fa42f50d2f41e30fc31e206ed))

### 🐛 Bug Fixes | Bug 修复

* **docs:** handle watermark image load errors ([94e91c8](https://github.com/zhensherlock/watermark-js-plus/commit/94e91c81bc75a2deabb124dcc861889d68c533f4))
* reject when a watermark image fails to load ([dafbef0](https://github.com/zhensherlock/watermark-js-plus/commit/dafbef0a596157f4536e256198260890a265446d))

## [1.6.7](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.6...v1.6.7) (2026-11-25)


### ♻ Code Refactoring | 代码重构

* **docs:** simplify homepage hero animation ([e0f0a02](https://github.com/zhensherlock/watermark-js-plus/commit/e0f0a021afce4e613a46d5dc47da0a66c3f87340))
* keep watermark layout canvases local ([e35371e](https://github.com/zhensherlock/watermark-js-plus/commit/e35371e91a98fe932277afdefe43ce4357fc57fa))
* reuse base changeOptions for blind watermarks ([0ca0fef](https://github.com/zhensherlock/watermark-js-plus/commit/0ca0fef613a9e8e01c23a7acc69fc7e85d9f7cec))


### ⚡ Performance Improvements | 性能优化

* **docs:** streamline hero and load Element Plus on demand ([d14fcf4](https://github.com/zhensherlock/watermark-js-plus/commit/d14fcf4ccf8680aa1902ece0b3c7f3ea7ec3a4cd))


### ✨ Features | 新功能

* **docs:** add advanced image watermark controls ([b7b112d](https://github.com/zhensherlock/watermark-js-plus/commit/b7b112d46dd6a4eba1bbbb620f51b13e09aea96f))
* **docs:** add animated homepage hero ([c3099c1](https://github.com/zhensherlock/watermark-js-plus/commit/c3099c1b01e7c8b863f5c643b621e74b485ce556))
* **docs:** add blind watermark text recognition ([6449b66](https://github.com/zhensherlock/watermark-js-plus/commit/6449b663c1b8eb84e7e36457a56740f352708569))
* **docs:** add dedicated tools section ([11495e8](https://github.com/zhensherlock/watermark-js-plus/commit/11495e875fa31453eed3e2e4ede6a00d5a7ba9c6))
* **docs:** add image watermark shadow controls ([f05eba3](https://github.com/zhensherlock/watermark-js-plus/commit/f05eba349a2403f52abf0314613cd460579fc216))
* **docs:** add image watermark tool ([f94a4bd](https://github.com/zhensherlock/watermark-js-plus/commit/f94a4bda2c1248ae65a5de56b44cd2c4ff008a63))
* **docs:** add llms.txt support ([fd3273f](https://github.com/zhensherlock/watermark-js-plus/commit/fd3273f5a2404d22ac715d0fdb8a75e64a5a49dd))
* **docs:** improve decode image uploads ([7167c2a](https://github.com/zhensherlock/watermark-js-plus/commit/7167c2a3b87085efbd530c1e0edb159f3c8a192c))
* **docs:** localize watermark options form ([94fa746](https://github.com/zhensherlock/watermark-js-plus/commit/94fa74662d0b831b45a43c36892db9a6e3884439))
* **docs:** redesign blind watermark decoder ([c1f01fd](https://github.com/zhensherlock/watermark-js-plus/commit/c1f01fdbe3a389e3e8059cde206a78cdbb956ba0))
* **docs:** redesign watermark configurator ([b3cc0f6](https://github.com/zhensherlock/watermark-js-plus/commit/b3cc0f6034f05dd3d7b7b25b0809f619ba2999dc))


### 🎫 Chores | 其他更新

* **deps:** update actions/setup-node action to v7 ([fd87287](https://github.com/zhensherlock/watermark-js-plus/commit/fd872873be7ebd196d82688ad2ad5a50845548fb))
* **design:** add GitHub social preview assets ([76a27e6](https://github.com/zhensherlock/watermark-js-plus/commit/76a27e65629e22f885bdf2b123d5b8dc4aca7988))
* **docs:** remove unused hero animation asset ([7d65a72](https://github.com/zhensherlock/watermark-js-plus/commit/7d65a72d96f0e2a02f3d5483c2aee4218b39294c))
* **github:** modernize contribution templates ([ae522f1](https://github.com/zhensherlock/watermark-js-plus/commit/ae522f14e0da2395999d254aaf2d4e115d92a813))
* update dependencies ([17c474a](https://github.com/zhensherlock/watermark-js-plus/commit/17c474ae577201495ae04f7e2fa9496ca119861b))
* update dependencies ([3e6f1ed](https://github.com/zhensherlock/watermark-js-plus/commit/3e6f1edbf5af9a146db42b23159e4d6569fc5052))
* update dependencies and fix build compatibility ([e26c73e](https://github.com/zhensherlock/watermark-js-plus/commit/e26c73ee57229e473a56273df608f8e3cb53012f))


### 🐛 Bug Fixes | Bug 修复

* avoid infinite loops when wrapping wide characters ([4aacb08](https://github.com/zhensherlock/watermark-js-plus/commit/4aacb08f2755510461c977fe4cde7943b0385b1f))
* **docs:** prevent configurator code view clipping ([79bff72](https://github.com/zhensherlock/watermark-js-plus/commit/79bff725030c9aaa07e13434c0c8a5ff068f0eb4))
* **docs:** resolve Element Plus SSR warnings ([d6ba7a8](https://github.com/zhensherlock/watermark-js-plus/commit/d6ba7a8c537e3d8c3176c61cc22215c7b027d728))
* **docs:** simplify CodePen iframe markup ([d571c3f](https://github.com/zhensherlock/watermark-js-plus/commit/d571c3f77ad686cc52b9a1f78e07c7a028ad4bc4))


### 💄 Styles | 风格

* **docs:** refine homepage responsive layout ([9cd61cf](https://github.com/zhensherlock/watermark-js-plus/commit/9cd61cfe48d68ea73f525b8fa812affee40789f3))


### 📝 Documentation | 文档

* add contribution guide ([16d172f](https://github.com/zhensherlock/watermark-js-plus/commit/16d172fae9315f322141140f9d7133a69e8102cd))
* add Vben Admin watermark example ([9ed516e](https://github.com/zhensherlock/watermark-js-plus/commit/9ed516e8285a1b799a94d0e3cd19810f6941dde9))
* **config:** align options with implementation ([96978b6](https://github.com/zhensherlock/watermark-js-plus/commit/96978b6a1d0838265a0fe7692bea6b04a9ed0afa))
* **config:** correct API reference details ([3ba10b4](https://github.com/zhensherlock/watermark-js-plus/commit/3ba10b427e70a6b9e9e29bffe2211e1ab79ba0cf))
* **config:** reorganize API reference ([71e1a6e](https://github.com/zhensherlock/watermark-js-plus/commit/71e1a6e9e3021987d36e4b5eb98091d9a1071a3e))
* **guide:** clarify capabilities and browser support ([9a2f214](https://github.com/zhensherlock/watermark-js-plus/commit/9a2f214d14a83dff0aa72355e98a5e8abb1db349))
* **guide:** clarify ES module imports ([0a2a01c](https://github.com/zhensherlock/watermark-js-plus/commit/0a2a01c75fbcf0c8e4987f04716078bb325c5c10))
* **guide:** connect core guides to API reference ([1641678](https://github.com/zhensherlock/watermark-js-plus/commit/164167880913e051adce83ce808a5d6e71326351))
* **guide:** correct watermark usage examples ([c3a3f68](https://github.com/zhensherlock/watermark-js-plus/commit/c3a3f68ccd94d5f64dea1b8e7aab20fbfa9d9144))
* **guide:** polish examples and onboarding copy ([1fb84e0](https://github.com/zhensherlock/watermark-js-plus/commit/1fb84e0d7f71550ded9c3b8c9ada5bf45681703f))
* **guide:** streamline blind watermark decoding ([eef6540](https://github.com/zhensherlock/watermark-js-plus/commit/eef65403870c4cf9898f961feb7452e99fd0a031))
* **readme:** revamp documentation and examples ([25c018f](https://github.com/zhensherlock/watermark-js-plus/commit/25c018f6327233bcd543ec644103ca335467978f))
* **site:** refresh content and metadata ([71b81af](https://github.com/zhensherlock/watermark-js-plus/commit/71b81afb5261968be5b10f05e6edb4411d862bb2))
* **site:** use refreshed landing page assets ([8b7dc09](https://github.com/zhensherlock/watermark-js-plus/commit/8b7dc09ef7835f8969a94cfe84093a8ec122c851))
* **ui:** add documentation design context ([6924b96](https://github.com/zhensherlock/watermark-js-plus/commit/6924b96a481e6edf31012da93dbf2640a1cb145c))
* update CI Node.js version in AGENTS.md ([7ae8f96](https://github.com/zhensherlock/watermark-js-plus/commit/7ae8f96886bdbad84e8f328f031a0e0baa988a8d))


### 🔧 Continuous Integration | CI 配置

* upgrade Node.js workflows to 22 ([ecde1a6](https://github.com/zhensherlock/watermark-js-plus/commit/ecde1a65a5cbb095c7ae6491c707bcffbec91cff))

## [1.6.6](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.5...v1.6.6) (2026-07-14)


### 🎫 Chores | 其他更新

* **deps:** update dependency @rollup/plugin-babel to v7 ([8d5044d](https://github.com/zhensherlock/watermark-js-plus/commit/8d5044d8fda308bf086f0036ac0df82d8fa7cb36))
* **deps:** update dependency @rollup/plugin-commonjs to v29 ([76b2111](https://github.com/zhensherlock/watermark-js-plus/commit/76b2111e20ec27195b2cb7ea14021152955d7991))
* **deps:** update dependency @rollup/plugin-terser to v1 ([dd24cde](https://github.com/zhensherlock/watermark-js-plus/commit/dd24cde314762571b533011f07f7d51956e78627))
* **deps:** update dependency jquery to v4 ([66a10b7](https://github.com/zhensherlock/watermark-js-plus/commit/66a10b7c3c435905af82625cdca87493a8b96b23))
* **deps:** update dependency unplugin-element-plus to ^0.11.0 ([3faf4c1](https://github.com/zhensherlock/watermark-js-plus/commit/3faf4c13396be0b4ffb3004c6546095800ee1214))
* update dependencies ([2b8abd8](https://github.com/zhensherlock/watermark-js-plus/commit/2b8abd81a0a7d26a875142a959229892bd8c40ef))
* update dependencies ([f6a8f94](https://github.com/zhensherlock/watermark-js-plus/commit/f6a8f945478f3de6cc858a757d9b4eb0050003e0))
* update dependencies ([0ed4e38](https://github.com/zhensherlock/watermark-js-plus/commit/0ed4e383f6235157eb29c0c93a37b59de55c2c4d))


### 🐛 Bug Fixes | Bug 修复

* support blind watermark decoding in IE11 ([#1198](https://github.com/zhensherlock/watermark-js-plus/issues/1198)) ([f9ffba8](https://github.com/zhensherlock/watermark-js-plus/commit/f9ffba819aa9039e5f9e2b2444e61b16760ecbb7))


### 📝 Documentation | 文档

* add repository agents.md ([91346b7](https://github.com/zhensherlock/watermark-js-plus/commit/91346b73355cea91e0376f794e29be2153602432))
* update repository agent guidance ([8d2d952](https://github.com/zhensherlock/watermark-js-plus/commit/8d2d952a241fcfb35baba266d85c292070053e7d))

## [1.6.5](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.4...v1.6.5) (2026-07-06)


### 🎫 Chores | 其他更新

* **deps:** update actions/checkout action to v7 ([48be6e5](https://github.com/zhensherlock/watermark-js-plus/commit/48be6e5c956d3e96c1a5a34b8b4862025b6ec8ed))
* **deps:** update codecov/codecov-action action to v7 ([364ec24](https://github.com/zhensherlock/watermark-js-plus/commit/364ec24c52ee625a73cdf0f0b57c2704ad956402))
* update dependencies ([488e0c8](https://github.com/zhensherlock/watermark-js-plus/commit/488e0c8871be27a8f6b2392fed9db8f3f43ce336))


### 🐛 Bug Fixes | Bug 修复

* prevent unnecessary watermark recreation on non-style mutations ([#1374](https://github.com/zhensherlock/watermark-js-plus/issues/1374)) ([fdd4bc8](https://github.com/zhensherlock/watermark-js-plus/commit/fdd4bc82b947338104afc0da838962fb1d71fce2))
* stabilize watermark lifecycle and mutation recreate flow ([6985751](https://github.com/zhensherlock/watermark-js-plus/commit/69857513483c98ef7dda8fa2bf7382d7f5894907))

## [1.6.4](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.3...v1.6.4) (2026-06-24)


### ♻ Code Refactoring | 代码重构

* **crawlerConfig:** nest selectors under default key for better organization ([2cb0a3e](https://github.com/zhensherlock/watermark-js-plus/commit/2cb0a3e4641cd2c060392763db80747ea14e7c8f))
* improve changelog generation logic and update dependencies ([81a54f1](https://github.com/zhensherlock/watermark-js-plus/commit/81a54f13c8acc3cabfccd2e68c8daf8f73c007fa))


### ✨ Features | 新功能

* add watermark options form component and config ([b0e92fd](https://github.com/zhensherlock/watermark-js-plus/commit/b0e92fdedb386e8dd539de5c5b983d52cf5bf60d))


### 🎫 Chores | 其他更新

* update dependencies ([df4852d](https://github.com/zhensherlock/watermark-js-plus/commit/df4852d658ec077b1a1e44430f74e3d6d470a84c))
* update dependencies ([854b656](https://github.com/zhensherlock/watermark-js-plus/commit/854b6564902f51f6a78cb4e8fde85f8ff52d3ecb))


### 🐛 Bug Fixes | Bug 修复

* avoid recreation on sibling DOM mutations ([#1396](https://github.com/zhensherlock/watermark-js-plus/issues/1396)) ([8064d08](https://github.com/zhensherlock/watermark-js-plus/commit/8064d08fad1298ba486b75aa28c2746a16997d2d))


### 💄 Styles | 风格

* enforce LF line endings for JS/TS files and Prettier config ([6cb1edd](https://github.com/zhensherlock/watermark-js-plus/commit/6cb1edd7ac78a203a35965287573968e8e2c0e3c))


### 📝 Documentation | 文档

* refactor docs to bilingual structure and migrate vitepress config ([7b06f6d](https://github.com/zhensherlock/watermark-js-plus/commit/7b06f6d0b33186d8b606e3e86ba98ae6a0b4d3c1))
* update CDN version from 1.6.2 to 1.6.3 in IE docs ([4602be2](https://github.com/zhensherlock/watermark-js-plus/commit/4602be2b9164043d8beb2f0ff72d2727bb4a76fa))
* update CDN version from 1.6.2 to 1.6.3 in IE docs ([9deb2ff](https://github.com/zhensherlock/watermark-js-plus/commit/9deb2ffcf34e621d0264abae6b6af5c8cdc41ed4))
* update docs ([94de95c](https://github.com/zhensherlock/watermark-js-plus/commit/94de95cda847620bf6069f884783da484ef1fc8d))
* update docs ([4c7af74](https://github.com/zhensherlock/watermark-js-plus/commit/4c7af74037def55f86142178d20d3691561da584))


### 🔧 Continuous Integration | CI 配置

* add opencode workflow for AI-powered code suggestions ([386fae1](https://github.com/zhensherlock/watermark-js-plus/commit/386fae184a657e198b506b4eabcd9e9210a0577c))
* update actions/checkout from v4 to v5 in all workflows ([f6877cc](https://github.com/zhensherlock/watermark-js-plus/commit/f6877cca648eacdbb5074af54d0ea152014c10ba))
* update actions/setup-node from v4 to v6 in workflows ([5f88175](https://github.com/zhensherlock/watermark-js-plus/commit/5f88175567aa14a1626bf504e793f8887e98edc3))

## [1.6.3](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.2...v1.6.3) (2025-07-25)


### 🐛 Bug Fixes | Bug 修复

* change animation timing function to linear for consistency ([27e1ecb](https://github.com/zhensherlock/watermark-js-plus/commit/27e1ecbe13d8de135a05ae3b1646b42bfd456bb2))



## [1.6.2](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.1...v1.6.2) (2025-05-13)


### ♻ Code Refactoring | 代码重构

* **watermark:** remove redundant watermark element check logic ([65677b7](https://github.com/zhensherlock/watermark-js-plus/commit/65677b71951ff63695dc8397819c2e34f981d524))


### 🎫 Chores | 其他更新

* **husky:** simplify commit-msg hook script ([b8ceac1](https://github.com/zhensherlock/watermark-js-plus/commit/b8ceac1cb965306df207f86fd867553d1ba3818f))
* update dependencies ([048608f](https://github.com/zhensherlock/watermark-js-plus/commit/048608fe2d5d4304bd385ac17e58cd9d1d09b456))



## [1.6.1](https://github.com/zhensherlock/watermark-js-plus/compare/v1.6.0...v1.6.1) (2025-05-06)


### ✨ Features | 新功能

* add on-demand loading support and refactor build process ([79c1027](https://github.com/zhensherlock/watermark-js-plus/commit/79c1027d543ac6be6cb6709a2959219d35a9fb5c))


### 🎫 Chores | 其他更新

* update dependencies ([0953301](https://github.com/zhensherlock/watermark-js-plus/commit/095330194e46986ed73b85636af814f7ebe155a1))



# [1.6.0](https://github.com/zhensherlock/watermark-js-plus/compare/v1.5.9...v1.6.0) (2025-04-26)


### ✨ Features | 新功能

* **watermark:** add dynamic animation styles based on background repeat ([3f0b5a4](https://github.com/zhensherlock/watermark-js-plus/commit/3f0b5a4ff44fe00e8023f73abcfeff2e18e25f7d))


### 🎫 Chores | 其他更新

* **deps:** update dependency element-plus to v2.9.8 ([b8b61e4](https://github.com/zhensherlock/watermark-js-plus/commit/b8b61e4d89953268c0a9c034591a877d24fab94a))
* **deps:** update dependency eslint to v9.25.0 ([d984ccc](https://github.com/zhensherlock/watermark-js-plus/commit/d984ccc5405da86ea4f76a17f51e12e5dc4d25fd))
* **deps:** update dependency eslint to v9.25.1 ([bdcc74d](https://github.com/zhensherlock/watermark-js-plus/commit/bdcc74d7c0436302598fa8e969f839f4aeab696e))
* **deps:** update dependency lint-staged to v15.5.1 ([359e7a3](https://github.com/zhensherlock/watermark-js-plus/commit/359e7a39ca8777b70abb323ebf6411e7d2f968e5))
* **deps:** update dependency rollup to v4.40.0 ([414eaed](https://github.com/zhensherlock/watermark-js-plus/commit/414eaedcc7a3fcfffc108658ac1d458bbee3ffe0))
* **deps:** update dependency ts-jest to v29.3.2 ([ce38314](https://github.com/zhensherlock/watermark-js-plus/commit/ce383143cc8636b81fb0e8c02a17243a79bd7317))
* **deps:** update typescript-eslint monorepo to v8.30.1 ([d93a5a4](https://github.com/zhensherlock/watermark-js-plus/commit/d93a5a489b09fd85bdc56083783ae0db735313c0))
* **deps:** update typescript-eslint monorepo to v8.31.0 ([37cdb22](https://github.com/zhensherlock/watermark-js-plus/commit/37cdb2295292e3f21a7d3ca2546ffdffc1dc6826))
* update dependencies ([847d03b](https://github.com/zhensherlock/watermark-js-plus/commit/847d03be6419a3067e656c7fb7cde395f2b3ad40))
* update dependencies ([e2cf22b](https://github.com/zhensherlock/watermark-js-plus/commit/e2cf22b1f44e8f215b7d3b622e48323b1bf61cbd))



## [1.5.9](https://github.com/zhensherlock/watermark-js-plus/compare/v1.5.8...v1.5.9) (2025-04-11)


### ✅ Tests | 测试

* update blind watermark test function ([43cc461](https://github.com/zhensherlock/watermark-js-plus/commit/43cc4619c11524290448c4393d906bca336f54f9))
* update blind watermark test function ([21ad74e](https://github.com/zhensherlock/watermark-js-plus/commit/21ad74e5a8a30ddd584e7b42ac9d1445e57c98ce))


### ✨ Features | 新功能

* **image:** add crossOrigin support for image watermarking ([3dbd580](https://github.com/zhensherlock/watermark-js-plus/commit/3dbd580984fb8c381bc638ab9208f9bdf2b82f8d))
* update animation ([073c801](https://github.com/zhensherlock/watermark-js-plus/commit/073c801d88a2dc2f43ccd7a6b43ce3b1f1b77b93))


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.26.10 ([14d8206](https://github.com/zhensherlock/watermark-js-plus/commit/14d820635c278ae521e0aea6b0b8637cf7025fdb))
* **deps:** update babel monorepo to v7.26.9 ([ec16ad0](https://github.com/zhensherlock/watermark-js-plus/commit/ec16ad07455a5e67733d27ba3ce73d0c0d1ae655))
* **deps:** update commitlint monorepo to v19.7.1 ([0132cb6](https://github.com/zhensherlock/watermark-js-plus/commit/0132cb6fb2739eda806420ac50dd309fc2ab395c))
* **deps:** update commitlint monorepo to v19.8.0 ([2fe5c04](https://github.com/zhensherlock/watermark-js-plus/commit/2fe5c0453abdfd73fca07665c080dccd0a8dd1be))
* **deps:** update dependency @rollup/plugin-commonjs to v28.0.3 ([340b44d](https://github.com/zhensherlock/watermark-js-plus/commit/340b44d78ae55800c27f3b3e934cbcb4ac573d2e))
* **deps:** update dependency @rollup/plugin-node-resolve to v16.0.1 ([cb76db1](https://github.com/zhensherlock/watermark-js-plus/commit/cb76db133111dbbd4b24ed775f00676c0c012ced))
* **deps:** update dependency @typescript-eslint/parser to v8.24.1 ([ad5cce3](https://github.com/zhensherlock/watermark-js-plus/commit/ad5cce348393405a5c3b4c07160620c5012c7960))
* **deps:** update dependency @typescript-eslint/parser to v8.25.0 ([2766ef2](https://github.com/zhensherlock/watermark-js-plus/commit/2766ef246c696532a3c1de5c75f0213ee163ae6b))
* **deps:** update dependency @typescript-eslint/parser to v8.26.0 ([61c4bd4](https://github.com/zhensherlock/watermark-js-plus/commit/61c4bd4f319133d0670674d26f521b3bd9da4659))
* **deps:** update dependency @typescript-eslint/parser to v8.26.1 ([3d7aae0](https://github.com/zhensherlock/watermark-js-plus/commit/3d7aae0fa7c29e38190974dbcf35dca43056fb3b))
* **deps:** update dependency @typescript-eslint/parser to v8.27.0 ([6ca2c8a](https://github.com/zhensherlock/watermark-js-plus/commit/6ca2c8aebfdf16e44eda291648f2dd3a3d441cf6))
* **deps:** update dependency @typescript-eslint/parser to v8.28.0 ([30d014f](https://github.com/zhensherlock/watermark-js-plus/commit/30d014f955be0623cc741a4d43cfd7c6b15bd46b))
* **deps:** update dependency @typescript-eslint/parser to v8.29.0 ([4f26ac3](https://github.com/zhensherlock/watermark-js-plus/commit/4f26ac3959e94faf493cbc0cfb1aa756dbf606f8))
* **deps:** update dependency autoprefixer to v10.4.21 ([e807e3d](https://github.com/zhensherlock/watermark-js-plus/commit/e807e3d080930d1f7ed28a944f4a2a76bf2a8fc0))
* **deps:** update dependency core-js to v3.41.0 ([1f0fa08](https://github.com/zhensherlock/watermark-js-plus/commit/1f0fa0858353d0f4ac9f2e2e58c92d2bdc13b710))
* **deps:** update dependency element-plus to v2.9.5 ([d1860c3](https://github.com/zhensherlock/watermark-js-plus/commit/d1860c3115fe026346ce127ab684779590a5328c))
* **deps:** update dependency element-plus to v2.9.6 ([535fc83](https://github.com/zhensherlock/watermark-js-plus/commit/535fc8322b7f8365096e4f91ac3e68ad27e3855b))
* **deps:** update dependency element-plus to v2.9.7 ([ecc66fa](https://github.com/zhensherlock/watermark-js-plus/commit/ecc66fada19eaa591834be201b0f934bf3db559e))
* **deps:** update dependency lint-staged to v15.5.0 ([0cad964](https://github.com/zhensherlock/watermark-js-plus/commit/0cad964d020f63a2dd337a38e5ef6b9fad22713f))
* **deps:** update dependency rollup to v4.34.8 ([b1a6ee2](https://github.com/zhensherlock/watermark-js-plus/commit/b1a6ee2fdd75864e84071d14bba483993f271532))
* **deps:** update dependency rollup to v4.34.9 ([d0efa86](https://github.com/zhensherlock/watermark-js-plus/commit/d0efa866474f63bf27471d9c8511107637bbebe6))
* **deps:** update dependency rollup to v4.35.0 ([b6c69ee](https://github.com/zhensherlock/watermark-js-plus/commit/b6c69eeefa78860128ce0e246d455f1e7a6c2cfc))
* **deps:** update dependency rollup to v4.36.0 ([8923c99](https://github.com/zhensherlock/watermark-js-plus/commit/8923c99a693d9a06671953f6fe371166fb53893f))
* **deps:** update dependency rollup to v4.37.0 ([8f7c2b5](https://github.com/zhensherlock/watermark-js-plus/commit/8f7c2b532a778d59152744d16894357c38aa2fba))
* **deps:** update dependency rollup to v4.38.0 ([d750920](https://github.com/zhensherlock/watermark-js-plus/commit/d7509206e3d8895814bd125d070b48c553163704))
* **deps:** update dependency rollup to v4.39.0 ([e1c3515](https://github.com/zhensherlock/watermark-js-plus/commit/e1c35151f99a354b830c04051fe8805b3d324bbf))
* **deps:** update dependency terser to v5.39.0 ([9781dda](https://github.com/zhensherlock/watermark-js-plus/commit/9781ddaa0464f9ee2d686ab37e943fd1339c245c))
* **deps:** update dependency ts-jest to v29.2.6 ([1e73f38](https://github.com/zhensherlock/watermark-js-plus/commit/1e73f385e15f51f03aab2fd248b623e6312ee2cb))
* **deps:** update dependency ts-jest to v29.3.0 ([e6608e1](https://github.com/zhensherlock/watermark-js-plus/commit/e6608e17e41311237901f5652afab455a74a7bdb))
* **deps:** update dependency ts-jest to v29.3.1 ([9c8156b](https://github.com/zhensherlock/watermark-js-plus/commit/9c8156b3df965432cb2880dffe46b5edf95f7aa4))
* **deps:** update dependency typescript to v5.8.2 ([54bbe7d](https://github.com/zhensherlock/watermark-js-plus/commit/54bbe7dd6d836e6625f49eba4f8a325385786ed9))
* **deps:** update dependency typescript to v5.8.3 ([be2d694](https://github.com/zhensherlock/watermark-js-plus/commit/be2d69408b0e69da124b18984de499f6440b6c06))
* **deps:** update dependency unplugin-element-plus to ^0.9.0 ([4efe7f9](https://github.com/zhensherlock/watermark-js-plus/commit/4efe7f977298b95f394768e91283934ffed83ba0))
* update dependencies ([fe63d1f](https://github.com/zhensherlock/watermark-js-plus/commit/fe63d1f82f449dd9ee5d0cb4f9b64f3de5983fea))
* update eslint v9 ([fea4114](https://github.com/zhensherlock/watermark-js-plus/commit/fea41140bdfffa90c444ac2c4305f61ebbc44fbd))
* update eslint v9 ([92693e6](https://github.com/zhensherlock/watermark-js-plus/commit/92693e632db4229505421415e4f3616ffffbf549))
* update plugin-typescript ([0c5db4e](https://github.com/zhensherlock/watermark-js-plus/commit/0c5db4ec84e8e4fc204538e42b9f5520a1b1e2b6))


### 💄 Styles | 风格

* update code style ([567a304](https://github.com/zhensherlock/watermark-js-plus/commit/567a304e523ec920cb1bb40126081d4a8d1b0d91))
* update code style ([c69cda6](https://github.com/zhensherlock/watermark-js-plus/commit/c69cda661798a703d613eb6c649ac2b54c7587ab))



## [1.5.8](https://github.com/zhensherlock/watermark-js-plus/compare/v1.5.7...v1.5.8) (2025-02-13)


### ✅ Tests | 测试

* update test function ([cb6f728](https://github.com/zhensherlock/watermark-js-plus/commit/cb6f7283b4f51139830c5d17e78486fba11aa7a1))


### ✨ Features | 新功能

* override blind watermark changeOptions ([#1170](https://github.com/zhensherlock/watermark-js-plus/issues/1170)) ([32cbd2e](https://github.com/zhensherlock/watermark-js-plus/commit/32cbd2e95e6c106767d926751a42d94eb9f70dcc))


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.25.7 ([58ff329](https://github.com/zhensherlock/watermark-js-plus/commit/58ff32989aada7909568fe8bbfc9b94c923f58cb))
* **deps:** update babel monorepo to v7.25.8 ([53c11be](https://github.com/zhensherlock/watermark-js-plus/commit/53c11be9933b8bf1150f0a077b798be466b21c8a))
* **deps:** update babel monorepo to v7.25.9 ([1a699bc](https://github.com/zhensherlock/watermark-js-plus/commit/1a699bcfa74152b7e00125ca87b0409237bdc565))
* **deps:** update babel monorepo to v7.26.0 ([6fba50b](https://github.com/zhensherlock/watermark-js-plus/commit/6fba50bc07da90fcb3099517744098f956ee7b13))
* **deps:** update babel monorepo to v7.26.7 ([adb2225](https://github.com/zhensherlock/watermark-js-plus/commit/adb2225d4aa85193df3da1726cce7c2bf7ab515d))
* **deps:** update babel monorepo to v7.26.8 ([9cd083e](https://github.com/zhensherlock/watermark-js-plus/commit/9cd083e4467a35e71d1dc3e00c0355b823a37d4b))
* **deps:** update codecov/codecov-action action to v5 ([f84d9f9](https://github.com/zhensherlock/watermark-js-plus/commit/f84d9f960d5d8b5f931a7f83503542e2a7dcd9dc))
* **deps:** update commitlint monorepo to v19.5.0 ([c78f058](https://github.com/zhensherlock/watermark-js-plus/commit/c78f058c42752b9fc68edda7db935a1b90ee6364))
* **deps:** update commitlint monorepo to v19.6.0 ([d21a41c](https://github.com/zhensherlock/watermark-js-plus/commit/d21a41c7b4aebf9ad6a2f12f13efbcf469508765))
* **deps:** update commitlint monorepo to v19.7.1 ([076e768](https://github.com/zhensherlock/watermark-js-plus/commit/076e768949c83ffc4f3310cc3c32cfd134af20cb))
* **deps:** update dependency @babel/eslint-parser to v7.26.5 ([5ae46cf](https://github.com/zhensherlock/watermark-js-plus/commit/5ae46cf1b1c9fefea133c5de5dfc9ebb2272fd00))
* **deps:** update dependency @commitlint/cli to v19.6.1 ([a2b99d9](https://github.com/zhensherlock/watermark-js-plus/commit/a2b99d9ee3cc10c2d3960752ba28f62884bd3bf1))
* **deps:** update dependency @rollup/plugin-commonjs to v26.0.3 ([11da597](https://github.com/zhensherlock/watermark-js-plus/commit/11da59705f52b7e89e7b6f7d26f87d640319cda3))
* **deps:** update dependency @rollup/plugin-commonjs to v28 ([2a436b8](https://github.com/zhensherlock/watermark-js-plus/commit/2a436b884aaf7f351ecc3b95d418d89f1b33e750))
* **deps:** update dependency @rollup/plugin-commonjs to v28.0.2 ([c51f078](https://github.com/zhensherlock/watermark-js-plus/commit/c51f0781045ac9b840fabacea8f69a3f4fe4fb05))
* **deps:** update dependency @rollup/plugin-node-resolve to v15.3.0 ([99ee234](https://github.com/zhensherlock/watermark-js-plus/commit/99ee234b7a25da1e5e8432c8af16c312b2d4d099))
* **deps:** update dependency @rollup/plugin-node-resolve to v15.3.1 ([c55dcb6](https://github.com/zhensherlock/watermark-js-plus/commit/c55dcb6e1ec4f1818e863c08fe85725950b82a29))
* **deps:** update dependency @rollup/plugin-node-resolve to v16 ([d33fe94](https://github.com/zhensherlock/watermark-js-plus/commit/d33fe94822730d206c43028e18e027f08671fab1))
* **deps:** update dependency @rollup/plugin-replace to v6 ([a975e42](https://github.com/zhensherlock/watermark-js-plus/commit/a975e425a17adac45ef18b29f380555622f88332))
* **deps:** update dependency @rollup/plugin-replace to v6.0.2 ([1acd7e4](https://github.com/zhensherlock/watermark-js-plus/commit/1acd7e4a4adb3d52ccc0ff304d14bc92d813679f))
* **deps:** update dependency @types/jquery to v3.5.31 ([ac7fdd2](https://github.com/zhensherlock/watermark-js-plus/commit/ac7fdd290ceddac20cdd81e65a98eabbf03b63ac))
* **deps:** update dependency @types/jquery to v3.5.32 ([8375e93](https://github.com/zhensherlock/watermark-js-plus/commit/8375e93a012b83167ca9d80aaa3f4903a204146c))
* **deps:** update dependency @typescript-eslint/parser to v8.10.0 ([fd40661](https://github.com/zhensherlock/watermark-js-plus/commit/fd406613741b58ce848dfbc8cc5d3b8a964d533f))
* **deps:** update dependency @typescript-eslint/parser to v8.11.0 ([4f36d96](https://github.com/zhensherlock/watermark-js-plus/commit/4f36d96ec0a4a4b0b41f4091ad25e9d7a2ac2551))
* **deps:** update dependency @typescript-eslint/parser to v8.12.1 ([4bb8a8e](https://github.com/zhensherlock/watermark-js-plus/commit/4bb8a8ec153199d55604c3e96ce087d4de4f5e07))
* **deps:** update dependency @typescript-eslint/parser to v8.12.2 ([fe07837](https://github.com/zhensherlock/watermark-js-plus/commit/fe0783779916de9d6352cf73717c9f1d4005cd34))
* **deps:** update dependency @typescript-eslint/parser to v8.13.0 ([7b6d331](https://github.com/zhensherlock/watermark-js-plus/commit/7b6d3319d0d814260f19eb565a6cda30d80a962b))
* **deps:** update dependency @typescript-eslint/parser to v8.14.0 ([df166cc](https://github.com/zhensherlock/watermark-js-plus/commit/df166cc9e7e4822ffa7dabfbdd6e55585c0173ce))
* **deps:** update dependency @typescript-eslint/parser to v8.15.0 ([7e18ac8](https://github.com/zhensherlock/watermark-js-plus/commit/7e18ac82053627f804e5ca6ae63edaff3c475bf8))
* **deps:** update dependency @typescript-eslint/parser to v8.16.0 ([2b8453b](https://github.com/zhensherlock/watermark-js-plus/commit/2b8453bc1f8ab365acbab8b07d9cdcee42ec567b))
* **deps:** update dependency @typescript-eslint/parser to v8.17.0 ([3ca080b](https://github.com/zhensherlock/watermark-js-plus/commit/3ca080bc2de1057dd45e4fb48fef8c6b8427b7fd))
* **deps:** update dependency @typescript-eslint/parser to v8.18.0 ([da162c7](https://github.com/zhensherlock/watermark-js-plus/commit/da162c72b4c9c7c843a1aa1ae1c23379cf4a8bc1))
* **deps:** update dependency @typescript-eslint/parser to v8.18.1 ([ed9c447](https://github.com/zhensherlock/watermark-js-plus/commit/ed9c44759dcfebf979a137e64fdbf5491e430eec))
* **deps:** update dependency @typescript-eslint/parser to v8.18.2 ([377f473](https://github.com/zhensherlock/watermark-js-plus/commit/377f4730b1d0b501b26088882df9f41b87d13280))
* **deps:** update dependency @typescript-eslint/parser to v8.19.0 ([f61b094](https://github.com/zhensherlock/watermark-js-plus/commit/f61b0942865e60a9cc5d81333d9908539224a706))
* **deps:** update dependency @typescript-eslint/parser to v8.19.1 ([bda6e01](https://github.com/zhensherlock/watermark-js-plus/commit/bda6e01dbfcfaec772f744b6f660758c0655f0a1))
* **deps:** update dependency @typescript-eslint/parser to v8.20.0 ([cc16596](https://github.com/zhensherlock/watermark-js-plus/commit/cc165961e035aec700fb97f9fe56fafb1075b2cc))
* **deps:** update dependency @typescript-eslint/parser to v8.21.0 ([2bb532d](https://github.com/zhensherlock/watermark-js-plus/commit/2bb532d52c535eef6a79110b5534807e32216654))
* **deps:** update dependency @typescript-eslint/parser to v8.23.0 ([f658196](https://github.com/zhensherlock/watermark-js-plus/commit/f658196ab956d5a3fa62a20b123ac7086022aba0))
* **deps:** update dependency @typescript-eslint/parser to v8.5.0 ([11276a2](https://github.com/zhensherlock/watermark-js-plus/commit/11276a2b1a842f4cd8e6e489aa9a511f1df642a2))
* **deps:** update dependency @typescript-eslint/parser to v8.6.0 ([1caa1c5](https://github.com/zhensherlock/watermark-js-plus/commit/1caa1c5675492c5ab62423b93dd8af135f136719))
* **deps:** update dependency @typescript-eslint/parser to v8.7.0 ([e1bb690](https://github.com/zhensherlock/watermark-js-plus/commit/e1bb6909c0a39c98f58e7f1bb69c88c34dd005f0))
* **deps:** update dependency @typescript-eslint/parser to v8.8.0 ([310c081](https://github.com/zhensherlock/watermark-js-plus/commit/310c081f520729a2a2a2c7a726167a454a13bf1a))
* **deps:** update dependency @typescript-eslint/parser to v8.8.1 ([c8dbcc8](https://github.com/zhensherlock/watermark-js-plus/commit/c8dbcc845843da8b1b227281720c0299d43feeb2))
* **deps:** update dependency @typescript-eslint/parser to v8.9.0 ([e9ef9ae](https://github.com/zhensherlock/watermark-js-plus/commit/e9ef9ae9624317fc90a5f53228b66264a5f4fbe7))
* **deps:** update dependency @vue/theme to v2.3.0 ([b3e8313](https://github.com/zhensherlock/watermark-js-plus/commit/b3e8313a2033352834cca07caddf0d69be7a6730))
* **deps:** update dependency core-js to v3.39.0 ([4575189](https://github.com/zhensherlock/watermark-js-plus/commit/45751898a416dab2db2052e8e28637b057e05a82))
* **deps:** update dependency core-js to v3.40.0 ([81fba2c](https://github.com/zhensherlock/watermark-js-plus/commit/81fba2c90a7300987fab60612d01a2c15fad95fe))
* **deps:** update dependency cross-fetch to v4.1.0 ([e43ce0c](https://github.com/zhensherlock/watermark-js-plus/commit/e43ce0c7c7e019a6dc04df8cee2cce32c76cce85))
* **deps:** update dependency element-plus to v2.8.3 ([421ec54](https://github.com/zhensherlock/watermark-js-plus/commit/421ec546393e55feb70afd19d0347c227c6fa0f7))
* **deps:** update dependency element-plus to v2.8.4 ([6ae89d0](https://github.com/zhensherlock/watermark-js-plus/commit/6ae89d0aaa045b3e9128a6c4a1d42de6308f085a))
* **deps:** update dependency element-plus to v2.8.5 ([15168cb](https://github.com/zhensherlock/watermark-js-plus/commit/15168cb90b26fb2ffa9821c7800939d6cdd46fad))
* **deps:** update dependency element-plus to v2.8.6 ([73a5979](https://github.com/zhensherlock/watermark-js-plus/commit/73a5979c4570c380c9082c4829aae4d9ead9af5d))
* **deps:** update dependency element-plus to v2.8.7 ([569b0af](https://github.com/zhensherlock/watermark-js-plus/commit/569b0afa3f0e1e4e7ae29de7494d65e2df21c6ef))
* **deps:** update dependency element-plus to v2.8.8 ([b88033c](https://github.com/zhensherlock/watermark-js-plus/commit/b88033c09190ddaed86cb00173db672b4251385f))
* **deps:** update dependency element-plus to v2.9.0 ([eb8f6ab](https://github.com/zhensherlock/watermark-js-plus/commit/eb8f6ab3dc0f439ad7546caac5b8d31c7d6c0e5c))
* **deps:** update dependency element-plus to v2.9.1 ([d0a6f93](https://github.com/zhensherlock/watermark-js-plus/commit/d0a6f9306c00a7f9cc2a84699caebc02ae030e52))
* **deps:** update dependency element-plus to v2.9.3 ([17a71ac](https://github.com/zhensherlock/watermark-js-plus/commit/17a71ac92f472957da0519dec21048d3f0d24ab9))
* **deps:** update dependency element-plus to v2.9.4 ([a631571](https://github.com/zhensherlock/watermark-js-plus/commit/a631571a5fa2e70c8db3aa1a839121f74f324e46))
* **deps:** update dependency eslint to v8.57.1 ([8298b9e](https://github.com/zhensherlock/watermark-js-plus/commit/8298b9eb51ea64253856b8f573d27b0f2572a1a4))
* **deps:** update dependency eslint-plugin-import to v2.31.0 ([d3c29fc](https://github.com/zhensherlock/watermark-js-plus/commit/d3c29fc512fcb6b7c4ca6afee9b5266a25cb6573))
* **deps:** update dependency husky to v9.1.6 ([880c96c](https://github.com/zhensherlock/watermark-js-plus/commit/880c96cfd18b2dbc25c204d5d8fc2b61733db4f2))
* **deps:** update dependency husky to v9.1.7 ([63d4629](https://github.com/zhensherlock/watermark-js-plus/commit/63d4629066ed071db1143c5c413a136ad696a9ed))
* **deps:** update dependency lint-staged to v15.2.11 ([3862dd8](https://github.com/zhensherlock/watermark-js-plus/commit/3862dd8ba2609274db38cfa0cfc202ce8a9be43e))
* **deps:** update dependency lint-staged to v15.3.0 ([a7077cb](https://github.com/zhensherlock/watermark-js-plus/commit/a7077cb79f930ad3a483cd465ca8e2e7c752e7da))
* **deps:** update dependency lint-staged to v15.4.1 ([d5962b9](https://github.com/zhensherlock/watermark-js-plus/commit/d5962b91e74573a3b153a6b449e39c1bc8d6a777))
* **deps:** update dependency lint-staged to v15.4.2 ([094ab14](https://github.com/zhensherlock/watermark-js-plus/commit/094ab14e1d75e21750059f0a4054ba27e48ff171))
* **deps:** update dependency lint-staged to v15.4.3 ([9d242b6](https://github.com/zhensherlock/watermark-js-plus/commit/9d242b6bd6395d66a17de286f5040d9bcd1daf6b))
* **deps:** update dependency pinia to v2.2.3 ([e86370a](https://github.com/zhensherlock/watermark-js-plus/commit/e86370a4f9c660b3dc199347f0ed3276999f43c2))
* **deps:** update dependency pinia to v2.2.4 ([3df4e32](https://github.com/zhensherlock/watermark-js-plus/commit/3df4e32e0647a8b0f6334f8d1d65b452493f9ba4))
* **deps:** update dependency pinia to v2.2.5 ([7d8ba9e](https://github.com/zhensherlock/watermark-js-plus/commit/7d8ba9e5ac7649061cfe9af78784d8c8b5876e54))
* **deps:** update dependency pinia to v2.2.6 ([acee3f4](https://github.com/zhensherlock/watermark-js-plus/commit/acee3f4a1a047358d4374177d124c87ac3118b46))
* **deps:** update dependency pinia to v2.2.7 ([f77ef93](https://github.com/zhensherlock/watermark-js-plus/commit/f77ef93200184a07ace9335d3849401435ec560c))
* **deps:** update dependency pinia to v2.2.8 ([53ffc8a](https://github.com/zhensherlock/watermark-js-plus/commit/53ffc8ae0216152b9d5e83ee842fba9f3dab3022))
* **deps:** update dependency pinia to v2.3.0 ([1aab02d](https://github.com/zhensherlock/watermark-js-plus/commit/1aab02d90277dde9af5dd2bef343a95603482c7b))
* **deps:** update dependency pinia to v2.3.1 ([ded8a27](https://github.com/zhensherlock/watermark-js-plus/commit/ded8a2751da641bd4ca3b9b6571a72959172fef6))
* **deps:** update dependency rollup to v4.21.3 ([250679e](https://github.com/zhensherlock/watermark-js-plus/commit/250679e6215f22c4e1e0d1109feceedc0b310a16))
* **deps:** update dependency rollup to v4.22.2 ([3b75ffb](https://github.com/zhensherlock/watermark-js-plus/commit/3b75ffba5b74b6d9792c073612b2305416268d53))
* **deps:** update dependency rollup to v4.22.4 ([a0d5bb9](https://github.com/zhensherlock/watermark-js-plus/commit/a0d5bb9fd843073d3be2ef0b331255ea86b0c871))
* **deps:** update dependency rollup to v4.22.5 ([2b51a05](https://github.com/zhensherlock/watermark-js-plus/commit/2b51a058b7d5bb4af7c1b4b5d6fad402e18d7e1b))
* **deps:** update dependency rollup to v4.24.0 ([f463ed8](https://github.com/zhensherlock/watermark-js-plus/commit/f463ed82d2184fcdce80d74237e81a108bea7a32))
* **deps:** update dependency rollup to v4.24.2 ([2fa5929](https://github.com/zhensherlock/watermark-js-plus/commit/2fa59299444f9fe365d1e74484778c9293d74a92))
* **deps:** update dependency rollup to v4.24.3 ([cc82424](https://github.com/zhensherlock/watermark-js-plus/commit/cc82424fbe42d3f2ab92f411508fc73db88b6ad3))
* **deps:** update dependency rollup to v4.24.4 ([21156a7](https://github.com/zhensherlock/watermark-js-plus/commit/21156a70a58f784d6368a122800fba76682b4862))
* **deps:** update dependency rollup to v4.25.0 ([07d5c29](https://github.com/zhensherlock/watermark-js-plus/commit/07d5c29264615619f7e50c649a076638293453f1))
* **deps:** update dependency rollup to v4.26.0 ([244f111](https://github.com/zhensherlock/watermark-js-plus/commit/244f1110f82b8c84649c17b4cccb8c52c67160eb))
* **deps:** update dependency rollup to v4.27.4 ([a5e2988](https://github.com/zhensherlock/watermark-js-plus/commit/a5e2988ecbf11b91ec393eca508baa2f2f6b2e3f))
* **deps:** update dependency rollup to v4.28.0 ([92701b3](https://github.com/zhensherlock/watermark-js-plus/commit/92701b30c88d4afa0967a2581126f0054d0856f9))
* **deps:** update dependency rollup to v4.28.1 ([001a9b4](https://github.com/zhensherlock/watermark-js-plus/commit/001a9b4712111f1a8e294bbdeaef626ce4e0d753))
* **deps:** update dependency rollup to v4.29.0 ([662ff87](https://github.com/zhensherlock/watermark-js-plus/commit/662ff87e6395a2c3a1a37c65f27532f58a388dc4))
* **deps:** update dependency rollup to v4.29.1 ([b735f96](https://github.com/zhensherlock/watermark-js-plus/commit/b735f960e9e30050d5758abab0b57c83756fc82d))
* **deps:** update dependency rollup to v4.30.1 ([da89bec](https://github.com/zhensherlock/watermark-js-plus/commit/da89becf8e282dcff63e50576befea383b6ba8d3))
* **deps:** update dependency rollup to v4.31.0 ([8177841](https://github.com/zhensherlock/watermark-js-plus/commit/81778417b4c646178b5c964aab9e3779288b7dd9))
* **deps:** update dependency rollup to v4.32.0 ([969fc37](https://github.com/zhensherlock/watermark-js-plus/commit/969fc37eccd9f221e2c94b24967487cd1a0aed9e))
* **deps:** update dependency rollup to v4.34.2 ([4b1796a](https://github.com/zhensherlock/watermark-js-plus/commit/4b1796a4bf4cc97cca75e88992ac3063830ee41e))
* **deps:** update dependency rollup to v4.34.6 ([bdc3157](https://github.com/zhensherlock/watermark-js-plus/commit/bdc3157c8c62354c4520373b363207b0ae0b3748))
* **deps:** update dependency rollup-plugin-sass to v1.14.0 ([5947c62](https://github.com/zhensherlock/watermark-js-plus/commit/5947c623df3d105427387d7f91ef808f1763b511))
* **deps:** update dependency rollup-plugin-sass to v1.15.2 ([b417bc5](https://github.com/zhensherlock/watermark-js-plus/commit/b417bc5783025dcbc121957e3d04fb63164cc1ab))
* **deps:** update dependency rollup-plugin-visualizer to v5.14.0 ([a914833](https://github.com/zhensherlock/watermark-js-plus/commit/a914833211df300fa636eb4cc573678ae6f81d87))
* **deps:** update dependency terser to v5.32.0 ([e632bdb](https://github.com/zhensherlock/watermark-js-plus/commit/e632bdb59e711fd56bf82ad9f8fc197e5f1e2c64))
* **deps:** update dependency terser to v5.33.0 ([75404d7](https://github.com/zhensherlock/watermark-js-plus/commit/75404d7aa848ebb86b97537edb2e247082b0e30d))
* **deps:** update dependency terser to v5.34.1 ([7ef44ab](https://github.com/zhensherlock/watermark-js-plus/commit/7ef44abbe2ddabe284748d306ae8f169322cbc80))
* **deps:** update dependency terser to v5.36.0 ([17418fa](https://github.com/zhensherlock/watermark-js-plus/commit/17418faf2c158d59f03e3c5a6187ec2768e5ebbf))
* **deps:** update dependency terser to v5.37.0 ([d83b78c](https://github.com/zhensherlock/watermark-js-plus/commit/d83b78c68d5b0c0c0eaf34c487e938943d4194f4))
* **deps:** update dependency terser to v5.38.1 ([4cdfb46](https://github.com/zhensherlock/watermark-js-plus/commit/4cdfb46c8324b2ea36e95de72a016b3393f0cb65))
* **deps:** update dependency typescript to v5.6.2 ([588e06e](https://github.com/zhensherlock/watermark-js-plus/commit/588e06ede40000ba962e28f08ac90a7f943392ec))
* **deps:** update dependency typescript to v5.6.3 ([c13bd64](https://github.com/zhensherlock/watermark-js-plus/commit/c13bd64a19c7032b4a35d4dad94b29005146fe84))
* **deps:** update dependency typescript to v5.7.2 ([4dc1b19](https://github.com/zhensherlock/watermark-js-plus/commit/4dc1b19b4bdc8c911d8f47a8ced98ef08e3690da))
* **deps:** update dependency typescript to v5.7.3 ([2dbae26](https://github.com/zhensherlock/watermark-js-plus/commit/2dbae26ff98a32db972af3da62ba7ade5712e139))
* **deps:** update dependency unplugin-element-plus to ^0.9.0 ([2429758](https://github.com/zhensherlock/watermark-js-plus/commit/2429758b59ff484989d4dde2fe0b074108a1047f))
* **deps:** update dependency vitepress to v1.4.0 ([a2bad3c](https://github.com/zhensherlock/watermark-js-plus/commit/a2bad3c91729f5f459501466bd41e7644fd22320))
* **deps:** update dependency vitepress to v1.4.1 ([5a6c64b](https://github.com/zhensherlock/watermark-js-plus/commit/5a6c64b1b4fba1c52385e675b2e6741948a33133))
* **deps:** update dependency vitepress to v1.4.3 ([5909dd9](https://github.com/zhensherlock/watermark-js-plus/commit/5909dd98908588fe4820df9e57bb54b485e6d0f7))
* **deps:** update dependency vitepress to v1.5.0 ([689147d](https://github.com/zhensherlock/watermark-js-plus/commit/689147d81b5fa6974851723122703914ed2621cb))
* **deps:** update dependency vitepress to v1.6.1 ([7f06534](https://github.com/zhensherlock/watermark-js-plus/commit/7f06534242f4326f3a6363645bdd440dcd6274ba))
* **deps:** update dependency vitepress to v1.6.3 ([83f414d](https://github.com/zhensherlock/watermark-js-plus/commit/83f414d86426b46f8174af8879586faaaa98520b))
* **deps:** update dependency vue to v3.5.10 ([3f87d3c](https://github.com/zhensherlock/watermark-js-plus/commit/3f87d3c412b5f9bce0688fadaeab7f7bd2709669))
* **deps:** update dependency vue to v3.5.11 ([3e4dd75](https://github.com/zhensherlock/watermark-js-plus/commit/3e4dd756e662a82197a971f00218ac23e47a4119))
* **deps:** update dependency vue to v3.5.12 ([f310166](https://github.com/zhensherlock/watermark-js-plus/commit/f3101667087f37c359b5b5ed6864e0ad2970f494))
* **deps:** update dependency vue to v3.5.13 ([53fa5a6](https://github.com/zhensherlock/watermark-js-plus/commit/53fa5a649e17c88db3e2c80de47a9ec47dfea8d5))
* **deps:** update dependency vue to v3.5.4 ([497bbfe](https://github.com/zhensherlock/watermark-js-plus/commit/497bbfe8729e911b8b8b88c6ec611e52954c0b10))
* **deps:** update dependency vue to v3.5.6 ([4419cf6](https://github.com/zhensherlock/watermark-js-plus/commit/4419cf658ef76ece1fb404682ba745386181a02c))
* **deps:** update dependency vue to v3.5.7 ([ed3da91](https://github.com/zhensherlock/watermark-js-plus/commit/ed3da91729cf055b7fb5706fda251165642041b5))
* **deps:** update dependency vue to v3.5.8 ([9bb1b01](https://github.com/zhensherlock/watermark-js-plus/commit/9bb1b01762554cb8b9c4bbc055d562a115d7c3e5))
* update dependencies ([c072677](https://github.com/zhensherlock/watermark-js-plus/commit/c07267767740f72e996706a8ace6d89f0cf683d7))
* update dependencies ([83283ba](https://github.com/zhensherlock/watermark-js-plus/commit/83283ba32613edaaf07225b6ecae2fe85d0b1760))


### 🐛 Bug Fixes | Bug 修复

* resetTransform support ie ([#935](https://github.com/zhensherlock/watermark-js-plus/issues/935)) ([e221e1b](https://github.com/zhensherlock/watermark-js-plus/commit/e221e1bba6d4a7e335803d53b7eb9d75331c5f06))
* update watermark type to use unknown for better type safety ([7535c41](https://github.com/zhensherlock/watermark-js-plus/commit/7535c4153fe900e1d73ccc124445a9ff4195d525))



## [1.5.6](https://github.com/zhensherlock/watermark-js-plus/compare/v1.5.5...v1.5.6) (2024-09-09)


### 🎫 Chores | 其他更新

* **deps:** update dependency cssnano to v7.0.6 ([1b0176b](https://github.com/zhensherlock/watermark-js-plus/commit/1b0176b0b13157e6e3a240ecdfd34241c52e48d2))
* **deps:** update dependency element-plus to v2.8.2 ([1c4f2f5](https://github.com/zhensherlock/watermark-js-plus/commit/1c4f2f594da2611dfece218f8de33ba8def08141))
* **deps:** update dependency vue to v3.5.3 ([3767160](https://github.com/zhensherlock/watermark-js-plus/commit/3767160f58afd98e6dff5929703a32d4b1bcd809))
* update dependencies ([38914f9](https://github.com/zhensherlock/watermark-js-plus/commit/38914f9e950a97d144a77ac92a29f3fc3df6be9d))


### 🐛 Bug Fixes | Bug 修复

* correct clearCanvas method to handle devicePixelRatio scaling ([#848](https://github.com/zhensherlock/watermark-js-plus/issues/848)) ([38ef3fa](https://github.com/zhensherlock/watermark-js-plus/commit/38ef3fa9ae52964dfcde07dd60e5062e64604ab3))



## [1.5.5](https://github.com/zhensherlock/watermark-js-plus/compare/v1.5.4...v1.5.5) (2024-09-04)


### ✨ Features | 新功能

* add monitorProtection [#863](https://github.com/zhensherlock/watermark-js-plus/issues/863) ([80addaf](https://github.com/zhensherlock/watermark-js-plus/commit/80addaf635397508ac30d650bb8294b993a6b87c))


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v8.4.0 ([3ab3df4](https://github.com/zhensherlock/watermark-js-plus/commit/3ab3df45e0bd0d3a778386890382c86620b1defa))
* **deps:** update dependency eslint-plugin-import to v2.30.0 ([34882e4](https://github.com/zhensherlock/watermark-js-plus/commit/34882e45543c0104b04457062c6b697834d5d37d))
* **deps:** update dependency lint-staged to v15.2.10 ([0725212](https://github.com/zhensherlock/watermark-js-plus/commit/0725212560a06215497862af92c04ee5c7c9fa7f))
* **deps:** update dependency rollup to v4.21.2 ([06d0a3d](https://github.com/zhensherlock/watermark-js-plus/commit/06d0a3d38db610d7c1dd68074bc6433af2b0fc36))
* **deps:** update dependency vue to v3.5.1 ([40d3998](https://github.com/zhensherlock/watermark-js-plus/commit/40d39981eaa3930685f926e9654c68d031459d7f))
* update dependencies ([2fe33a1](https://github.com/zhensherlock/watermark-js-plus/commit/2fe33a1b90e37870dd08cc5daa9bd27969a6fa00))


### 🐛 Bug Fixes | Bug 修复

* watermark check function ([b58002e](https://github.com/zhensherlock/watermark-js-plus/commit/b58002eee89c77a89f6c8af4f1892e6a47854c83))



## [1.5.4](https://github.com/zhensherlock/watermark-js-plus/compare/v1.5.3...v1.5.4) (2024-08-30)


### ✅ Tests | 测试

* add create BlindWatermark test ([a430f69](https://github.com/zhensherlock/watermark-js-plus/commit/a430f692ae831a9d398adf270365eadeff4ee434))
* add create Watermark test ([c0cfdcc](https://github.com/zhensherlock/watermark-js-plus/commit/c0cfdccd5ff6862ab82614e1a10186902633c626))
* add image watermark test ([c132c74](https://github.com/zhensherlock/watermark-js-plus/commit/c132c7453c5a39a0dc38e12189b5c989045539c6))
* add jest ([b2c5869](https://github.com/zhensherlock/watermark-js-plus/commit/b2c58696b586adeb4a2f632e0c4e7c89987bcbf7))
* add jest image transformer ([1b75aec](https://github.com/zhensherlock/watermark-js-plus/commit/1b75aeca1a4b963e20042c0c9389f10191b6548d))
* add jest image transformer ([2fabc30](https://github.com/zhensherlock/watermark-js-plus/commit/2fabc30f4871f001bb3fa1905b7ddd9b860bc492))
* update create BlindWatermark test ([bd599f2](https://github.com/zhensherlock/watermark-js-plus/commit/bd599f24f9d634eec7a63bf825b7f402a6b73693))
* update create BlindWatermark test ([50ece22](https://github.com/zhensherlock/watermark-js-plus/commit/50ece22d877807318dd1f56335874ca21f9f0ae2))
* update image watermark test ([9185222](https://github.com/zhensherlock/watermark-js-plus/commit/91852225ac4b61e2676a50c5dafc1d8de179b7fe))
* update image watermark test ([69727f3](https://github.com/zhensherlock/watermark-js-plus/commit/69727f3404c53b5f5ed16a4d2ec00eff7ca30480))
* update image watermark test ([013eea4](https://github.com/zhensherlock/watermark-js-plus/commit/013eea47c24437472f77cded6b24354fbf13617b))
* update image watermark test ([940a6ba](https://github.com/zhensherlock/watermark-js-plus/commit/940a6ba18e9b4ca1b256c0d4c2a4af78c4a58310))
* update image watermark test ([a0c8f95](https://github.com/zhensherlock/watermark-js-plus/commit/a0c8f9513ec83b64a932d7b1edcdb63c57a48054))
* update jest image transformer ([5e9549d](https://github.com/zhensherlock/watermark-js-plus/commit/5e9549dc9b04a3c1d04a4a38e9c5feac1c2b9281))
* update watermark test ([46f8d66](https://github.com/zhensherlock/watermark-js-plus/commit/46f8d666d238cbef5224b73ed1db4057fbc2ba19))
* update watermark test ([2e138af](https://github.com/zhensherlock/watermark-js-plus/commit/2e138af111a2715ae00e06ac5467d13adcb8d8c4))
* update watermark test ([c282dde](https://github.com/zhensherlock/watermark-js-plus/commit/c282ddee0f2bc15b6ef6197b81fb2c38feee1570))
* update watermark test ([70fb32a](https://github.com/zhensherlock/watermark-js-plus/commit/70fb32a7f968c27463867783d2a890654ad6475b))
* update watermark test ([067fb0a](https://github.com/zhensherlock/watermark-js-plus/commit/067fb0a89730ddd16cc9640a77444a0ccfd16173))
* update watermark test ([b88bb84](https://github.com/zhensherlock/watermark-js-plus/commit/b88bb84f1f0359a2fe2d3cbb152c53f5d610d45a))
* update watermark test ([337a953](https://github.com/zhensherlock/watermark-js-plus/commit/337a9536b9d8932564cc1891eab1ef85f6b1c44e))


### ✨ Features | 新功能

* add multiline text support with \n line breaks ([51d5144](https://github.com/zhensherlock/watermark-js-plus/commit/51d51441223a419df65e905c30cd527309101c1b))
* add rich text support with <br> tags ([5470c57](https://github.com/zhensherlock/watermark-js-plus/commit/5470c57f49623c3b3815dce4880c761e2f9d073f))
* support ie 11 ([#809](https://github.com/zhensherlock/watermark-js-plus/issues/809)) ([26d420c](https://github.com/zhensherlock/watermark-js-plus/commit/26d420c0e68e5b32b8fcada7d71f63c9413aebc0))


### 🎫 Chores | 其他更新

* add parent element validation tip ([9bf4c2f](https://github.com/zhensherlock/watermark-js-plus/commit/9bf4c2f955359013d450311ccfc7a4450a9c75c7))
* **deps:** update babel monorepo to v7.24.7 ([48599e3](https://github.com/zhensherlock/watermark-js-plus/commit/48599e344a6fe3647f1cde1b2c9385831bcf1d6c))
* **deps:** update babel monorepo to v7.24.8 ([36fca82](https://github.com/zhensherlock/watermark-js-plus/commit/36fca82f4b0311adb47ef4b38280d5a28ae7b396))
* **deps:** update babel monorepo to v7.25.0 ([f8e294a](https://github.com/zhensherlock/watermark-js-plus/commit/f8e294ad22c9d632cf4f407a0bc53e1f54dd802f))
* **deps:** update babel monorepo to v7.25.2 ([54096a6](https://github.com/zhensherlock/watermark-js-plus/commit/54096a64db2509f88061bad8deb34673b35ad614))
* **deps:** update babel monorepo to v7.25.4 ([548921a](https://github.com/zhensherlock/watermark-js-plus/commit/548921af9c930c1954131ace0c9d1e5ab739aefe))
* **deps:** update commitlint monorepo to v19.4.1 ([e9f3744](https://github.com/zhensherlock/watermark-js-plus/commit/e9f3744808a7d84ad36e9878e4c78524d82750a5))
* **deps:** update dependency @babel/core to v7.24.9 ([c2f0464](https://github.com/zhensherlock/watermark-js-plus/commit/c2f046452846fbfe556a159bd518695b1c884972))
* **deps:** update dependency @babel/eslint-parser to v7.25.1 ([0446383](https://github.com/zhensherlock/watermark-js-plus/commit/0446383b232d8cd0d982f7e77ebb47563ebdb46d))
* **deps:** update dependency @babel/preset-env to v7.25.3 ([12c11aa](https://github.com/zhensherlock/watermark-js-plus/commit/12c11aa304e5b12c7a0bd82280ec767ce923d82c))
* **deps:** update dependency @commitlint/cli to v19.4.0 ([c84f305](https://github.com/zhensherlock/watermark-js-plus/commit/c84f30583e80057dae83cf3f6205cddeb27c8570))
* **deps:** update dependency @rollup/plugin-commonjs to v26 ([1f36c7c](https://github.com/zhensherlock/watermark-js-plus/commit/1f36c7c3046ca8bf21355248e00a92f1bf51b2c3))
* **deps:** update dependency @rollup/plugin-commonjs to v26 ([150a32e](https://github.com/zhensherlock/watermark-js-plus/commit/150a32e3c6cb2824987b1bf7644665cab5ee2710))
* **deps:** update dependency @rollup/plugin-replace to v5.0.7 ([4897dcd](https://github.com/zhensherlock/watermark-js-plus/commit/4897dcdebd04ea6d06c98f3f77e107887798a51d))
* **deps:** update dependency @types/markdown-it to v14.1.2 ([e5c917a](https://github.com/zhensherlock/watermark-js-plus/commit/e5c917adc4b4c026a709a91bc3295271d7a0c44c))
* **deps:** update dependency @typescript-eslint/parser to v7.13.0 ([7e58c59](https://github.com/zhensherlock/watermark-js-plus/commit/7e58c59c54af7afb9f8c2e412496a7e6a09c06bb))
* **deps:** update dependency @typescript-eslint/parser to v7.13.1 ([68d5173](https://github.com/zhensherlock/watermark-js-plus/commit/68d5173c3b54374b1d49c79acba4da54f37f2bdf))
* **deps:** update dependency @typescript-eslint/parser to v7.14.1 ([c6300f5](https://github.com/zhensherlock/watermark-js-plus/commit/c6300f5f883cb4e1b4ce49d8bc0a36eaf78a41ab))
* **deps:** update dependency @typescript-eslint/parser to v7.15.0 ([7d6959d](https://github.com/zhensherlock/watermark-js-plus/commit/7d6959d77ffe253a8507d8fa9bf534b5061f7d48))
* **deps:** update dependency @typescript-eslint/parser to v7.16.0 ([fb82b21](https://github.com/zhensherlock/watermark-js-plus/commit/fb82b215bf5f3b6281d5d668fbe7a116c9ba9fba))
* **deps:** update dependency @typescript-eslint/parser to v7.16.1 ([fcd46aa](https://github.com/zhensherlock/watermark-js-plus/commit/fcd46aa7e3e25d41caf2cb9217047d201fa9bf85))
* **deps:** update dependency @typescript-eslint/parser to v7.17.0 ([7b8016f](https://github.com/zhensherlock/watermark-js-plus/commit/7b8016f89ce06d4a66714c967404496f603b44bb))
* **deps:** update dependency @typescript-eslint/parser to v7.18.0 ([ac1366a](https://github.com/zhensherlock/watermark-js-plus/commit/ac1366a360109710a112c2f97b5e67f70824751c))
* **deps:** update dependency @typescript-eslint/parser to v8 ([9c16286](https://github.com/zhensherlock/watermark-js-plus/commit/9c162866e7901997a53e9087b52d69299a65e130))
* **deps:** update dependency @typescript-eslint/parser to v8.2.0 ([797f76e](https://github.com/zhensherlock/watermark-js-plus/commit/797f76ee285fec632d93d03eb0c3156d8ceea522))
* **deps:** update dependency @typescript-eslint/parser to v8.3.0 ([59e881b](https://github.com/zhensherlock/watermark-js-plus/commit/59e881b641fd59838abe012011f453b7dbccef6b))
* **deps:** update dependency autoprefixer to v10.4.20 ([c35a723](https://github.com/zhensherlock/watermark-js-plus/commit/c35a723a608298e5cfc1b43b0e33c81f08ba359a))
* **deps:** update dependency core-js to v3.38.0 ([2739094](https://github.com/zhensherlock/watermark-js-plus/commit/27390949b9c8bec2f4a8656719487800c198d469))
* **deps:** update dependency core-js to v3.38.1 ([87ebade](https://github.com/zhensherlock/watermark-js-plus/commit/87ebadee34f6c0ef13622ad4a941365f1957fc96))
* **deps:** update dependency cssnano to v7.0.2 ([e04eb1c](https://github.com/zhensherlock/watermark-js-plus/commit/e04eb1c15ff33d6c4801c0b67b0d3324d5960b03))
* **deps:** update dependency cssnano to v7.0.3 ([5a2694b](https://github.com/zhensherlock/watermark-js-plus/commit/5a2694bee2146de6938e0c85f9e531e6dbe1590b))
* **deps:** update dependency cssnano to v7.0.4 ([eec61ef](https://github.com/zhensherlock/watermark-js-plus/commit/eec61efec42e36219a008353d9ce01769e95f795))
* **deps:** update dependency cssnano to v7.0.5 ([f751293](https://github.com/zhensherlock/watermark-js-plus/commit/f751293d4ba96a31d288226b89a66a474ca16fc9))
* **deps:** update dependency element-plus to v2.7.5 ([b6ddb01](https://github.com/zhensherlock/watermark-js-plus/commit/b6ddb0179f376e57a77028f30c1ae482cfe01665))
* **deps:** update dependency element-plus to v2.7.6 ([ae927e9](https://github.com/zhensherlock/watermark-js-plus/commit/ae927e9719805e25da5ce54ada22fa73eeabba58))
* **deps:** update dependency element-plus to v2.7.7 ([834b512](https://github.com/zhensherlock/watermark-js-plus/commit/834b512fdad57fb076dc3125b47a4eb0cf800293))
* **deps:** update dependency element-plus to v2.7.8 ([7eac23b](https://github.com/zhensherlock/watermark-js-plus/commit/7eac23b4abe6a1aebba5969868418cc335b838b4))
* **deps:** update dependency element-plus to v2.8.0 ([a4681f3](https://github.com/zhensherlock/watermark-js-plus/commit/a4681f362c93edfd0e5e4f1dd5bea921ef08f667))
* **deps:** update dependency element-plus to v2.8.1 ([10a062e](https://github.com/zhensherlock/watermark-js-plus/commit/10a062e9d258a4091dfe7c4d9f183d31f1e375a2))
* **deps:** update dependency husky to v9.1.0 ([479b1d8](https://github.com/zhensherlock/watermark-js-plus/commit/479b1d857aad971429e87e29a1f787fc11133c44))
* **deps:** update dependency husky to v9.1.1 ([7f90240](https://github.com/zhensherlock/watermark-js-plus/commit/7f9024022d9022d4b8a9b7ef88d182087979b0cb))
* **deps:** update dependency husky to v9.1.2 ([00b02b8](https://github.com/zhensherlock/watermark-js-plus/commit/00b02b8ac4c31d9a4b3b2f3aa57774d5c38d6a76))
* **deps:** update dependency husky to v9.1.3 ([7d25a42](https://github.com/zhensherlock/watermark-js-plus/commit/7d25a42ad9b05f1564da5a1051c8fbca383c97e7))
* **deps:** update dependency husky to v9.1.4 ([ce84a1c](https://github.com/zhensherlock/watermark-js-plus/commit/ce84a1cd218ad48f51d26f0cdb368015c12607db))
* **deps:** update dependency husky to v9.1.5 ([99b7605](https://github.com/zhensherlock/watermark-js-plus/commit/99b7605629d6e6f4af8ff0cb1025f8d64e712e00))
* **deps:** update dependency lint-staged to v15.2.7 ([a6b43db](https://github.com/zhensherlock/watermark-js-plus/commit/a6b43dbe3d594b61b4b2d2774802680d96574879))
* **deps:** update dependency lint-staged to v15.2.8 ([43ada60](https://github.com/zhensherlock/watermark-js-plus/commit/43ada60e9fd6d80345b51cce1cfeee4f8f8a5751))
* **deps:** update dependency lint-staged to v15.2.9 ([47ad7bb](https://github.com/zhensherlock/watermark-js-plus/commit/47ad7bb61c857c4b59cc0baf3a2309f72f5a3769))
* **deps:** update dependency pinia to v2.2.0 ([9332108](https://github.com/zhensherlock/watermark-js-plus/commit/9332108ddd77b9db8f2f5e066e0cb7a5d8e94c41))
* **deps:** update dependency pinia to v2.2.1 ([ace62ea](https://github.com/zhensherlock/watermark-js-plus/commit/ace62ead821e1021519ae2ae62391b93591abab6))
* **deps:** update dependency pinia to v2.2.2 ([0c093c0](https://github.com/zhensherlock/watermark-js-plus/commit/0c093c06a9a95cfa9c1eab4fa23513f22a13041f))
* **deps:** update dependency rimraf to v5.0.8 ([7174cd4](https://github.com/zhensherlock/watermark-js-plus/commit/7174cd48129fb7ae97031a4b7661cfcd039442da))
* **deps:** update dependency rimraf to v5.0.9 ([fc0bfe3](https://github.com/zhensherlock/watermark-js-plus/commit/fc0bfe3b746326254bd35b50f6632004ac13aea2))
* **deps:** update dependency rimraf to v6 ([ac9caf5](https://github.com/zhensherlock/watermark-js-plus/commit/ac9caf5ce9ba3161ae4b5571e024367ceaef73f7))
* **deps:** update dependency rimraf to v6.0.1 ([264294f](https://github.com/zhensherlock/watermark-js-plus/commit/264294f5e50ee6ae5fa374d28fcf83b42d67fce8))
* **deps:** update dependency rollup to v4.18.1 ([efa530f](https://github.com/zhensherlock/watermark-js-plus/commit/efa530f0774d3f5851f900b91746c2a57796911c))
* **deps:** update dependency rollup to v4.19.0 ([34b4d26](https://github.com/zhensherlock/watermark-js-plus/commit/34b4d26477bb8dc276fe28284a47b756d9508195))
* **deps:** update dependency rollup to v4.19.1 ([053d265](https://github.com/zhensherlock/watermark-js-plus/commit/053d2657ba26983cb4ce20b062ed4942947b5d2b))
* **deps:** update dependency rollup to v4.19.2 ([dd48cb5](https://github.com/zhensherlock/watermark-js-plus/commit/dd48cb5012b7750fadff193068fbc2886f777df7))
* **deps:** update dependency rollup to v4.20.0 ([40fdc93](https://github.com/zhensherlock/watermark-js-plus/commit/40fdc93c16e35b5a5973c17e47bad861e248aa7b))
* **deps:** update dependency rollup to v4.21.0 ([bc2ee31](https://github.com/zhensherlock/watermark-js-plus/commit/bc2ee3121b87223cf39fd8a0c15814541b080157))
* **deps:** update dependency rollup to v4.21.1 ([b7a4d20](https://github.com/zhensherlock/watermark-js-plus/commit/b7a4d20ac540ba7031179f1bcfdf3bb9143c2d33))
* **deps:** update dependency rollup-plugin-sass to v1.13.0 ([6d14720](https://github.com/zhensherlock/watermark-js-plus/commit/6d147208a9ba92ac5834e9ae13507856cb2a37fe))
* **deps:** update dependency rollup-plugin-sass to v1.13.1 ([a19577e](https://github.com/zhensherlock/watermark-js-plus/commit/a19577ec9878ad36075f2c50fd4666a24a421d98))
* **deps:** update dependency rollup-plugin-sass to v1.13.2 ([eb8a8d5](https://github.com/zhensherlock/watermark-js-plus/commit/eb8a8d51eaeeb40e0302e6b11a0c21e5576765a8))
* **deps:** update dependency terser to v5.31.1 ([bac73c2](https://github.com/zhensherlock/watermark-js-plus/commit/bac73c282ab03d42eba89ee42efe682edb34c98e))
* **deps:** update dependency terser to v5.31.2 ([587c27f](https://github.com/zhensherlock/watermark-js-plus/commit/587c27fb5b5975ef7ecf7b59506dc7dd8a0f60da))
* **deps:** update dependency terser to v5.31.3 ([a7a44ef](https://github.com/zhensherlock/watermark-js-plus/commit/a7a44ef9c2810c35e410ec911fd21ca48845bad1))
* **deps:** update dependency terser to v5.31.5 ([b40cc4a](https://github.com/zhensherlock/watermark-js-plus/commit/b40cc4a28b5bbdb1f25f7ec109d739fd97b44b7c))
* **deps:** update dependency terser to v5.31.6 ([2b5efec](https://github.com/zhensherlock/watermark-js-plus/commit/2b5efec836a90d9445b54a5c4f12ea2344f10fc3))
* **deps:** update dependency ts-jest to v29.2.0 ([4214fc1](https://github.com/zhensherlock/watermark-js-plus/commit/4214fc1e8f623d27b8209b74715b0f174799b60c))
* **deps:** update dependency ts-jest to v29.2.2 ([799495a](https://github.com/zhensherlock/watermark-js-plus/commit/799495aa5bd47b19ac911a5d8349d54ab35295e7))
* **deps:** update dependency ts-jest to v29.2.3 ([b85c75c](https://github.com/zhensherlock/watermark-js-plus/commit/b85c75c3bff905b7c3cefa9488416b3faeee9a24))
* **deps:** update dependency ts-jest to v29.2.4 ([3ee0e06](https://github.com/zhensherlock/watermark-js-plus/commit/3ee0e064a94e317437fa3b839f9826ec13fbedd9))
* **deps:** update dependency ts-jest to v29.2.5 ([bccbac2](https://github.com/zhensherlock/watermark-js-plus/commit/bccbac2a5c5c237d2d009f363ab5ebdabce1cdee))
* **deps:** update dependency typescript to v5.5.2 ([a0d4d4f](https://github.com/zhensherlock/watermark-js-plus/commit/a0d4d4f14964aeb6a9ac710b5b5a952f9d052a37))
* **deps:** update dependency typescript to v5.5.3 ([62c6c5c](https://github.com/zhensherlock/watermark-js-plus/commit/62c6c5cf800f774dd63b06b854544327ed6b8ca6))
* **deps:** update dependency typescript to v5.5.4 ([e235d7b](https://github.com/zhensherlock/watermark-js-plus/commit/e235d7bf6311ba0aaf640d02bac74e00bfe38cc1))
* **deps:** update dependency vitepress to v1.2.3 ([ce925c1](https://github.com/zhensherlock/watermark-js-plus/commit/ce925c1c204fdfe020f629610414c569033e1bb1))
* **deps:** update dependency vitepress to v1.3.0 ([26ffb64](https://github.com/zhensherlock/watermark-js-plus/commit/26ffb64a8254fcf74ad78719f65510f2679e5193))
* **deps:** update dependency vitepress to v1.3.1 ([2a1ea78](https://github.com/zhensherlock/watermark-js-plus/commit/2a1ea78d7155f258e97cb3d5b843179156c5ccff))
* **deps:** update dependency vitepress to v1.3.2 ([ae75342](https://github.com/zhensherlock/watermark-js-plus/commit/ae75342152ca26b5a70eab2df5dad46c74544f01))
* **deps:** update dependency vitepress to v1.3.3 ([7cfb0c6](https://github.com/zhensherlock/watermark-js-plus/commit/7cfb0c69f303c4d1bc678706bd543250a569ada1))
* **deps:** update dependency vitepress to v1.3.4 ([08c98e1](https://github.com/zhensherlock/watermark-js-plus/commit/08c98e19ac0602ba631d879b80078dfe52ef70d1))
* **deps:** update dependency vue to v3.4.28 ([b73e8a8](https://github.com/zhensherlock/watermark-js-plus/commit/b73e8a8d5d06cc208d6180b115c0d9e04ce586bc))
* **deps:** update dependency vue to v3.4.30 ([246a7a6](https://github.com/zhensherlock/watermark-js-plus/commit/246a7a6b7e84be67717099ca711765fbebad8872))
* **deps:** update dependency vue to v3.4.31 ([2ee6010](https://github.com/zhensherlock/watermark-js-plus/commit/2ee60106fa97972fac260c608bb925d352ab9b2a))
* **deps:** update dependency vue to v3.4.32 ([a832d47](https://github.com/zhensherlock/watermark-js-plus/commit/a832d478f3af6ead50a4b29c3798ddfcba8a5a5f))
* **deps:** update dependency vue to v3.4.33 ([272e8f5](https://github.com/zhensherlock/watermark-js-plus/commit/272e8f56823f2aae6fc3183eb5fa1f22bed2c86d))
* **deps:** update dependency vue to v3.4.34 ([1bd1a73](https://github.com/zhensherlock/watermark-js-plus/commit/1bd1a7328fa5d8f1c81069d5ce9641ddfeed8017))
* **deps:** update dependency vue to v3.4.35 ([4d75457](https://github.com/zhensherlock/watermark-js-plus/commit/4d75457964e1526893780ee472d046a6d4135c2b))
* **deps:** update dependency vue to v3.4.36 ([446c636](https://github.com/zhensherlock/watermark-js-plus/commit/446c636a88bd3931ffafd62bc2b7f2b1e5d5ceb9))
* **deps:** update dependency vue to v3.4.37 ([3a4c5d6](https://github.com/zhensherlock/watermark-js-plus/commit/3a4c5d69a97d57bc8c2420a220c6a8b37f8cf434))
* **docs:** typo ([75b9a4e](https://github.com/zhensherlock/watermark-js-plus/commit/75b9a4e32be323133cc9ff7e5ce5d55f2e938334))
* update dependencies ([7db04df](https://github.com/zhensherlock/watermark-js-plus/commit/7db04dfb6abb1bbbaf7cd89addabe333d83f843c))
* update dependencies ([6b47ce4](https://github.com/zhensherlock/watermark-js-plus/commit/6b47ce476c3d6b2d624c7edb88e582df7c870173))
* update dependencies ([56bf411](https://github.com/zhensherlock/watermark-js-plus/commit/56bf411dea1377d2943818bb3f0f4a98cbc7ca4a))
* update dependencies ([46b6a3e](https://github.com/zhensherlock/watermark-js-plus/commit/46b6a3e87fd70f503b827df1633730a3b52c1c93))
* update dependencies ([08a2caa](https://github.com/zhensherlock/watermark-js-plus/commit/08a2caaf09f960f2fcab102ba4673327df594672))
* update dependencies ([79a4420](https://github.com/zhensherlock/watermark-js-plus/commit/79a4420532822967de53c8131274930d2f37e6e7))
* update dependencies ([39da558](https://github.com/zhensherlock/watermark-js-plus/commit/39da558e5590196733bb69444083af93fa8add10))


### 🐛 Bug Fixes | Bug 修复

* test error ([e4a342f](https://github.com/zhensherlock/watermark-js-plus/commit/e4a342f95a9d523621ea4abcfedad35381495970))
* the create method executed multiple times ([#815](https://github.com/zhensherlock/watermark-js-plus/issues/815)) ([00f2fc5](https://github.com/zhensherlock/watermark-js-plus/commit/00f2fc5f696a0dc54fbaa3f1d847955bca997e7c))
* 修复富文本元素宽高不正确的问题 ([ac21394](https://github.com/zhensherlock/watermark-js-plus/commit/ac21394fcfc8c61f485724a667fb0f028e4f4719))



## [1.5.1](https://github.com/zhensherlock/watermark-js-plus/compare/v1.5.0...v1.5.1) (2024-05-28)


### ✨ Features | 新功能

* add wordSpacing ([6205bfc](https://github.com/zhensherlock/watermark-js-plus/commit/6205bfc2992364d977ee2d227c90779aeba588e7))


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.24.6 ([71fabf3](https://github.com/zhensherlock/watermark-js-plus/commit/71fabf3388d8613009c50469e1267c01e9ab0bd5))
* **deps:** update dependency @rollup/plugin-commonjs to v25.0.8 ([edc8652](https://github.com/zhensherlock/watermark-js-plus/commit/edc8652a0252242a0feadd30468ffed5fc8c0410))
* **deps:** update dependency @typescript-eslint/parser to v7.10.0 ([504c91f](https://github.com/zhensherlock/watermark-js-plus/commit/504c91f139fe5f5c72b37a6e9a86e1e4799340fd))
* **deps:** update dependency @typescript-eslint/parser to v7.11.0 ([43e8387](https://github.com/zhensherlock/watermark-js-plus/commit/43e8387fb002df5e1c000666945cd7dff58fc2ef))
* **deps:** update dependency @vue/theme to v2.2.11 ([4013cce](https://github.com/zhensherlock/watermark-js-plus/commit/4013cce4fcd8214cf1619550d7a4623d04a5667d))
* **deps:** update dependency @vue/theme to v2.2.12 ([7fe3569](https://github.com/zhensherlock/watermark-js-plus/commit/7fe356956eb973f09e60c37a86695560b4e78f9c))
* **deps:** update dependency @vue/theme to v2.2.8 ([a728b9e](https://github.com/zhensherlock/watermark-js-plus/commit/a728b9e52c9163f898fe4d35d4f015bdefb86a74))
* **deps:** update dependency core-js to v3.37.1 ([ddf912f](https://github.com/zhensherlock/watermark-js-plus/commit/ddf912f2441422532e1a13344e0fb70492b24770))
* **deps:** update dependency element-plus to v2.7.3 ([7ce768e](https://github.com/zhensherlock/watermark-js-plus/commit/7ce768ec842f40ea8358a4332b94d394aadff59d))
* **deps:** update dependency lint-staged to v15.2.5 ([33803b4](https://github.com/zhensherlock/watermark-js-plus/commit/33803b4cd2c280a4a8e7616148eac1ecc69b8476))
* **deps:** update dependency rimraf to v5.0.7 ([aced50e](https://github.com/zhensherlock/watermark-js-plus/commit/aced50e5b519b2dbf477e9ff0e1c681d86c1a59c))
* **deps:** update dependency rollup to v4.18.0 ([ca4d903](https://github.com/zhensherlock/watermark-js-plus/commit/ca4d9036104a47e4f8c13b60081b8cd284fafe43))
* **deps:** update dependency vitepress to v1.2.2 ([a2b3327](https://github.com/zhensherlock/watermark-js-plus/commit/a2b3327714eaca489cab251cf07d0b26ada4548d))
* update dependencies ([#597](https://github.com/zhensherlock/watermark-js-plus/issues/597), [#598](https://github.com/zhensherlock/watermark-js-plus/issues/598), [#599](https://github.com/zhensherlock/watermark-js-plus/issues/599), [#600](https://github.com/zhensherlock/watermark-js-plus/issues/600)) ([796ff79](https://github.com/zhensherlock/watermark-js-plus/commit/796ff79794372b34f4d75e789aed3f35cee546bc))
* update dependencies ([#604](https://github.com/zhensherlock/watermark-js-plus/issues/604)) ([1465712](https://github.com/zhensherlock/watermark-js-plus/commit/14657129b273d4923c0f6bd17052fb9e3ac811b8))
* update dependencies ([#613](https://github.com/zhensherlock/watermark-js-plus/issues/613), [#614](https://github.com/zhensherlock/watermark-js-plus/issues/614), [#615](https://github.com/zhensherlock/watermark-js-plus/issues/615), [#616](https://github.com/zhensherlock/watermark-js-plus/issues/616), [#617](https://github.com/zhensherlock/watermark-js-plus/issues/617), [#619](https://github.com/zhensherlock/watermark-js-plus/issues/619)) ([ae5c8e3](https://github.com/zhensherlock/watermark-js-plus/commit/ae5c8e3b5622d544ede00c1a9c623953736c8d63))
* update dependency vitepress to v1.2.0 ([#601](https://github.com/zhensherlock/watermark-js-plus/issues/601)) ([10f3cfd](https://github.com/zhensherlock/watermark-js-plus/commit/10f3cfd9f122e0b740c24441b303376180d39b94))



## [1.4.25](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.24...v1.4.25) (2024-05-12)


### 🎫 Chores | 其他更新

* **deps:** update dependency rimraf to v5.0.6 ([771c9ae](https://github.com/zhensherlock/watermark-js-plus/commit/771c9ae642f319c1c2cf103edb9c2df55e93ed21))
* **deps:** update dependency vue to v3.4.27 ([bf98864](https://github.com/zhensherlock/watermark-js-plus/commit/bf98864aafe326ee536e6ea7b59f05296ffdb784))
* update dependency rimraf to v5.0.6 ([#588](https://github.com/zhensherlock/watermark-js-plus/issues/588)) ([9d94310](https://github.com/zhensherlock/watermark-js-plus/commit/9d94310b0546f4db3a672d1feec039aa94ab3acc))
* update dependency vue to v3.4.27 ([#589](https://github.com/zhensherlock/watermark-js-plus/issues/589)) ([091107d](https://github.com/zhensherlock/watermark-js-plus/commit/091107d19dcd3230cd44bf4a6d0f9b6e3978d612))



## [1.4.24](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.23...v1.4.24) (2024-05-08)


### 🐛 Bug Fixes | Bug 修复

* SyntaxError: Unexpected token 'export' ([#583](https://github.com/zhensherlock/watermark-js-plus/issues/583)) ([53d474e](https://github.com/zhensherlock/watermark-js-plus/commit/53d474ecd5809a3b6dedf36906e0d96727cfe15b))



## [1.4.23](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.22...v1.4.23) (2024-05-08)


### ✨ Features | 新功能

* export types ([b97e864](https://github.com/zhensherlock/watermark-js-plus/commit/b97e864297ee8eaaa0f32b12c2cc0c6368323dde))


### 🐛 Bug Fixes | Bug 修复

* SyntaxError: Unexpected token 'export' ([#583](https://github.com/zhensherlock/watermark-js-plus/issues/583)) ([39e39d4](https://github.com/zhensherlock/watermark-js-plus/commit/39e39d4e771149fdb2f1b95f4f6a77c6205dea0a))



## [1.4.22](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.21...v1.4.22) (2024-05-06)


### 🐛 Bug Fixes | Bug 修复

* exports import error ([#579](https://github.com/zhensherlock/watermark-js-plus/issues/579)) ([96f3cf4](https://github.com/zhensherlock/watermark-js-plus/commit/96f3cf40da1cba5d56fff011b4b56ce82eb9411f))



## [1.4.21](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.20...v1.4.21) (2024-05-02)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.24.5 ([58b5944](https://github.com/zhensherlock/watermark-js-plus/commit/58b5944d9c6266abf44628b6ab4c1401e1af561e))
* **deps:** update dependency @types/markdown-it to v14.1.1 ([aae7918](https://github.com/zhensherlock/watermark-js-plus/commit/aae7918a0a3cd98bc7f433720ebea822a913d51b))
* **deps:** update dependency @typescript-eslint/parser to v7.8.0 ([7035a48](https://github.com/zhensherlock/watermark-js-plus/commit/7035a48bc8ea47a75b574dade587e2a5744906aa))
* **deps:** update dependency rollup to v4.17.2 ([8165f5a](https://github.com/zhensherlock/watermark-js-plus/commit/8165f5aa01b5b046fab86601c0ab405c11144b5e))
* **deps:** update dependency terser to v5.31.0 ([b5b143f](https://github.com/zhensherlock/watermark-js-plus/commit/b5b143fcffcf78f9fff9cd47ddc62228d356c3b2))
* **deps:** update dependency vue to v3.4.26 ([1302bd6](https://github.com/zhensherlock/watermark-js-plus/commit/1302bd6b02ca91c812580114f6941b15cb44f02b))
* update babel monorepo to v7.24.5 ([#573](https://github.com/zhensherlock/watermark-js-plus/issues/573)) ([f632070](https://github.com/zhensherlock/watermark-js-plus/commit/f632070a7ac894d4ba9225e86be959d92663f5f9))
* update dependency @types/markdown-it to v14.1.1 ([#576](https://github.com/zhensherlock/watermark-js-plus/issues/576)) ([55f45df](https://github.com/zhensherlock/watermark-js-plus/commit/55f45df0a493c01cb39ef269826139c7eb456374))
* update dependency @typescript-eslint/parser to v7.8.0 ([#577](https://github.com/zhensherlock/watermark-js-plus/issues/577)) ([72988af](https://github.com/zhensherlock/watermark-js-plus/commit/72988af866d6fb55bf62cc02b7646f26cd1329de))
* update dependency rollup to v4.17.2 ([#574](https://github.com/zhensherlock/watermark-js-plus/issues/574)) ([76ede24](https://github.com/zhensherlock/watermark-js-plus/commit/76ede24c4566350e19ee8758592658119d98971a))
* update dependency terser to v5.31.0 ([#578](https://github.com/zhensherlock/watermark-js-plus/issues/578)) ([a432642](https://github.com/zhensherlock/watermark-js-plus/commit/a43264274111a377c36e4d711ba387d82f90ca26))
* update dependency vue to v3.4.26 ([#575](https://github.com/zhensherlock/watermark-js-plus/issues/575)) ([0ba2bcc](https://github.com/zhensherlock/watermark-js-plus/commit/0ba2bcc310adfa5cc45ba663e3d5dbbfeb156c04))



## [1.4.20](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.19...v1.4.20) (2024-04-28)


### 🎫 Chores | 其他更新

* **deps:** update dependency cssnano to v7 ([fcc6e71](https://github.com/zhensherlock/watermark-js-plus/commit/fcc6e71627907857a77567c8d8f9f772fb2d0816))
* **deps:** update dependency cssnano to v7.0.1 ([2b8a471](https://github.com/zhensherlock/watermark-js-plus/commit/2b8a471f4d33eb3594e88e0121aa19ac8e3c10ae))
* **deps:** update dependency element-plus to v2.7.2 ([63980bb](https://github.com/zhensherlock/watermark-js-plus/commit/63980bb9a5b4c110e4fb04b9176b1c4a2b1d0039))
* **deps:** update dependency rollup to v4.17.0 ([d13b831](https://github.com/zhensherlock/watermark-js-plus/commit/d13b831efd61b247d173c6a5164878ca82cf5be2))
* **deps:** update dependency vitepress to v1.1.4 ([f7b233a](https://github.com/zhensherlock/watermark-js-plus/commit/f7b233aa03cb66a97a3c64e6515488a831c3480b))
* **deps:** update dependency vue to v3.4.25 ([65748b2](https://github.com/zhensherlock/watermark-js-plus/commit/65748b2507704ecfbac9c83a483d13a3fb9cb710))
* update dependency element-plus to v2.7.2 ([#562](https://github.com/zhensherlock/watermark-js-plus/issues/562)) ([5606901](https://github.com/zhensherlock/watermark-js-plus/commit/56069012bdc2ae78936d5c26a6876330334d1927))
* update dependency rollup to v4.17.0 ([#565](https://github.com/zhensherlock/watermark-js-plus/issues/565)) ([99e425b](https://github.com/zhensherlock/watermark-js-plus/commit/99e425b7fd94fce5095955d71ac1f33246b0349a))
* update dependency vitepress to v1.1.4 ([#563](https://github.com/zhensherlock/watermark-js-plus/issues/563)) ([dfdfc90](https://github.com/zhensherlock/watermark-js-plus/commit/dfdfc906a6874f34707391018dc0fc9f2af75560))
* update dependency vue to v3.4.25 ([#564](https://github.com/zhensherlock/watermark-js-plus/issues/564)) ([d12f002](https://github.com/zhensherlock/watermark-js-plus/commit/d12f0027f53619d313648f95250b6b85446b620b))



## [1.4.19](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.18...v1.4.19) (2024-04-24)


### 🎫 Chores | 其他更新

* **deps:** update dependency @commitlint/cli to v19.3.0 ([9645771](https://github.com/zhensherlock/watermark-js-plus/commit/96457710590f64770b68a52ceda1449e68af8275))
* **deps:** update dependency @typescript-eslint/parser to v7.7.1 ([f8f7e4d](https://github.com/zhensherlock/watermark-js-plus/commit/f8f7e4d05ffe8597a1e9406f1b91b01a8a6bd9d2))
* **deps:** update dependency element-plus to v2.7.1 ([0fb64d2](https://github.com/zhensherlock/watermark-js-plus/commit/0fb64d29d46a27d0a0dc745ff07725ef0079f3ae))
* **deps:** update dependency rollup to v4.16.4 ([2f6006c](https://github.com/zhensherlock/watermark-js-plus/commit/2f6006cd351cfae14cc20c342b42e5443eb65aed))
* **deps:** update dependency terser to v5.30.4 ([c5b5566](https://github.com/zhensherlock/watermark-js-plus/commit/c5b5566677d8ab5c5213c700a0d3bdbeefc00115))
* **deps:** update dependency vue to v3.4.24 ([057a356](https://github.com/zhensherlock/watermark-js-plus/commit/057a35649abf41fa21691e8d7f9b1ef871be6989))
* update dependency @commitlint/cli to v19.3.0 ([#555](https://github.com/zhensherlock/watermark-js-plus/issues/555)) ([1313ede](https://github.com/zhensherlock/watermark-js-plus/commit/1313ede55cbcda69b9374c4a4254ec080dd83e12))
* update dependency @typescript-eslint/parser to v7.7.1 ([#551](https://github.com/zhensherlock/watermark-js-plus/issues/551)) ([c8fbe7d](https://github.com/zhensherlock/watermark-js-plus/commit/c8fbe7d30ae7b9d8541d88231297ca5ca360980e))
* update dependency element-plus to v2.7.1 ([#552](https://github.com/zhensherlock/watermark-js-plus/issues/552)) ([f791432](https://github.com/zhensherlock/watermark-js-plus/commit/f79143260f520192c150808186c5a54be6c339fd))
* update dependency rollup to v4.16.4 ([#556](https://github.com/zhensherlock/watermark-js-plus/issues/556)) ([e486c51](https://github.com/zhensherlock/watermark-js-plus/commit/e486c51c68896750066ef9432ed0ce21e49195f2))
* update dependency terser to v5.30.4 ([#553](https://github.com/zhensherlock/watermark-js-plus/issues/553)) ([85777f0](https://github.com/zhensherlock/watermark-js-plus/commit/85777f037437b93a5828c850b0796004c6d7c1e4))
* update dependency vue to v3.4.24 ([#554](https://github.com/zhensherlock/watermark-js-plus/issues/554)) ([658e73c](https://github.com/zhensherlock/watermark-js-plus/commit/658e73c66dba85061b4cce320aad2fd1fc84f0e3))



## [1.4.18](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.17...v1.4.18) (2024-04-19)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v7.7.0 ([35950d1](https://github.com/zhensherlock/watermark-js-plus/commit/35950d14e87f709c0c0eced9691f385933c50f23))
* **deps:** update dependency core-js to v3.37.0 ([073e77e](https://github.com/zhensherlock/watermark-js-plus/commit/073e77ede5ccb193be3e0ec8615c15e283c719c6))
* **deps:** update dependency rollup to v4.14.3 ([e1686ca](https://github.com/zhensherlock/watermark-js-plus/commit/e1686ca53eaa19928165196a63e89f15845c45a6))
* **deps:** update dependency rollup-plugin-sass to v1.12.22 ([cebb8e8](https://github.com/zhensherlock/watermark-js-plus/commit/cebb8e8b77d9459a680d83b5c4b401f4d73e617b))
* **deps:** update dependency vitepress to v1.1.3 ([483e745](https://github.com/zhensherlock/watermark-js-plus/commit/483e74565a8b3316e76f0703d3605aa564eae3d1))
* update dependency @typescript-eslint/parser to v7.7.0 ([#544](https://github.com/zhensherlock/watermark-js-plus/issues/544)) ([71c7015](https://github.com/zhensherlock/watermark-js-plus/commit/71c70155fee08d8d46edd71262cbb5ab8f6388a1))
* update dependency core-js to v3.37.0 ([#545](https://github.com/zhensherlock/watermark-js-plus/issues/545)) ([9fca414](https://github.com/zhensherlock/watermark-js-plus/commit/9fca414bfcb16c4f54ac923cd8bc75a09747be95))
* update dependency rollup to v4.14.3 ([#540](https://github.com/zhensherlock/watermark-js-plus/issues/540)) ([094bd15](https://github.com/zhensherlock/watermark-js-plus/commit/094bd150446c7a773cf0b1fa46124c25f68cfc8a))
* update dependency rollup-plugin-sass to v1.12.22 ([#541](https://github.com/zhensherlock/watermark-js-plus/issues/541)) ([5b63296](https://github.com/zhensherlock/watermark-js-plus/commit/5b63296bcb26d7336c9bd60aa70615a660e4af92))
* update dependency vitepress to v1.1.3 ([#542](https://github.com/zhensherlock/watermark-js-plus/issues/542)) ([1b73e01](https://github.com/zhensherlock/watermark-js-plus/commit/1b73e018e9a7f06449d656fad9370806a49b391e))
* update dependency vue to v3.4.23 ([#543](https://github.com/zhensherlock/watermark-js-plus/issues/543)) ([a066832](https://github.com/zhensherlock/watermark-js-plus/commit/a06683228f6f5aaaa2c37654a2caf69c6789efda))



## [1.4.17](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.16...v1.4.17) (2024-04-15)


### 🎫 Chores | 其他更新

* **deps:** update commitlint monorepo to v19.2.2 ([be826ab](https://github.com/zhensherlock/watermark-js-plus/commit/be826ab36767f1d69b9af09b2cd7f3bc278d53ad))
* **deps:** update dependency @types/markdown-it to v14.0.1 ([a3add01](https://github.com/zhensherlock/watermark-js-plus/commit/a3add018421e12dddd9de03f7d23abdc5af0989a))
* **deps:** update dependency element-plus to v2.7.0 ([76d822e](https://github.com/zhensherlock/watermark-js-plus/commit/76d822e41c0b607236fe7c943a28fbd6059f5e04))
* update commitlint monorepo to v19.2.2 ([#533](https://github.com/zhensherlock/watermark-js-plus/issues/533)) ([6dbaaeb](https://github.com/zhensherlock/watermark-js-plus/commit/6dbaaeb5e7363d9f940eaccd76031a8a63787c50))
* update dependency @types/markdown-it to v14.0.1 ([#534](https://github.com/zhensherlock/watermark-js-plus/issues/534)) ([3793071](https://github.com/zhensherlock/watermark-js-plus/commit/3793071eec17bd0e89fe51a31e84cfef066a103e))
* update dependency element-plus to v2.7.0 ([#530](https://github.com/zhensherlock/watermark-js-plus/issues/530)) ([2d01e47](https://github.com/zhensherlock/watermark-js-plus/commit/2d01e4729bc2f8ab552cd3d31ce26bb10d0f080c))
* update dependency rollup to v4.14.2 ([#529](https://github.com/zhensherlock/watermark-js-plus/issues/529)) ([93d67ec](https://github.com/zhensherlock/watermark-js-plus/commit/93d67ecf59d37e90eac7a4d1ce57a2af77135ef4))


### 🐛 Bug Fixes | Bug 修复

* rich text watermark added to image not working ([#518](https://github.com/zhensherlock/watermark-js-plus/issues/518)) ([5cbdb30](https://github.com/zhensherlock/watermark-js-plus/commit/5cbdb30cb354209bfda6d4976cd313f07bd14d84))



## [1.4.16](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.15...v1.4.16) (2024-04-11)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v7.6.0 ([28efea9](https://github.com/zhensherlock/watermark-js-plus/commit/28efea983058a8fe0209498b34e828ae27ce7033))
* **deps:** update dependency rollup to v4.14.1 ([ec8f4e2](https://github.com/zhensherlock/watermark-js-plus/commit/ec8f4e2a9fa3bf15e6573c7492c379fc34d15d51))
* **deps:** update dependency typescript to v5.4.5 ([aa81869](https://github.com/zhensherlock/watermark-js-plus/commit/aa818691f393efe0ca71b6016943fcda0f53e43f))
* **deps:** update dependency vitepress to v1.1.0 ([9a893b1](https://github.com/zhensherlock/watermark-js-plus/commit/9a893b1dcce4ed73a8e38e1cf1c4612c2bd794f8))
* **deps:** update peaceiris/actions-gh-pages action to v4 ([e3bc0a4](https://github.com/zhensherlock/watermark-js-plus/commit/e3bc0a4b5b3d30bb7282da08b17061d431514b91))
* update dependency @typescript-eslint/parser to v7.6.0 ([#525](https://github.com/zhensherlock/watermark-js-plus/issues/525)) ([9ec9312](https://github.com/zhensherlock/watermark-js-plus/commit/9ec9312ec9f97b8862a0cb7d04eecf58fb610690))
* update dependency rollup to v4.14.1 ([#523](https://github.com/zhensherlock/watermark-js-plus/issues/523)) ([f036f47](https://github.com/zhensherlock/watermark-js-plus/commit/f036f47f1fbd32fee9dcd5e6240f4219a0833024))
* update dependency typescript to v5.4.5 ([#524](https://github.com/zhensherlock/watermark-js-plus/issues/524)) ([5b7dfea](https://github.com/zhensherlock/watermark-js-plus/commit/5b7dfead6178d1a6f9076e01be47bcc26a9b961d))
* update dependency vitepress to v1.1.0 ([#526](https://github.com/zhensherlock/watermark-js-plus/issues/526)) ([3b9f3bb](https://github.com/zhensherlock/watermark-js-plus/commit/3b9f3bbc243f3e30eb972746ef49d07efd462eef))



## [1.4.15](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.14...v1.4.15) (2024-04-07)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.24.4 ([f01e570](https://github.com/zhensherlock/watermark-js-plus/commit/f01e570d371ad233c86c1b849920b4b84fbc5fdb))
* **deps:** update dependency @types/markdown-it to v14 ([2426ed6](https://github.com/zhensherlock/watermark-js-plus/commit/2426ed63c799c7228d587babff7cb291555afeef))
* **deps:** update dependency rollup to v4.14.0 ([c3d31cb](https://github.com/zhensherlock/watermark-js-plus/commit/c3d31cb7d176e54706e4d1fabd80f5b3a338e6e2))
* **deps:** update dependency terser to v5.30.3 ([b3d4e1c](https://github.com/zhensherlock/watermark-js-plus/commit/b3d4e1c1bdf97946c841ea659d3a1d76194709c1))
* **deps:** update dependency typescript to v5.4.4 ([2a93661](https://github.com/zhensherlock/watermark-js-plus/commit/2a93661d9e3820be5007f0af1f6385adf06e8e7d))
* update babel monorepo to v7.24.4 ([#511](https://github.com/zhensherlock/watermark-js-plus/issues/511)) ([4ba975a](https://github.com/zhensherlock/watermark-js-plus/commit/4ba975ae85e93a59f5023e1e694f057bbcf9102b))
* update dependency rollup to v4.14.0 ([#514](https://github.com/zhensherlock/watermark-js-plus/issues/514)) ([bcddada](https://github.com/zhensherlock/watermark-js-plus/commit/bcddadabb5ec4106c86f323886da9f7007751664))
* update dependency terser to v5.30.3 ([#512](https://github.com/zhensherlock/watermark-js-plus/issues/512)) ([8888774](https://github.com/zhensherlock/watermark-js-plus/commit/88887745de2eb4cdb94dd7073c149261b85bf28b))
* update dependency typescript to v5.4.4 ([#513](https://github.com/zhensherlock/watermark-js-plus/issues/513)) ([f99b700](https://github.com/zhensherlock/watermark-js-plus/commit/f99b700789375401ea406bd68e8ddeafc3af67fe))



## [1.4.14](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.13...v1.4.14) (2024-04-03)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v7.5.0 ([92c2e8b](https://github.com/zhensherlock/watermark-js-plus/commit/92c2e8ba51c2787a798edf0cca137195e36c37a3))
* **deps:** update dependency terser to v5.30.2 ([3b66194](https://github.com/zhensherlock/watermark-js-plus/commit/3b66194c9804520e156c1d53f2eee5df8ccc7200))
* **deps:** update dependency vitepress to v1.0.2 ([68446f7](https://github.com/zhensherlock/watermark-js-plus/commit/68446f77f011a82d11238740aef7c5af5e4f80e7))
* update dependency @typescript-eslint/parser to v7.5.0 ([#505](https://github.com/zhensherlock/watermark-js-plus/issues/505)) ([1ac6d87](https://github.com/zhensherlock/watermark-js-plus/commit/1ac6d872fc2e28aaf9f9f6cda90121e117fe7351))
* update dependency terser to v5.30.2 ([#503](https://github.com/zhensherlock/watermark-js-plus/issues/503)) ([c29a789](https://github.com/zhensherlock/watermark-js-plus/commit/c29a789dda91d603bc5f9e373373ffc2ed78c890))
* update dependency vitepress to v1.0.2 ([#504](https://github.com/zhensherlock/watermark-js-plus/issues/504)) ([4ea169e](https://github.com/zhensherlock/watermark-js-plus/commit/4ea169e74159a90e59e13cd13b16372bac465f0a))



## [1.4.13](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.12...v1.4.13) (2024-03-29)


### 🎫 Chores | 其他更新

* **deps:** update dependency element-plus to v2.6.3 ([0a8b038](https://github.com/zhensherlock/watermark-js-plus/commit/0a8b0382170be9b1b8ba39f604598fe0b520ec75))
* **deps:** update dependency rollup to v4.13.2 ([d6e947b](https://github.com/zhensherlock/watermark-js-plus/commit/d6e947b0cd46bc8e2d0f3501b4ae19fa4b7431ec))
* **deps:** update dependency terser to v5.30.0 ([73728a1](https://github.com/zhensherlock/watermark-js-plus/commit/73728a156cce3dc0d6fa388bb4858f3913cbe0ce))
* update dependency element-plus to v2.6.3 ([#497](https://github.com/zhensherlock/watermark-js-plus/issues/497)) ([c6d1c1f](https://github.com/zhensherlock/watermark-js-plus/commit/c6d1c1f6d443dd2c4a0771c7a01cd0a60005ae8c))
* update dependency rollup to v4.13.2 ([#498](https://github.com/zhensherlock/watermark-js-plus/issues/498)) ([11a7756](https://github.com/zhensherlock/watermark-js-plus/commit/11a7756cb6208be6a1d936e96d08e0d77d2d9484))
* update dependency terser to v5.30.0 ([#500](https://github.com/zhensherlock/watermark-js-plus/issues/500)) ([3bfaf99](https://github.com/zhensherlock/watermark-js-plus/commit/3bfaf99a30dd06b0236c29856b93587d80c1cb37))



## [1.4.12](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.11...v1.4.12) (2024-03-26)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v7.4.0 ([2a25cdd](https://github.com/zhensherlock/watermark-js-plus/commit/2a25cddc145be258007eecd7861f555fec6fe8cf))
* **deps:** update dependency cssnano to v6.1.2 ([649457f](https://github.com/zhensherlock/watermark-js-plus/commit/649457fad42bb0fb90163ac55927a40622592191))
* **deps:** update dependency element-plus to v2.6.2 ([eb1d0c0](https://github.com/zhensherlock/watermark-js-plus/commit/eb1d0c09407d976465fde0d2471001687afd8ec7))
* **deps:** update dependency vitepress to v1.0.1 ([c2c682a](https://github.com/zhensherlock/watermark-js-plus/commit/c2c682a8b2e91d7fe6eea14e098349750eb93fde))
* update dependency @typescript-eslint/parser to v7.4.0 ([#492](https://github.com/zhensherlock/watermark-js-plus/issues/492)) ([ac8ceca](https://github.com/zhensherlock/watermark-js-plus/commit/ac8ceca9a8309ca8bf3657770ce5a9d21c0bfe95))
* update dependency cssnano to v6.1.2 ([#490](https://github.com/zhensherlock/watermark-js-plus/issues/490)) ([f04ff41](https://github.com/zhensherlock/watermark-js-plus/commit/f04ff413d871cf2b2e72fad08f59d895693131d6))
* update dependency element-plus to v2.6.2 ([#491](https://github.com/zhensherlock/watermark-js-plus/issues/491)) ([940457a](https://github.com/zhensherlock/watermark-js-plus/commit/940457a85ac40a215b6a3eb4775885f82631e0c6))
* update dependency vitepress to v1.0.1 ([#493](https://github.com/zhensherlock/watermark-js-plus/issues/493)) ([e797788](https://github.com/zhensherlock/watermark-js-plus/commit/e7977883bfbbbcc11c0977458283d26de61f9eb0))



## [1.4.11](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.10...v1.4.11) (2024-03-22)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo ([97b18d2](https://github.com/zhensherlock/watermark-js-plus/commit/97b18d277be6932c34dfdcae1b92b45cd46496a6))
* **deps:** update dependency @commitlint/cli to v19.2.1 ([671590c](https://github.com/zhensherlock/watermark-js-plus/commit/671590cd8e4f054c18bdffe657ce152397d1ba45))
* **deps:** update dependency @typescript-eslint/parser to v7.3.1 ([20ec64c](https://github.com/zhensherlock/watermark-js-plus/commit/20ec64ce7a2ff5e05d4f9126aa7e79e65f46560a))
* **deps:** update dependency autoprefixer to v10.4.19 ([c27a88f](https://github.com/zhensherlock/watermark-js-plus/commit/c27a88f56317667e4fef1a1d55a3f463a3723464))
* **deps:** update dependency core-js to v3.36.1 ([0d4a6d9](https://github.com/zhensherlock/watermark-js-plus/commit/0d4a6d9d25880b5edf6d6402d34bb4129fe45dc1))
* **deps:** update dependency cssnano to v6.1.1 ([3aa7e5e](https://github.com/zhensherlock/watermark-js-plus/commit/3aa7e5e83bf6800752223ad54c09090801a65f1c))
* **deps:** update dependency markdown-it to v14.1.0 ([0758bb9](https://github.com/zhensherlock/watermark-js-plus/commit/0758bb9729bbd5e094a0acceb9ad9ea98279ab92))
* **deps:** update dependency typescript to v5.4.3 ([b1ac729](https://github.com/zhensherlock/watermark-js-plus/commit/b1ac729a9ecc865da7313559134f05babde5c970))
* **deps:** update dependency vitepress to v1.0.0 ([3f04f17](https://github.com/zhensherlock/watermark-js-plus/commit/3f04f177aa25046a770559cfa08a4f35e0dd0dd5))
* update babel monorepo ([#477](https://github.com/zhensherlock/watermark-js-plus/issues/477)) ([fe19f69](https://github.com/zhensherlock/watermark-js-plus/commit/fe19f69cf29598eb1932f69be58d5fd14b83740a))
* update dependency @commitlint/cli to v19.2.1 ([#478](https://github.com/zhensherlock/watermark-js-plus/issues/478)) ([844dc70](https://github.com/zhensherlock/watermark-js-plus/commit/844dc70a3af647ed698230a18a851f63467fb3e8))
* update dependency @typescript-eslint/parser to v7.3.1 ([#484](https://github.com/zhensherlock/watermark-js-plus/issues/484)) ([131ff4d](https://github.com/zhensherlock/watermark-js-plus/commit/131ff4d325fa26d25491a87c480abda90d2d37cf))
* update dependency autoprefixer to v10.4.19 ([#479](https://github.com/zhensherlock/watermark-js-plus/issues/479)) ([b29f448](https://github.com/zhensherlock/watermark-js-plus/commit/b29f448eb1c9654cdabefeff2218fc14451d7a3f))
* update dependency core-js to v3.36.1 ([#480](https://github.com/zhensherlock/watermark-js-plus/issues/480)) ([f5f031f](https://github.com/zhensherlock/watermark-js-plus/commit/f5f031f8854293d90dc40a2f2f5dc85e72843a1d))
* update dependency cssnano to v6.1.1 ([#481](https://github.com/zhensherlock/watermark-js-plus/issues/481)) ([8227837](https://github.com/zhensherlock/watermark-js-plus/commit/822783700af5906dc86380dfdbafbaae816d7057))
* update dependency markdown-it to v14.1.0 ([#485](https://github.com/zhensherlock/watermark-js-plus/issues/485)) ([db99e7f](https://github.com/zhensherlock/watermark-js-plus/commit/db99e7f24bc9e5238133737df524c17c994c672b))
* update dependency typescript to v5.4.3 ([#482](https://github.com/zhensherlock/watermark-js-plus/issues/482)) ([00f68f5](https://github.com/zhensherlock/watermark-js-plus/commit/00f68f542d6c7ef6878a5c9c2191096e366f00e8))
* update dependency vitepress to v1.0.0 ([#483](https://github.com/zhensherlock/watermark-js-plus/issues/483)) ([8006ab1](https://github.com/zhensherlock/watermark-js-plus/commit/8006ab1bdd8d889fcfdfd83695daf96a4d34a521))



## [1.4.10](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.9...v1.4.10) (2024-03-18)


### 🎫 Chores | 其他更新

* **deps:** update dependency @commitlint/cli to v19.2.0 ([75e7042](https://github.com/zhensherlock/watermark-js-plus/commit/75e7042142b6cff128aaa113d36f3f606d1c35b7))
* **deps:** update dependency terser to v5.29.2 ([4438e59](https://github.com/zhensherlock/watermark-js-plus/commit/4438e5964dd64c93cc37e5d7a78e63a87f8cc0a1))
* update dependency @commitlint/cli to v19.2.0 ([#467](https://github.com/zhensherlock/watermark-js-plus/issues/467)) ([b24f910](https://github.com/zhensherlock/watermark-js-plus/commit/b24f910de8ae69104a38a6a8b7797c6ad77e78d5))
* update dependency terser to v5.29.2 ([#466](https://github.com/zhensherlock/watermark-js-plus/issues/466)) ([fdae290](https://github.com/zhensherlock/watermark-js-plus/commit/fdae2902d57aea7529daf0837a48915342300b32))



## [1.4.9](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.8...v1.4.9) (2024-03-14)


### 🎫 Chores | 其他更新

* **deps:** update commitlint monorepo to v19.1.0 ([a98b793](https://github.com/zhensherlock/watermark-js-plus/commit/a98b793d4ff7a689722017ffca865ce8f365fa70))
* **deps:** update dependency @typescript-eslint/parser to v7.2.0 ([3159af7](https://github.com/zhensherlock/watermark-js-plus/commit/3159af76a7fe3159b10eca463215d7cb6901fcf2))
* **deps:** update dependency rollup to v4.13.0 ([04ebc54](https://github.com/zhensherlock/watermark-js-plus/commit/04ebc541ce7004c9f2fa5506cceb81fdb209d4d2))
* update commitlint monorepo to v19.1.0 ([#461](https://github.com/zhensherlock/watermark-js-plus/issues/461)) ([438974b](https://github.com/zhensherlock/watermark-js-plus/commit/438974b06dfc479c552f03353146d74cfc72b2b8))
* update dependency @typescript-eslint/parser to v7.2.0 ([#462](https://github.com/zhensherlock/watermark-js-plus/issues/462)) ([82f2126](https://github.com/zhensherlock/watermark-js-plus/commit/82f21262f951e816a16daeca4c7fed85a54c8ba3))
* update dependency rollup to v4.13.0 ([#463](https://github.com/zhensherlock/watermark-js-plus/issues/463)) ([f2102db](https://github.com/zhensherlock/watermark-js-plus/commit/f2102db6adbc9547c4bbfa2bead5f0e5a03c0c6f))



## [1.4.8](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.7...v1.4.8) (2024-03-09)


### 🎫 Chores | 其他更新

* **deps:** update dependency cssnano to v6.1.0 ([85115e4](https://github.com/zhensherlock/watermark-js-plus/commit/85115e43f2d08908584afec8c5734a45822aa129))
* **deps:** update dependency element-plus to v2.6.1 ([e76508c](https://github.com/zhensherlock/watermark-js-plus/commit/e76508c3e2d08b343281cca8602dcd03a843ea30))
* **deps:** update dependency terser to v5.29.1 ([cb84504](https://github.com/zhensherlock/watermark-js-plus/commit/cb84504de8ef4942f668ff06c7babb6591fc50a6))
* **deps:** update dependency typescript to v5.4.2 ([4db348d](https://github.com/zhensherlock/watermark-js-plus/commit/4db348dde91d1251b5f53ad217d09c251c9c6bda))
* **deps:** update dependency vitepress to v1.0.0-rc.45 ([aae0637](https://github.com/zhensherlock/watermark-js-plus/commit/aae0637c6b67fed5c4c62ba2a75e8cb90019c45d))
* update dependency cssnano to v6.1.0 ([#454](https://github.com/zhensherlock/watermark-js-plus/issues/454)) ([f799258](https://github.com/zhensherlock/watermark-js-plus/commit/f79925829314a8a06fea7eb898e79e7fd82fe208))
* update dependency element-plus to v2.6.1 ([#456](https://github.com/zhensherlock/watermark-js-plus/issues/456)) ([141e410](https://github.com/zhensherlock/watermark-js-plus/commit/141e410e73950877453a142573c077df4816d23d))
* update dependency terser to v5.29.1 ([#455](https://github.com/zhensherlock/watermark-js-plus/issues/455)) ([7fbe671](https://github.com/zhensherlock/watermark-js-plus/commit/7fbe671c001cd2183b9a4ff63d80772869d6d173))
* update dependency typescript to v5.4.2 ([#453](https://github.com/zhensherlock/watermark-js-plus/issues/453)) ([5cec737](https://github.com/zhensherlock/watermark-js-plus/commit/5cec737dbef3486090ddcbcdbcebf61661e77674))
* update dependency vitepress to v1.0.0-rc.45 ([#457](https://github.com/zhensherlock/watermark-js-plus/issues/457)) ([21877ed](https://github.com/zhensherlock/watermark-js-plus/commit/21877ed743a78fe32cbefff325f5c0a5624a2cbb))



## [1.4.7](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.6...v1.4.7) (2024-03-06)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v7.1.1 ([b9f4f61](https://github.com/zhensherlock/watermark-js-plus/commit/b9f4f611094dad91fbf357df2362073abefcb7c1))
* **deps:** update dependency rollup to v4.12.1 ([62358d1](https://github.com/zhensherlock/watermark-js-plus/commit/62358d1c0367254aac254b01bf0686192ca57ad7))
* **deps:** update dependency terser to v5.29.0 ([d406601](https://github.com/zhensherlock/watermark-js-plus/commit/d406601499590a63b58a226cf9236903d65421e4))
* update dependency @typescript-eslint/parser to v7.1.1 ([#445](https://github.com/zhensherlock/watermark-js-plus/issues/445)) ([16e6d2f](https://github.com/zhensherlock/watermark-js-plus/commit/16e6d2f9f848bacec926be826bc3b4b25c3068a7))
* update dependency rollup to v4.12.1 ([#446](https://github.com/zhensherlock/watermark-js-plus/issues/446)) ([0a6a7d6](https://github.com/zhensherlock/watermark-js-plus/commit/0a6a7d611328eaef122bb42e8d894b79d4651587))
* update dependency terser to v5.29.0 ([#447](https://github.com/zhensherlock/watermark-js-plus/issues/447)) ([b365c21](https://github.com/zhensherlock/watermark-js-plus/commit/b365c2128bf0c66275556dbae679736d6732f733))



## [1.4.6](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.5...v1.4.6) (2024-03-02)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.24.0 ([887fa3c](https://github.com/zhensherlock/watermark-js-plus/commit/887fa3c6a335144db0beff7e489fffcd83d3fa50))
* **deps:** update commitlint monorepo to v19 ([13492b0](https://github.com/zhensherlock/watermark-js-plus/commit/13492b092de5339a4ce7f29eab47e54292ee134e))
* **deps:** update commitlint monorepo to v19.0.3 ([3188bd6](https://github.com/zhensherlock/watermark-js-plus/commit/3188bd695f509072fe05b5aa6976f3f239de7e5f))
* **deps:** update dependency autoprefixer to v10.4.18 ([c48ece6](https://github.com/zhensherlock/watermark-js-plus/commit/c48ece68315756564d1220312c7a196e6093e4bc))
* **deps:** update dependency element-plus to v2.6.0 ([46cc041](https://github.com/zhensherlock/watermark-js-plus/commit/46cc041956d14e8d883650bee9b582c81820d937))
* **deps:** update dependency vue to v3.4.21 ([2db8ded](https://github.com/zhensherlock/watermark-js-plus/commit/2db8ded23e1f905b90528015084809f8405c1150))
* update babel monorepo to v7.24.0 ([#438](https://github.com/zhensherlock/watermark-js-plus/issues/438)) ([6600a82](https://github.com/zhensherlock/watermark-js-plus/commit/6600a82c993616c48b679f2b9bf579c5f80aa9ca))
* update commitlint monorepo to v19.0.3 ([#441](https://github.com/zhensherlock/watermark-js-plus/issues/441)) ([caa5a22](https://github.com/zhensherlock/watermark-js-plus/commit/caa5a22e73bc12c81bbb62db3715016782273b20))
* update dependency autoprefixer to v10.4.18 ([#440](https://github.com/zhensherlock/watermark-js-plus/issues/440)) ([e647856](https://github.com/zhensherlock/watermark-js-plus/commit/e6478565f8d05d42ff33e2b2c3ece4ff6e5cb5b0))
* update dependency element-plus to v2.6.0 ([#437](https://github.com/zhensherlock/watermark-js-plus/issues/437)) ([1c495f4](https://github.com/zhensherlock/watermark-js-plus/commit/1c495f4d2a869c86b4798ceeac51d2a3c157dd44))
* update dependency vue to v3.4.21 ([#439](https://github.com/zhensherlock/watermark-js-plus/issues/439)) ([598cd08](https://github.com/zhensherlock/watermark-js-plus/commit/598cd08443eb3aaf37c68e728897d40a43405af0))



## [1.4.5](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.4...v1.4.5) (2024-02-27)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v7.1.0 ([2ec0549](https://github.com/zhensherlock/watermark-js-plus/commit/2ec054938453e8b97c7d3f52b78dc97631b319d3))
* **deps:** update dependency cssnano to v6.0.5 ([9021a43](https://github.com/zhensherlock/watermark-js-plus/commit/9021a43d601ee94abe384632ddfbab84ade365c3))
* **deps:** update dependency eslint to v8.57.0 ([a9c42d4](https://github.com/zhensherlock/watermark-js-plus/commit/a9c42d4ca14c27ed6b1be54bb5b3a98bea2eef0b))
* **deps:** update dependency terser to v5.28.1 ([f34cc4c](https://github.com/zhensherlock/watermark-js-plus/commit/f34cc4c47ce5a611e18f4825a78120d6dfcf84b6))
* **deps:** update dependency vue to v3.4.20 ([ad730c7](https://github.com/zhensherlock/watermark-js-plus/commit/ad730c7dc2c99b492288da3f115022bf23539b40))
* update dependency @typescript-eslint/parser to v7.1.0 ([#428](https://github.com/zhensherlock/watermark-js-plus/issues/428)) ([f8ba941](https://github.com/zhensherlock/watermark-js-plus/commit/f8ba9416f02d20ea26159cf2eebbe44c0976b717))
* update dependency cssnano to v6.0.5 ([#430](https://github.com/zhensherlock/watermark-js-plus/issues/430)) ([03b8491](https://github.com/zhensherlock/watermark-js-plus/commit/03b8491b68e1de385876d3274bb7ab50781a8cc7))
* update dependency eslint to v8.57.0 ([#427](https://github.com/zhensherlock/watermark-js-plus/issues/427)) ([f46362c](https://github.com/zhensherlock/watermark-js-plus/commit/f46362cdfa38eee4f055fc8c7c36f893b8f64bd6))
* update dependency terser to v5.28.1 ([#426](https://github.com/zhensherlock/watermark-js-plus/issues/426)) ([173a540](https://github.com/zhensherlock/watermark-js-plus/commit/173a540254625248c7eec0816d3b4ba90c90d691))
* update dependency vue to v3.4.20 ([#429](https://github.com/zhensherlock/watermark-js-plus/issues/429)) ([3c6a4db](https://github.com/zhensherlock/watermark-js-plus/commit/3c6a4db27b9a1380f9f7acddd1b26fc7a8c74427))



## [1.4.4](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.3...v1.4.4) (2024-02-23)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v7.0.2 ([4a6a2e4](https://github.com/zhensherlock/watermark-js-plus/commit/4a6a2e4434ee687559d8ec70ca2f248ebbd92719))
* **deps:** update dependency cssnano to v6.0.4 ([403a52b](https://github.com/zhensherlock/watermark-js-plus/commit/403a52b940341dae55ab3d5fc9bafd69cd805272))
* **deps:** update dependency terser to v5.27.2 ([7ae1eb8](https://github.com/zhensherlock/watermark-js-plus/commit/7ae1eb83772f2a6d9e61f8924d2da27bc656e634))
* **deps:** update dependency vitepress to v1.0.0-rc.44 ([2236f27](https://github.com/zhensherlock/watermark-js-plus/commit/2236f27a0b5be06da22d4e02e197c1863934d880))
* update dependency @typescript-eslint/parser to v7.0.2 ([#418](https://github.com/zhensherlock/watermark-js-plus/issues/418)) ([6681cf0](https://github.com/zhensherlock/watermark-js-plus/commit/6681cf08059f6f24261b69c1c38d216006fd01fa))
* update dependency cssnano to v6.0.4 ([#420](https://github.com/zhensherlock/watermark-js-plus/issues/420)) ([4621ca6](https://github.com/zhensherlock/watermark-js-plus/commit/4621ca6a5d98c2201cfc33ef7fc58ddce563b0bc))
* update dependency terser to v5.27.2 ([#417](https://github.com/zhensherlock/watermark-js-plus/issues/417)) ([47f0e38](https://github.com/zhensherlock/watermark-js-plus/commit/47f0e382f7f09c98e2564b480d70625cdc901b35))
* update dependency vitepress to v1.0.0-rc.44 ([#416](https://github.com/zhensherlock/watermark-js-plus/issues/416)) ([8335d12](https://github.com/zhensherlock/watermark-js-plus/commit/8335d12e8a4854c0be78c105e4a8d2068951d6bc))



## [1.4.3](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.2...v1.4.3) (2024-02-19)


### 🎫 Chores | 其他更新

* **deps:** update dependency element-plus to v2.5.6 ([60b78c0](https://github.com/zhensherlock/watermark-js-plus/commit/60b78c0622d485d8ab48a6d64f80d0169b2415eb))
* **deps:** update dependency rollup to v4.12.0 ([a36fb0e](https://github.com/zhensherlock/watermark-js-plus/commit/a36fb0e7984a9c3989243a91cdd2c2c0c3e3046e))
* **deps:** update dependency terser to v5.27.1 ([9c4f83e](https://github.com/zhensherlock/watermark-js-plus/commit/9c4f83e59dc9544f486c4b9e440390758f8411e5))
* **deps:** update dependency vitepress to v1.0.0-rc.43 ([5b6319d](https://github.com/zhensherlock/watermark-js-plus/commit/5b6319dc9ff55d6b958e4d8ceb074b69095736dd))
* update dependency element-plus to v2.5.6 ([#412](https://github.com/zhensherlock/watermark-js-plus/issues/412)) ([d525a77](https://github.com/zhensherlock/watermark-js-plus/commit/d525a77c23e4b21df32e4523a3a21e0f30af22fc))
* update dependency rollup to v4.12.0 ([#409](https://github.com/zhensherlock/watermark-js-plus/issues/409)) ([229cb2c](https://github.com/zhensherlock/watermark-js-plus/commit/229cb2c92c43d200608fe0bb5857a7fbc989fd5a))
* update dependency terser to v5.27.1 ([#411](https://github.com/zhensherlock/watermark-js-plus/issues/411)) ([2300244](https://github.com/zhensherlock/watermark-js-plus/commit/230024406b55cb7d6c89ae1e9ca27a2e99544c3d))
* update dependency vitepress to v1.0.0-rc.43 ([#410](https://github.com/zhensherlock/watermark-js-plus/issues/410)) ([8c0a2f3](https://github.com/zhensherlock/watermark-js-plus/commit/8c0a2f3e19ee74820510e7dcd5966b7f403b28da))



## [1.4.2](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.1...v1.4.2) (2024-02-14)


### 🎫 Chores | 其他更新

* **deps:** update commitlint monorepo to v18.6.1 ([3529791](https://github.com/zhensherlock/watermark-js-plus/commit/35297912785dc7385e0570840b3b0ffa28657d60))
* **deps:** update dependency @typescript-eslint/parser to v7 ([df9f389](https://github.com/zhensherlock/watermark-js-plus/commit/df9f389ca39379d1b170475d17863ee1f4afffa6))
* **deps:** update dependency core-js to v3.36.0 ([d4fcc81](https://github.com/zhensherlock/watermark-js-plus/commit/d4fcc81cdef7fc4c9cb8616fa21bd23b958d0e15))
* **deps:** update dependency husky to v9.0.11 ([1c761fa](https://github.com/zhensherlock/watermark-js-plus/commit/1c761faeb1dce7c5e19500d278d6f40b06dc3c42))
* **deps:** update dependency vue to v3.4.19 ([dce96ad](https://github.com/zhensherlock/watermark-js-plus/commit/dce96ad77580aea512698c48c40ef561e4cd5083))
* update commitlint monorepo to v18.6.1 ([#404](https://github.com/zhensherlock/watermark-js-plus/issues/404)) ([32f856f](https://github.com/zhensherlock/watermark-js-plus/commit/32f856f91067fd64beac84b4fb73c4d3cc7232ea))
* update dependency core-js to v3.36.0 ([#401](https://github.com/zhensherlock/watermark-js-plus/issues/401)) ([bbb1f79](https://github.com/zhensherlock/watermark-js-plus/commit/bbb1f79145fe0f2db58faea7884708caa3688d6e))
* update dependency husky to v9.0.11 ([#403](https://github.com/zhensherlock/watermark-js-plus/issues/403)) ([ad5da5a](https://github.com/zhensherlock/watermark-js-plus/commit/ad5da5a88aaf144164ea753c353a1a263c96a155))
* update dependency vue to v3.4.19 ([#402](https://github.com/zhensherlock/watermark-js-plus/issues/402)) ([fab1542](https://github.com/zhensherlock/watermark-js-plus/commit/fab15426f45ae89f928d6e2f36bac78ce683054d))



## [1.4.1](https://github.com/zhensherlock/watermark-js-plus/compare/v1.4.0...v1.4.1) (2024-02-12)


### 🎫 Chores | 其他更新

* **deps:** update dependency rollup to v4.10.0 ([70a464d](https://github.com/zhensherlock/watermark-js-plus/commit/70a464d7199d6be4963d661a9302291c3dff88dc))
* **deps:** update dependency vue to v3.4.18 ([042d1de](https://github.com/zhensherlock/watermark-js-plus/commit/042d1de394d8d0afc3af4c22a8e11bfb65cb1601))
* update dependency rollup to v4.10.0 ([#393](https://github.com/zhensherlock/watermark-js-plus/issues/393)) ([05690f6](https://github.com/zhensherlock/watermark-js-plus/commit/05690f67cc818a4e5c5c702df4d9849ce4d3eea0))
* update dependency vue to v3.4.18 ([#394](https://github.com/zhensherlock/watermark-js-plus/issues/394)) ([c887745](https://github.com/zhensherlock/watermark-js-plus/commit/c88774554cd26b573ea6dd63724ef0ff9cc61594))



# [1.4.0](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.40...v1.4.0) (2024-02-07)


### ✨ Features | 新功能

* add letterSpacing ([ca6e30b](https://github.com/zhensherlock/watermark-js-plus/commit/ca6e30b308015fda466edbb3a1a6edbd59ae84f2))


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v6.21.0 ([0f68a3b](https://github.com/zhensherlock/watermark-js-plus/commit/0f68a3bf4730b8fcff99313ebeb3122920b9f849))
* **deps:** update dependency element-plus to v2.5.5 ([fd27a9f](https://github.com/zhensherlock/watermark-js-plus/commit/fd27a9f4954f21be2c9575561c190f44b9dfaf09))
* **deps:** update dependency lint-staged to v15.2.2 ([9123e45](https://github.com/zhensherlock/watermark-js-plus/commit/9123e45b1bc12c99e6e4d12109614f554b50fe62))
* **deps:** update dependency vitepress to v1.0.0-rc.42 ([d426f15](https://github.com/zhensherlock/watermark-js-plus/commit/d426f15d437ca5546e144691bc2dd152dc0f5547))
* refactor blind decode logic ([049e96b](https://github.com/zhensherlock/watermark-js-plus/commit/049e96b78615ece862944e87591c286a6b463a2a))
* update dependency @typescript-eslint/parser to v6.21.0 ([#387](https://github.com/zhensherlock/watermark-js-plus/issues/387)) ([250c8b4](https://github.com/zhensherlock/watermark-js-plus/commit/250c8b444b1aebd95cbfba97ab3cfecffcb4b5d0))
* update dependency element-plus to v2.5.5 ([#390](https://github.com/zhensherlock/watermark-js-plus/issues/390)) ([cf39105](https://github.com/zhensherlock/watermark-js-plus/commit/cf39105975e7e88d5f996c3a566f43e108e28b03))
* update dependency lint-staged to v15.2.2 ([#389](https://github.com/zhensherlock/watermark-js-plus/issues/389)) ([fd3bb86](https://github.com/zhensherlock/watermark-js-plus/commit/fd3bb86c7542dfac1e4cba4cb14f798c5954e1c0))
* update dependency vitepress to v1.0.0-rc.42 ([#388](https://github.com/zhensherlock/watermark-js-plus/issues/388)) ([b43ae27](https://github.com/zhensherlock/watermark-js-plus/commit/b43ae27d0bf5737fbf01299258d1a1dc44909c4f))



## [1.3.40](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.39...v1.3.40) (2024-02-03)


### 🎫 Chores | 其他更新

* **deps:** update dependency @babel/eslint-parser to v7.23.10 ([620e064](https://github.com/zhensherlock/watermark-js-plus/commit/620e064a0fc107d8834ea1c25ace320068599711))
* **deps:** update dependency element-plus to v2.5.4 ([fa367d8](https://github.com/zhensherlock/watermark-js-plus/commit/fa367d81542506f45b7a5c8121dea597b55c864a))
* **deps:** update dependency husky to v9.0.10 ([99da317](https://github.com/zhensherlock/watermark-js-plus/commit/99da3179a411264647bfa466b74b86631b153561))
* **deps:** update dependency lint-staged to v15.2.1 ([d94b7a5](https://github.com/zhensherlock/watermark-js-plus/commit/d94b7a5d3a58b95670f2f0234caa2d9dc375f7fa))
* **deps:** update dependency vitepress to v1.0.0-rc.41 ([e0a177d](https://github.com/zhensherlock/watermark-js-plus/commit/e0a177d4b0c8683d626e53b258370812c4fe74ea))
* update dependency @babel/eslint-parser to v7.23.10 ([#382](https://github.com/zhensherlock/watermark-js-plus/issues/382)) ([c32ff30](https://github.com/zhensherlock/watermark-js-plus/commit/c32ff300c209ce84367e7ae24474db21c5712467))
* update dependency element-plus to v2.5.4 ([#381](https://github.com/zhensherlock/watermark-js-plus/issues/381)) ([d7f31b7](https://github.com/zhensherlock/watermark-js-plus/commit/d7f31b7fc103633faca7debd2ebd4a70f84ee9a5))
* update dependency husky to v9.0.10 ([#380](https://github.com/zhensherlock/watermark-js-plus/issues/380)) ([c02295e](https://github.com/zhensherlock/watermark-js-plus/commit/c02295ecdbd4a67c5ff52b4bcbd954dde5825e90))
* update dependency lint-staged to v15.2.1 ([#379](https://github.com/zhensherlock/watermark-js-plus/issues/379)) ([3483442](https://github.com/zhensherlock/watermark-js-plus/commit/3483442f5adc25964c461ec5d97c91862ba84bc0))
* update dependency vitepress to v1.0.0-rc.41 ([#378](https://github.com/zhensherlock/watermark-js-plus/issues/378)) ([ae785c2](https://github.com/zhensherlock/watermark-js-plus/commit/ae785c23dd4d104d21d75514cef2ec9af6ac1645))



## [1.3.39](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.38...v1.3.39) (2024-01-30)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v6.20.0 ([8da2b1a](https://github.com/zhensherlock/watermark-js-plus/commit/8da2b1aa73a4d4aa755f934b4f46ce993d6051a6))
* **deps:** update dependency husky to v9.0.7 ([947ce01](https://github.com/zhensherlock/watermark-js-plus/commit/947ce016eae65c07fbf226ed6c226ffcc8654039))
* update dependency @typescript-eslint/parser to v6.20.0 ([#372](https://github.com/zhensherlock/watermark-js-plus/issues/372)) ([5d466cf](https://github.com/zhensherlock/watermark-js-plus/commit/5d466cf627cf2c14602d30524b848a14547eabb6))
* update dependency husky to v9.0.7 ([#370](https://github.com/zhensherlock/watermark-js-plus/issues/370)) ([9bb6932](https://github.com/zhensherlock/watermark-js-plus/commit/9bb6932bfbd1c697d10fff9613881464b129d9ea))



## [1.3.38](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.37...v1.3.38) (2024-01-26)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.23.9 ([c3a734c](https://github.com/zhensherlock/watermark-js-plus/commit/c3a734c75ecdfd647cf7a1b62cd79128b5d90c43))
* **deps:** update commitlint monorepo to v18.6.0 ([adcf2af](https://github.com/zhensherlock/watermark-js-plus/commit/adcf2af812369a5f7651b39ccd9769abd78762b0))
* **deps:** update dependency @typescript-eslint/parser to v6.19.1 ([a7c17e5](https://github.com/zhensherlock/watermark-js-plus/commit/a7c17e5bf9a7c4e9a4766b6cd01c79025f19204f))
* **deps:** update dependency element-plus to v2.5.3 ([994fa8a](https://github.com/zhensherlock/watermark-js-plus/commit/994fa8ac361f6f62ab78f07b19d386efe89f1321))
* **deps:** update dependency husky to v9 ([b6e298d](https://github.com/zhensherlock/watermark-js-plus/commit/b6e298d98585e4abcd285afae64893705265f46a))
* **deps:** update dependency vitepress to v1.0.0-rc.40 ([32d0452](https://github.com/zhensherlock/watermark-js-plus/commit/32d04520b79dee288b29e96ce1fb74c55717902b))
* update babel monorepo to v7.23.9 ([#368](https://github.com/zhensherlock/watermark-js-plus/issues/368)) ([338c87d](https://github.com/zhensherlock/watermark-js-plus/commit/338c87d4f68f8ac1652ac1a1d501fefa1838a412))
* update commitlint monorepo to v18.6.0 ([#364](https://github.com/zhensherlock/watermark-js-plus/issues/364)) ([d106ed8](https://github.com/zhensherlock/watermark-js-plus/commit/d106ed893e166778010aed1c14322f77fbf2724f))
* update dependency @typescript-eslint/parser to v6.19.1 ([#367](https://github.com/zhensherlock/watermark-js-plus/issues/367)) ([5eb7c4b](https://github.com/zhensherlock/watermark-js-plus/commit/5eb7c4be145eddf7b56e5886937eefd30e7f05d8))
* update dependency element-plus to v2.5.3 ([#366](https://github.com/zhensherlock/watermark-js-plus/issues/366)) ([75336d3](https://github.com/zhensherlock/watermark-js-plus/commit/75336d378b5d92e768a03a46a031f5f3f9eb9fe4))
* update dependency vitepress to v1.0.0-rc.40 ([#365](https://github.com/zhensherlock/watermark-js-plus/issues/365)) ([f63a671](https://github.com/zhensherlock/watermark-js-plus/commit/f63a671e9db5d4a5f356906899d6e48e3567d1cb))



## [1.3.37](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.36...v1.3.37) (2024-01-22)


### 🎫 Chores | 其他更新

* **deps:** update dependency core-js to v3.35.1 ([622107f](https://github.com/zhensherlock/watermark-js-plus/commit/622107fd5c30b5566ee33379d053572d35385a19))
* **deps:** update dependency element-plus to v2.5.2 ([85f84cd](https://github.com/zhensherlock/watermark-js-plus/commit/85f84cd7e2f6b9dd160e19cc2278e3743abb1cc0))
* **deps:** update dependency rollup to v4.9.6 ([68d3cd6](https://github.com/zhensherlock/watermark-js-plus/commit/68d3cd634e7863f1de16028e5e36720933d9cf97))
* **deps:** update dependency vue to v3.4.15 ([d4272c4](https://github.com/zhensherlock/watermark-js-plus/commit/d4272c493cf5d95496144ca49b946aab63f70db1))
* update dependency core-js to v3.35.1 ([#356](https://github.com/zhensherlock/watermark-js-plus/issues/356)) ([e4d2f38](https://github.com/zhensherlock/watermark-js-plus/commit/e4d2f38559085f2b028f986656f239cd1e78a5a5))
* update dependency element-plus to v2.5.2 ([#355](https://github.com/zhensherlock/watermark-js-plus/issues/355)) ([37ef0e4](https://github.com/zhensherlock/watermark-js-plus/commit/37ef0e439cb18054c034c0c1afedf7e68a0d1b3d))
* update dependency rollup to v4.9.6 ([#354](https://github.com/zhensherlock/watermark-js-plus/issues/354)) ([f0039d2](https://github.com/zhensherlock/watermark-js-plus/commit/f0039d2ff6d5a7fe2a91b1ea62fff750499dc7e7))
* update dependency vue to v3.4.1 ([#353](https://github.com/zhensherlock/watermark-js-plus/issues/353)) ([5a6f5b3](https://github.com/zhensherlock/watermark-js-plus/commit/5a6f5b344282ee050effc9c2ad2aaf399c408b89))



## [1.3.36](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.35...v1.3.36) (2024-01-18)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v6.19.0 ([dba5008](https://github.com/zhensherlock/watermark-js-plus/commit/dba5008e57d569eeb1978c746baaf808e472141c))
* **deps:** update dependency autoprefixer to v10.4.17 ([f1f3a79](https://github.com/zhensherlock/watermark-js-plus/commit/f1f3a795a38f7c42da5f87aa37654b91332499e4))
* **deps:** update dependency terser to v5.27.0 ([7882a0c](https://github.com/zhensherlock/watermark-js-plus/commit/7882a0c4098eed3c258be89a5dee097a53876fb7))
* **deps:** update dependency vitepress to v1.0.0-rc.39 ([f0be8ba](https://github.com/zhensherlock/watermark-js-plus/commit/f0be8ba02140ac5d122fd7d24c6bc964e12c8bf2))
* **deps:** update dependency vue to v3.4.14 ([552ef90](https://github.com/zhensherlock/watermark-js-plus/commit/552ef90defd01a9ef33e510f2485c3347647be1f))
* update dependency @typescript-eslint/parser to v6.19.0 ([#345](https://github.com/zhensherlock/watermark-js-plus/issues/345)) ([b0b9250](https://github.com/zhensherlock/watermark-js-plus/commit/b0b9250a28c699db09978bd3708788463c88349d))
* update dependency autoprefixer to v10.4.17 ([#348](https://github.com/zhensherlock/watermark-js-plus/issues/348)) ([47abcf8](https://github.com/zhensherlock/watermark-js-plus/commit/47abcf83e2cb86a2349fb061f5e23910665d20aa))
* update dependency terser to v5.27.0 ([#344](https://github.com/zhensherlock/watermark-js-plus/issues/344)) ([a5b2016](https://github.com/zhensherlock/watermark-js-plus/commit/a5b201616ecab0a8a81967703d7babe52b407950))
* update dependency vitepress to v1.0.0-rc.39 ([#347](https://github.com/zhensherlock/watermark-js-plus/issues/347)) ([809b49e](https://github.com/zhensherlock/watermark-js-plus/commit/809b49e927458d5adcffcb6396588dc35578f428))
* update dependency vue to v3.4.14 ([#346](https://github.com/zhensherlock/watermark-js-plus/issues/346)) ([9c32135](https://github.com/zhensherlock/watermark-js-plus/commit/9c3213597dd3112fc5d05ff025fa8af9dffaef0e))



## [1.3.35](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.34...v1.3.35) (2024-01-14)


### 🎫 Chores | 其他更新

* **deps:** update dependency element-plus to v2.5.1 ([646abc1](https://github.com/zhensherlock/watermark-js-plus/commit/646abc1e158f1d5705c37fc6a2cff32b985b697d))
* **deps:** update dependency rollup to v4.9.5 ([f49d45f](https://github.com/zhensherlock/watermark-js-plus/commit/f49d45f017681547425e728e61d75c4eab4dc9bd))
* **deps:** update dependency vue to v3.4.13 ([c2cec1d](https://github.com/zhensherlock/watermark-js-plus/commit/c2cec1d72aee098122dfe82d4d976952f9eb692e))
* update dependency element-plus to v2.5.1 ([#336](https://github.com/zhensherlock/watermark-js-plus/issues/336)) ([9ed0e42](https://github.com/zhensherlock/watermark-js-plus/commit/9ed0e42f7b5ee8cc7b7b4a8ec412b2f637270009))
* update dependency rollup to v4.9.5 ([#338](https://github.com/zhensherlock/watermark-js-plus/issues/338)) ([6dc5ee6](https://github.com/zhensherlock/watermark-js-plus/commit/6dc5ee67654be12745be2a3ef677e7db8f761cfc))
* update dependency vue to v3.4.13 ([#337](https://github.com/zhensherlock/watermark-js-plus/issues/337)) ([f5c0f1c](https://github.com/zhensherlock/watermark-js-plus/commit/f5c0f1c0aa299e27fb8c3eaf846b9c19e64cb2c5))



## [1.3.34](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.33...v1.3.34) (2024-01-10)


### 🎫 Chores | 其他更新

* **deps:** update dependency @babel/preset-env to v7.23.8 ([fadde1a](https://github.com/zhensherlock/watermark-js-plus/commit/fadde1a5caffa6146ccc71c10ed4e684abd0fefd))
* **deps:** update dependency @rollup/plugin-typescript to v11.1.6 ([9d3caa5](https://github.com/zhensherlock/watermark-js-plus/commit/9d3caa5a3586504852960d10666c21778dbfea17))
* **deps:** update dependency @typescript-eslint/parser to v6.18.1 ([761beb3](https://github.com/zhensherlock/watermark-js-plus/commit/761beb30e51f840b1a07bebb441644c3f9ea2961))
* **deps:** update dependency rollup to v4.9.4 ([07f1e9e](https://github.com/zhensherlock/watermark-js-plus/commit/07f1e9ef61893ddd3baa923f6afd15978a0cbbd4))
* **deps:** update dependency vitepress to v1.0.0-rc.36 ([96c7cdd](https://github.com/zhensherlock/watermark-js-plus/commit/96c7cddcfc655fd58e8416d2ba9a1ed7af96ef83))
* **deps:** update dependency vue to v3.4.7 ([e817394](https://github.com/zhensherlock/watermark-js-plus/commit/e8173949b883b16e7ce19bc262ac9f2b7d3745b3))
* update dependency @babel/preset-env to v7.23.8 ([#332](https://github.com/zhensherlock/watermark-js-plus/issues/332)) ([613e2c6](https://github.com/zhensherlock/watermark-js-plus/commit/613e2c6c1018888a496651d03d0fc0203b11321c))
* update dependency @rollup/plugin-typescript to v11.1.6 ([#331](https://github.com/zhensherlock/watermark-js-plus/issues/331)) ([4856417](https://github.com/zhensherlock/watermark-js-plus/commit/48564179b7c8c8b82099cc25af8a39bbf4b609b0))
* update dependency @typescript-eslint/parser to v6.18.1 ([#327](https://github.com/zhensherlock/watermark-js-plus/issues/327)) ([9b07795](https://github.com/zhensherlock/watermark-js-plus/commit/9b077957cb8781fc80ac6e16445837654a355b2a))
* update dependency rollup to v4.9.4 ([#330](https://github.com/zhensherlock/watermark-js-plus/issues/330)) ([395cf36](https://github.com/zhensherlock/watermark-js-plus/commit/395cf366bdb2efb0f5bee586215749c9d013ed94))
* update dependency vitepress to v1.0.0-rc.36 ([#329](https://github.com/zhensherlock/watermark-js-plus/issues/329)) ([2d4e472](https://github.com/zhensherlock/watermark-js-plus/commit/2d4e472b85a861e41e044da9b2945cd6b8b5b86b))
* update dependency vue to v3.4.7 ([#328](https://github.com/zhensherlock/watermark-js-plus/issues/328)) ([e8bf898](https://github.com/zhensherlock/watermark-js-plus/commit/e8bf8988cba5abdd3ec5f2b995b3bb350b3b00f3))



## [1.3.33](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.32...v1.3.33) (2024-01-06)


### 🎫 Chores | 其他更新

* **deps:** update commitlint monorepo to v18.4.4 ([dd139f7](https://github.com/zhensherlock/watermark-js-plus/commit/dd139f7c7525b8ef3797a20b8b058a0f31025686))
* **deps:** update dependency cssnano to v6.0.3 ([df9f61d](https://github.com/zhensherlock/watermark-js-plus/commit/df9f61d0b6414c4f6082486437e941982be5ab77))
* **deps:** update dependency rollup to v4.9.3 ([6222787](https://github.com/zhensherlock/watermark-js-plus/commit/622278714ee64160d709a262a65438fe4487e47a))
* **deps:** update dependency vitepress to v1.0.0-rc.35 ([efe9dda](https://github.com/zhensherlock/watermark-js-plus/commit/efe9dda80bd1c23c8e387bb8b246ebd181aa1fb9))
* **deps:** update dependency vue to v3.4.5 ([8c09a28](https://github.com/zhensherlock/watermark-js-plus/commit/8c09a28c07c8ee555b6d487083b3220cf4cc5fc7))
* update commitlint monorepo to v18.4.4 ([#319](https://github.com/zhensherlock/watermark-js-plus/issues/319)) ([24bc43b](https://github.com/zhensherlock/watermark-js-plus/commit/24bc43b386e17d1462f5cd80526338cb1f9ad3ed))
* update dependency cssnano to v6.0.3 ([#318](https://github.com/zhensherlock/watermark-js-plus/issues/318)) ([e7218ea](https://github.com/zhensherlock/watermark-js-plus/commit/e7218ea8cd6f32c6cf78c929810478d25b28168d))
* update dependency rollup to v4.9.3 ([#317](https://github.com/zhensherlock/watermark-js-plus/issues/317)) ([db96c46](https://github.com/zhensherlock/watermark-js-plus/commit/db96c460910c978442b0c0a2ae8ce46cb885d8ff))
* update dependency vitepress to v1.0.0-rc.35 ([#316](https://github.com/zhensherlock/watermark-js-plus/issues/316)) ([31892b1](https://github.com/zhensherlock/watermark-js-plus/commit/31892b128d982018c7ad2a0e3a9578fdc86c194d))
* update dependency vue to v3.4.5 ([#315](https://github.com/zhensherlock/watermark-js-plus/issues/315)) ([31d8ff9](https://github.com/zhensherlock/watermark-js-plus/commit/31d8ff95283b26dd9745b9912a11f837dff47f25))



## [1.3.32](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.31...v1.3.32) (2024-01-02)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.23.7 ([77d53ce](https://github.com/zhensherlock/watermark-js-plus/commit/77d53ce90941af2d4ded1eadb2f07eafafd6e4eb))
* **deps:** update dependency @typescript-eslint/parser to v6.17.0 ([9ab485a](https://github.com/zhensherlock/watermark-js-plus/commit/9ab485a8f4a3fed67a5cdec79f61d4899dbc4ee0))
* **deps:** update dependency rollup to v4.9.2 ([91967fc](https://github.com/zhensherlock/watermark-js-plus/commit/91967fc63ed6f9254ba5abf5741add71a7b73aaa))
* **deps:** update dependency vitepress to v1.0.0-rc.34 ([8ef087e](https://github.com/zhensherlock/watermark-js-plus/commit/8ef087e64819c6ada28f0525da7f1b392add9f7a))
* update babel monorepo to v7.23.7 ([#310](https://github.com/zhensherlock/watermark-js-plus/issues/310)) ([93ac76f](https://github.com/zhensherlock/watermark-js-plus/commit/93ac76f18a1f390dd0489009d3759b950ced1461))
* update dependency rollup to v4.9.2 ([#309](https://github.com/zhensherlock/watermark-js-plus/issues/309)) ([a16f464](https://github.com/zhensherlock/watermark-js-plus/commit/a16f464539272c69d47f26492a409883e2355daa))
* update dependency vue to v3.4.3 ([#307](https://github.com/zhensherlock/watermark-js-plus/issues/307)) ([feb0b65](https://github.com/zhensherlock/watermark-js-plus/commit/feb0b65db574b1110176e216a7e51ed71dbc859f))



## [1.3.31](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.30...v1.3.31) (2023-12-29)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v6.16.0 ([33d89ad](https://github.com/zhensherlock/watermark-js-plus/commit/33d89ad92ff67fd69af27a358d836c7e3ae96a43))
* **deps:** update dependency core-js to v3.35.0 ([141e302](https://github.com/zhensherlock/watermark-js-plus/commit/141e302bf4577c578afbae84b5f7698c363253ea))
* **deps:** update dependency rollup-plugin-visualizer to v5.12.0 ([7372957](https://github.com/zhensherlock/watermark-js-plus/commit/7372957ff14299510bbf918dd4c559337e673fcd))
* **deps:** update dependency vitepress to v1.0.0-rc.33 ([3b8d186](https://github.com/zhensherlock/watermark-js-plus/commit/3b8d186330c1fb53ca2fda83c19a8d4e8b18e716))
* update dependency @typescript-eslint/parser to v6.16.0 ([#300](https://github.com/zhensherlock/watermark-js-plus/issues/300)) ([72332fb](https://github.com/zhensherlock/watermark-js-plus/commit/72332fb4a5b2814eb51475bc08aa860de22c126d))
* update dependency core-js to v3.35.0 ([#299](https://github.com/zhensherlock/watermark-js-plus/issues/299)) ([7aeeeab](https://github.com/zhensherlock/watermark-js-plus/commit/7aeeeab00e981e3b117372160da340beb8227d45))
* update dependency rollup-plugin-visualizer to v5.12.0 ([#298](https://github.com/zhensherlock/watermark-js-plus/issues/298)) ([fe70712](https://github.com/zhensherlock/watermark-js-plus/commit/fe70712c21dcbf037b6e1d627b5b2ec50b9c6d7a))



## [1.3.30](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.29...v1.3.30) (2023-12-25)


### 🎫 Chores | 其他更新

* update dependency rollup to v4 ([4be9b49](https://github.com/zhensherlock/watermark-js-plus/commit/4be9b49d536b1b4fae8898319ca8ab2e77891ccc))



## [1.3.29](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.28...v1.3.29) (2023-12-21)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v6.15.0 ([ad4ca0f](https://github.com/zhensherlock/watermark-js-plus/commit/ad4ca0f7791a44daa5bf58fdb04fcc4b7e3e159a))
* **deps:** update dependency vue to v3.3.13 ([395c7be](https://github.com/zhensherlock/watermark-js-plus/commit/395c7be9e48e2c5db43a3ec7e87b3f8d332f1bdb))
* update dependency @typescript-eslint/parser to v6.15.0 ([#292](https://github.com/zhensherlock/watermark-js-plus/issues/292)) ([2d1aff3](https://github.com/zhensherlock/watermark-js-plus/commit/2d1aff3440f7355ce644a75535b8b1ea162150a4))
* update dependency vue to v3.3.13 ([#293](https://github.com/zhensherlock/watermark-js-plus/issues/293)) ([bbf540d](https://github.com/zhensherlock/watermark-js-plus/commit/bbf540d72e0c02e69ce1ba3a7e73750202ace0e2))



## [1.3.28](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.27...v1.3.28) (2023-12-17)


### 🎫 Chores | 其他更新

* **deps:** update dependency cssnano to v6.0.2 ([0dcf148](https://github.com/zhensherlock/watermark-js-plus/commit/0dcf148d0ae5533096cbc888658e1867112023b3))
* **deps:** update dependency element-plus to v2.4.4 ([9a016f8](https://github.com/zhensherlock/watermark-js-plus/commit/9a016f82446419d5e56fa2a13c716ba092b55105))
* **deps:** update dependency eslint to v8.56.0 ([b89d6aa](https://github.com/zhensherlock/watermark-js-plus/commit/b89d6aa593b195a0da7c9ac7290e0a815d095956))
* **deps:** update dependency eslint-plugin-import to v2.29.1 ([ddd19ac](https://github.com/zhensherlock/watermark-js-plus/commit/ddd19ac0497667a790c74762f0af2d02ab7d01cd))
* **deps:** update dependency vitepress to v1.0.0-rc.32 ([1d12f90](https://github.com/zhensherlock/watermark-js-plus/commit/1d12f90c01a597804fc6d70af1021cdc8dab4183))
* **deps:** update dependency vue to v3.3.12 ([e019ee0](https://github.com/zhensherlock/watermark-js-plus/commit/e019ee032951866d27356dbc358579b6936a2b7c))
* update dependency cssnano to v6.0.2 ([#289](https://github.com/zhensherlock/watermark-js-plus/issues/289)) ([8a1604e](https://github.com/zhensherlock/watermark-js-plus/commit/8a1604e3640cf9ea8e16865b7b47fed964e10854))
* update dependency element-plus to v2.4.4 ([#288](https://github.com/zhensherlock/watermark-js-plus/issues/288)) ([0a97761](https://github.com/zhensherlock/watermark-js-plus/commit/0a9776137999b0117ca524936a887cf4642d2f59))
* update dependency eslint to v8.56.0 ([#284](https://github.com/zhensherlock/watermark-js-plus/issues/284)) ([30fe3a3](https://github.com/zhensherlock/watermark-js-plus/commit/30fe3a3b8f9992b948ff12c917884fc0075cdc93))
* update dependency eslint-plugin-import to v2.29.1 ([#287](https://github.com/zhensherlock/watermark-js-plus/issues/287)) ([a2d6c78](https://github.com/zhensherlock/watermark-js-plus/commit/a2d6c78e185a5eb547f8b0faa992b90b885d487a))
* update dependency vue to v3.3.12 ([#285](https://github.com/zhensherlock/watermark-js-plus/issues/285)) ([fa8de09](https://github.com/zhensherlock/watermark-js-plus/commit/fa8de09202845412d51080521c58ae66f9cc5804))



## [1.3.27](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.26...v1.3.27) (2023-12-13)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.23.6 ([a7eec02](https://github.com/zhensherlock/watermark-js-plus/commit/a7eec02b895e30b30c82497bde1bfbcc4ab33ccc))
* **deps:** update dependency @typescript-eslint/parser to v6.14.0 ([0674e53](https://github.com/zhensherlock/watermark-js-plus/commit/0674e5351fb575d196cb17b0bfd92e9a0bc8fbf1))
* **deps:** update dependency rollup-plugin-visualizer to v5.11.0 ([b4d678a](https://github.com/zhensherlock/watermark-js-plus/commit/b4d678a80f58c3b516891fc8aa91c6f9e2c972ef))
* update babel monorepo to v7.23.6 ([#277](https://github.com/zhensherlock/watermark-js-plus/issues/277)) ([66265cf](https://github.com/zhensherlock/watermark-js-plus/commit/66265cfd77f919798a4a79337de655857c025e7e))
* update dependency @typescript-eslint/parser to v6.14.0 ([#276](https://github.com/zhensherlock/watermark-js-plus/issues/276)) ([e1f27b7](https://github.com/zhensherlock/watermark-js-plus/commit/e1f27b783ac720d844626f95a0fb2fc390c8a7e6))
* update dependency rollup-plugin-visualizer to v5.11.0 ([#275](https://github.com/zhensherlock/watermark-js-plus/issues/275)) ([88fc01a](https://github.com/zhensherlock/watermark-js-plus/commit/88fc01af7a6d637c926b44a4c86a05683b1dfddb))



## [1.3.26](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.25...v1.3.26) (2023-12-09)


### 🎫 Chores | 其他更新

* **deps:** update dependency core-js to v3.34.0 ([b273e58](https://github.com/zhensherlock/watermark-js-plus/commit/b273e58a667c9aea4f94a68f93331dfc5ebc7f2f))
* **deps:** update dependency markdown-it to v14 ([1f46f16](https://github.com/zhensherlock/watermark-js-plus/commit/1f46f16441881e7e1be5756ce8bfe0afab1cb6df))
* **deps:** update dependency terser to v5.26.0 ([f5ca12f](https://github.com/zhensherlock/watermark-js-plus/commit/f5ca12f37d7f30d90eb1b82a426fcc92208f4c96))
* **deps:** update dependency typescript to v5.3.3 ([201b4aa](https://github.com/zhensherlock/watermark-js-plus/commit/201b4aa5bfc8427d895fe150bdb7d5532fac05a9))
* **deps:** update dependency vue to v3.3.11 ([4588fd5](https://github.com/zhensherlock/watermark-js-plus/commit/4588fd5d0c523a6dfa9b2aab0fc32be09175f3bc))
* update dependency core-js to v3.34.0 ([#269](https://github.com/zhensherlock/watermark-js-plus/issues/269)) ([6315e0b](https://github.com/zhensherlock/watermark-js-plus/commit/6315e0bf6f81b7ee71917f8bff14a5e288a3e1db))
* update dependency terser to v5.26.0 ([#268](https://github.com/zhensherlock/watermark-js-plus/issues/268)) ([f375d8f](https://github.com/zhensherlock/watermark-js-plus/commit/f375d8fa640a4f49274e9bc9dd7b1d31f5b2557e))
* update dependency typescript to v5.3.3 ([#271](https://github.com/zhensherlock/watermark-js-plus/issues/271)) ([4138ec2](https://github.com/zhensherlock/watermark-js-plus/commit/4138ec28dfc2bb78cae81b50e8741a21c476dc35))
* update dependency vue to v3.3.11 ([#270](https://github.com/zhensherlock/watermark-js-plus/issues/270)) ([8f9afc8](https://github.com/zhensherlock/watermark-js-plus/commit/8f9afc87cc8158ce4c5f15d4beebcdc86fbd2376))



## [1.3.25](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.24...v1.3.25) (2023-12-05)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v6.13.2 ([4e4cd52](https://github.com/zhensherlock/watermark-js-plus/commit/4e4cd52a38b08e47ad5f892f9279e6ed38584d77))
* **deps:** update dependency eslint to v8.55.0 ([141e186](https://github.com/zhensherlock/watermark-js-plus/commit/141e186e99bdecdefc554a467ffc2659c541c2a8))
* **deps:** update dependency lint-staged to v15.2.0 ([4528ea6](https://github.com/zhensherlock/watermark-js-plus/commit/4528ea68199f3156e3126230141d0988eb10d22a))
* **deps:** update dependency rollup-plugin-visualizer to v5.10.0 ([792090f](https://github.com/zhensherlock/watermark-js-plus/commit/792090f74d8029d777a712cdbec1b3ff6a18dbe7))
* **deps:** update dependency terser to v5.25.0 ([a7825d9](https://github.com/zhensherlock/watermark-js-plus/commit/a7825d935041280e5ea3ea0f702753a80ed0cb0c))
* **deps:** update dependency vue to v3.3.10 ([7b69c6f](https://github.com/zhensherlock/watermark-js-plus/commit/7b69c6f26ebef2aa48627317703fd48acf6490b8))
* update dependency @typescript-eslint/parser to v6.13.2 ([#262](https://github.com/zhensherlock/watermark-js-plus/issues/262)) ([fbc4a2a](https://github.com/zhensherlock/watermark-js-plus/commit/fbc4a2acdf541b594acc65706b9b63158c10d490))
* update dependency eslint to v8.55.0 ([#260](https://github.com/zhensherlock/watermark-js-plus/issues/260)) ([591512b](https://github.com/zhensherlock/watermark-js-plus/commit/591512b03cb640bdd75676f05f5f308e5ee81070))
* update dependency lint-staged to v15.2.0 ([#259](https://github.com/zhensherlock/watermark-js-plus/issues/259)) ([8ee8ce8](https://github.com/zhensherlock/watermark-js-plus/commit/8ee8ce8fc13fd0f3c1321f75de6d7537c21097ff))
* update dependency rollup-plugin-visualizer to v5.10.0 ([#258](https://github.com/zhensherlock/watermark-js-plus/issues/258)) ([14dc7f8](https://github.com/zhensherlock/watermark-js-plus/commit/14dc7f89906a06258ce3ee62b3258da5a94298ee))
* update dependency terser to v5.25.0 ([#257](https://github.com/zhensherlock/watermark-js-plus/issues/257)) ([26d8320](https://github.com/zhensherlock/watermark-js-plus/commit/26d832055e981f6b9f87a027441c00e0fa92d02d))
* update dependency vue to v3.3.10 ([#261](https://github.com/zhensherlock/watermark-js-plus/issues/261)) ([0e4a35f](https://github.com/zhensherlock/watermark-js-plus/commit/0e4a35f30d0ed94823afd299582a41726af03292))



## [1.3.24](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.23...v1.3.24) (2023-12-01)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.23.5 ([81cab37](https://github.com/zhensherlock/watermark-js-plus/commit/81cab37ba1d827ef18958a4e1f01f63e569fc092))
* **deps:** update dependency @element-plus/icons-vue to v2.3.1 ([3a146a0](https://github.com/zhensherlock/watermark-js-plus/commit/3a146a079fd8c15743c253bf0fdb53e98d0fe557))
* **deps:** update dependency @typescript-eslint/parser to v6.13.1 ([47bc061](https://github.com/zhensherlock/watermark-js-plus/commit/47bc0610d112adefcaca1e3518a73b22ea38b392))
* **deps:** update dependency element-plus to v2.4.3 ([4166c0c](https://github.com/zhensherlock/watermark-js-plus/commit/4166c0c9816991587f10a3d95a43cc7f614297a3))
* update babel monorepo to v7.23.5 ([#250](https://github.com/zhensherlock/watermark-js-plus/issues/250)) ([689e76b](https://github.com/zhensherlock/watermark-js-plus/commit/689e76b420773ca8dea5c73d45c318e11fbe5617))
* update dependency @element-plus/icons-vue to v2.3.1 ([#248](https://github.com/zhensherlock/watermark-js-plus/issues/248)) ([ee81592](https://github.com/zhensherlock/watermark-js-plus/commit/ee8159274ba5a39808f66f2af2ed47d79383d7bf))
* update dependency @typescript-eslint/parser to v6.13.1 ([#247](https://github.com/zhensherlock/watermark-js-plus/issues/247)) ([d3c61a5](https://github.com/zhensherlock/watermark-js-plus/commit/d3c61a5062861bdc4fc8a526d38f6ef0fcb7a672))
* update dependency element-plus to v2.4.3 ([#249](https://github.com/zhensherlock/watermark-js-plus/issues/249)) ([f4cbbe4](https://github.com/zhensherlock/watermark-js-plus/commit/f4cbbe491e53848957a5a7f08a266c103b74d62d))



## [1.3.23](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.22...v1.3.23) (2023-11-27)


### 🎫 Chores | 其他更新

* **deps:** update dependency rollup-plugin-visualizer to v5.9.3 ([6167df7](https://github.com/zhensherlock/watermark-js-plus/commit/6167df79c1667ad95f740154fc35b5bcfcda89f9))
* **deps:** update dependency vitepress to v1.0.0-rc.31 ([f985c4b](https://github.com/zhensherlock/watermark-js-plus/commit/f985c4b4d5f9ce9329a9a67a16d06228f7130f40))
* **deps:** update dependency vue to v3.3.9 ([b219512](https://github.com/zhensherlock/watermark-js-plus/commit/b219512b22d2c4aaf9e6b33058f7d9a4bb07845f))
* update dependency rollup-plugin-visualizer to v5.9.3 ([#242](https://github.com/zhensherlock/watermark-js-plus/issues/242)) ([2058e46](https://github.com/zhensherlock/watermark-js-plus/commit/2058e463f4cf585d1144417cfb88a4be22f2a77c))
* update dependency vue to v3.3.9 ([#240](https://github.com/zhensherlock/watermark-js-plus/issues/240)) ([2c35792](https://github.com/zhensherlock/watermark-js-plus/commit/2c35792c32296f2d3a4578947e2d05805a1dc13e))



## [1.3.22](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.21...v1.3.22) (2023-11-23)


### 🎫 Chores | 其他更新

* **deps:** update commitlint monorepo to v18.4.3 ([8f122d3](https://github.com/zhensherlock/watermark-js-plus/commit/8f122d3359d3066305d457fd346ef8f2110ddeba))
* **deps:** update dependency @babel/plugin-transform-runtime to v7.23.4 ([b45ad47](https://github.com/zhensherlock/watermark-js-plus/commit/b45ad4775ff87eb6bf747c3cf216777259c94caf))
* **deps:** update dependency @types/markdown-it to v13.0.7 ([b633b8d](https://github.com/zhensherlock/watermark-js-plus/commit/b633b8d98e9946662af83fa538c2328c02d75123))
* **deps:** update dependency @typescript-eslint/parser to v6.12.0 ([91d19fc](https://github.com/zhensherlock/watermark-js-plus/commit/91d19fc92a96d1feec2234b2168a6784f522f3b3))
* **deps:** update dependency core-js to v3.33.3 ([e0cfada](https://github.com/zhensherlock/watermark-js-plus/commit/e0cfada9efa50d5824306f993873d99c825945ef))
* **deps:** update dependency typescript to v5.3.2 ([19e2d2a](https://github.com/zhensherlock/watermark-js-plus/commit/19e2d2aa1fe2fc5c55d526f519f49248c645ef14))
* **deps:** update dependency vitepress to v1.0.0-rc.29 ([59232b7](https://github.com/zhensherlock/watermark-js-plus/commit/59232b7445a0433b44b68b74041db6f88638ced5))
* update commitlint monorepo to v18.4.3 ([#236](https://github.com/zhensherlock/watermark-js-plus/issues/236)) ([55417ef](https://github.com/zhensherlock/watermark-js-plus/commit/55417ef7358a08bce94cf2e4df039ddd9954dca8))
* update dependency @babel/plugin-transform-runtime to v7.23.4 ([#235](https://github.com/zhensherlock/watermark-js-plus/issues/235)) ([18b6e48](https://github.com/zhensherlock/watermark-js-plus/commit/18b6e48acc20af9394eb96c970f488ba9b63fd4a))
* update dependency @types/markdown-it to v13.0.7 ([#234](https://github.com/zhensherlock/watermark-js-plus/issues/234)) ([a88489d](https://github.com/zhensherlock/watermark-js-plus/commit/a88489d90a0c58b8731f9fa4610908aec6ecf0d9))
* update dependency @typescript-eslint/parser to v6.12.0 ([#232](https://github.com/zhensherlock/watermark-js-plus/issues/232)) ([2440590](https://github.com/zhensherlock/watermark-js-plus/commit/2440590c3ba3ddfa22b5455e27a4b35ff27b39df))
* update dependency core-js to v3.33.3 ([#233](https://github.com/zhensherlock/watermark-js-plus/issues/233)) ([edcb182](https://github.com/zhensherlock/watermark-js-plus/commit/edcb182be9f3df8d63c2773472f8c46edbcd7756))
* update dependency typescript to v5.3.2 ([#231](https://github.com/zhensherlock/watermark-js-plus/issues/231)) ([0804956](https://github.com/zhensherlock/watermark-js-plus/commit/080495642a7d7e8b35c0161cc9bce0f9f3192ae4))



## [1.3.21](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.20...v1.3.21) (2023-11-19)


### 🎫 Chores | 其他更新

* **deps:** update commitlint monorepo to v18.4.2 ([b4db3f8](https://github.com/zhensherlock/watermark-js-plus/commit/b4db3f8b6eca24d5818c2bb2e9ad0ead49941be5))
* **deps:** update dependency eslint to v8.54.0 ([93f95ec](https://github.com/zhensherlock/watermark-js-plus/commit/93f95ec776c42f75729e54f3ad977c0e7d989fa4))
* **deps:** update dependency vitepress to v1.0.0-rc.28 ([c7850c1](https://github.com/zhensherlock/watermark-js-plus/commit/c7850c1c00027358e14b682290856a9e0e2cdd43))
* update commitlint monorepo to v18.4.2 ([#221](https://github.com/zhensherlock/watermark-js-plus/issues/221)) ([05b3497](https://github.com/zhensherlock/watermark-js-plus/commit/05b3497e67cb0eb801f3b51929e4688b8f5b56e7))
* update dependency eslint to v8.54.0 ([#219](https://github.com/zhensherlock/watermark-js-plus/issues/219)) ([385c2c7](https://github.com/zhensherlock/watermark-js-plus/commit/385c2c7b711da445abd96b89d185494348b4744c))



## [1.3.20](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.19...v1.3.20) (2023-11-15)


### 🎫 Chores | 其他更新

* **deps:** update dependency @commitlint/cli to v18.4.1 ([cf6294c](https://github.com/zhensherlock/watermark-js-plus/commit/cf6294cd826c942bb1a650c51d7e81e6c413c03a))
* **deps:** update dependency @typescript-eslint/parser to v6.11.0 ([44856dc](https://github.com/zhensherlock/watermark-js-plus/commit/44856dc7226c74c0a2cde21c712d88078a10620f))
* **deps:** update dependency lint-staged to v15.1.0 ([0ddd824](https://github.com/zhensherlock/watermark-js-plus/commit/0ddd8243fafbbaa31ae787852bc8a20788072b4e))
* update dependency @commitlint/cli to v18.4.1 ([#215](https://github.com/zhensherlock/watermark-js-plus/issues/215)) ([aaf2f18](https://github.com/zhensherlock/watermark-js-plus/commit/aaf2f1806df27a63bfa6968a4270d0e704c5adfb))
* update dependency @typescript-eslint/parser to v6.11.0 ([#214](https://github.com/zhensherlock/watermark-js-plus/issues/214)) ([2125f6b](https://github.com/zhensherlock/watermark-js-plus/commit/2125f6bd741d938040e5fcd5b52656060fa16060))
* update dependency lint-staged to v15.1.0 ([#213](https://github.com/zhensherlock/watermark-js-plus/issues/213)) ([25e8d9d](https://github.com/zhensherlock/watermark-js-plus/commit/25e8d9df4674c8eb9de4a24dbc057add0c981304))



## [1.3.19](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.18...v1.3.19) (2023-11-11)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.23.3 ([979e500](https://github.com/zhensherlock/watermark-js-plus/commit/979e500a73328a2fd00b729d6d4ae85f8a480f8b))
* **deps:** update commitlint monorepo to v18.4.0 ([e994d12](https://github.com/zhensherlock/watermark-js-plus/commit/e994d121b065a5b20ee18187a2b82ce1978aa0aa))
* **deps:** update dependency @types/markdown-it to v13.0.6 ([2c94c20](https://github.com/zhensherlock/watermark-js-plus/commit/2c94c20c96e266df5ae76797c57efe500860398d))
* **deps:** update dependency @typescript-eslint/parser to v6.10.0 ([888778a](https://github.com/zhensherlock/watermark-js-plus/commit/888778aad657bd5e9e25c8f457094186d8b3f9c3))
* **deps:** update dependency element-plus to v2.4.2 ([c679924](https://github.com/zhensherlock/watermark-js-plus/commit/c6799242a7788e8b9e2b3545e3965701d7f1cb25))
* **deps:** update dependency eslint to v8.53.0 ([319a915](https://github.com/zhensherlock/watermark-js-plus/commit/319a9152ca785d02a840ccf7cf82e5a707316f1c))
* **deps:** update dependency vitepress to v1.0.0-rc.25 ([71ea798](https://github.com/zhensherlock/watermark-js-plus/commit/71ea7981a1f70be08bc25b368f9ffe114d945842))
* **deps:** update dependency vue to v3.3.8 ([dae1925](https://github.com/zhensherlock/watermark-js-plus/commit/dae1925da03555326f91cb01b398dc015ef5185c))
* update babel monorepo to v7.23.3 ([#208](https://github.com/zhensherlock/watermark-js-plus/issues/208)) ([8a10ef0](https://github.com/zhensherlock/watermark-js-plus/commit/8a10ef032b4224656014adfe9f2f4856d8f1290f))
* update commitlint monorepo to v18.4.0 ([#206](https://github.com/zhensherlock/watermark-js-plus/issues/206)) ([732fe4c](https://github.com/zhensherlock/watermark-js-plus/commit/732fe4c135abac4c8c25edc4cd97f80370cc3151))
* update dependency @types/markdown-it to v13.0.6 ([#207](https://github.com/zhensherlock/watermark-js-plus/issues/207)) ([8f6b086](https://github.com/zhensherlock/watermark-js-plus/commit/8f6b086e3854096e96cef7326c83aeb5b5e94690))



## [1.3.18](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.17...v1.3.18) (2023-11-07)


### 🎫 Chores | 其他更新

* update dependency @typescript-eslint/parser to v6.10.0 ([#199](https://github.com/zhensherlock/watermark-js-plus/issues/199)) ([b2af10e](https://github.com/zhensherlock/watermark-js-plus/commit/b2af10ecbe484a57a83485db17d8bf17243bdc1e))
* update dependency element-plus to v2.4.2 ([#202](https://github.com/zhensherlock/watermark-js-plus/issues/202)) ([e1ae3b9](https://github.com/zhensherlock/watermark-js-plus/commit/e1ae3b9475dcf92038006caabcfffe4dd928ed49))
* update dependency eslint to v8.53.0 ([#198](https://github.com/zhensherlock/watermark-js-plus/issues/198)) ([1195571](https://github.com/zhensherlock/watermark-js-plus/commit/1195571abc9a5ac9aaf3a1e931cd669dd17199de))
* update dependency vitepress to v1.0.0-rc.25 ([#201](https://github.com/zhensherlock/watermark-js-plus/issues/201)) ([fbd72bb](https://github.com/zhensherlock/watermark-js-plus/commit/fbd72bbc2d623c5868e8fd4c410110944913ae97))
* update dependency vue to v3.3.8 ([#200](https://github.com/zhensherlock/watermark-js-plus/issues/200)) ([0af57d5](https://github.com/zhensherlock/watermark-js-plus/commit/0af57d5a221c03d4ba5f44af15d71b845198ee51))


### 🐛 Bug Fixes | Bug 修复

* decode blind watermark does not support dark mode ([#195](https://github.com/zhensherlock/watermark-js-plus/issues/195)) ([efc73a1](https://github.com/zhensherlock/watermark-js-plus/commit/efc73a15cdea8c9a03f0c48c48f34a58ab957095))



## [1.3.17](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.16...v1.3.17) (2023-11-03)


### 🎫 Chores | 其他更新

* **deps:** update dependency @typescript-eslint/parser to v6.9.1 ([a75d968](https://github.com/zhensherlock/watermark-js-plus/commit/a75d968efd6db3127873eba11f33a2932d250eae))
* **deps:** update dependency core-js to v3.33.2 ([81f7da9](https://github.com/zhensherlock/watermark-js-plus/commit/81f7da9e07c3d1231d0cd412ee342d9a83fd010b))
* **deps:** update dependency terser to v5.24.0 ([72c74c5](https://github.com/zhensherlock/watermark-js-plus/commit/72c74c54cbcf72945557d7774c654f171173740c))
* update dependency @typescript-eslint/parser to v6.9.1 ([#191](https://github.com/zhensherlock/watermark-js-plus/issues/191)) ([4566c82](https://github.com/zhensherlock/watermark-js-plus/commit/4566c827d72a93de83146464e0e215b4715f7691))
* update dependency core-js to v3.33.2 ([#190](https://github.com/zhensherlock/watermark-js-plus/issues/190)) ([c3a73ac](https://github.com/zhensherlock/watermark-js-plus/commit/c3a73ac010fed605f54211945cdc2c301b7c2916))
* update dependency terser to v5.24.0 ([#189](https://github.com/zhensherlock/watermark-js-plus/issues/189)) ([56db14c](https://github.com/zhensherlock/watermark-js-plus/commit/56db14cf075ca1e8df912e771e0efea1876afcf4))



## [1.3.16](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.15...v1.3.16) (2023-10-30)


### 🎫 Chores | 其他更新

* **deps:** update dependency @commitlint/cli to v18.2.0 ([060625a](https://github.com/zhensherlock/watermark-js-plus/commit/060625a92c28e7d222fd449288a62743462b4af1))
* **deps:** update dependency @rollup/plugin-replace to v5.0.5 ([9a13852](https://github.com/zhensherlock/watermark-js-plus/commit/9a13852ce7b106a73de134272b13a78fe139ff6b))
* **deps:** update dependency @vue/theme to v2.2.5 ([e18cae9](https://github.com/zhensherlock/watermark-js-plus/commit/e18cae9c37b240eb2fb2829ff13596df011d3cac))
* update dependency @commitlint/cli to v18.2.0 ([#183](https://github.com/zhensherlock/watermark-js-plus/issues/183)) ([ed6630a](https://github.com/zhensherlock/watermark-js-plus/commit/ed6630ab95d403ee29f4240e0a204ee52dd7debb))
* update dependency @rollup/plugin-replace to v5.0.5 ([#185](https://github.com/zhensherlock/watermark-js-plus/issues/185)) ([bc50698](https://github.com/zhensherlock/watermark-js-plus/commit/bc50698d283c0d09dc3511275715169a8eb68c0d))
* update dependency @vue/theme to v2.2.5 ([#84](https://github.com/zhensherlock/watermark-js-plus/issues/84)) ([2564e14](https://github.com/zhensherlock/watermark-js-plus/commit/2564e14c3e9386248d88eb87c09f407da2577bd5))



## [1.3.15](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.14...v1.3.15) (2023-10-26)


### 🎫 Chores | 其他更新

* **deps:** update actions/setup-node action to v4 ([191c8d6](https://github.com/zhensherlock/watermark-js-plus/commit/191c8d6c6ff380c9fc77d0d17b9a5ea8e2ae81ae))
* **deps:** update commitlint monorepo to v18.1.0 ([b8867f4](https://github.com/zhensherlock/watermark-js-plus/commit/b8867f4f5a3a089fc685b4319d9862b286d45d80))
* **deps:** update dependency @types/markdown-it to v13.0.5 ([6b8c78c](https://github.com/zhensherlock/watermark-js-plus/commit/6b8c78cacbffde709571e26843442ac23526e372))
* **deps:** update dependency @typescript-eslint/parser to v6.9.0 ([17a6939](https://github.com/zhensherlock/watermark-js-plus/commit/17a69398530f7d0839fe2401f363d82248a0953b))
* **deps:** update dependency eslint-plugin-import to v2.29.0 ([7fd11b3](https://github.com/zhensherlock/watermark-js-plus/commit/7fd11b3edd361b12bcc87f7a3342c943b9f554a0))
* **deps:** update dependency vitepress to v1.0.0-rc.24 ([ff9652f](https://github.com/zhensherlock/watermark-js-plus/commit/ff9652f87503d6f57219e1c5bd309c3f3d63d820))
* **deps:** update dependency vue to v3.3.7 ([78a5a65](https://github.com/zhensherlock/watermark-js-plus/commit/78a5a652a6336e3fcf5789b19b7cc4ad23780872))
* update commitlint monorepo to v18.1.0 ([#177](https://github.com/zhensherlock/watermark-js-plus/issues/177)) ([e93bf55](https://github.com/zhensherlock/watermark-js-plus/commit/e93bf557934eac5468deb390665b96da8b9bf7fb))
* update dependency @types/markdown-it to v13.0.5 ([#179](https://github.com/zhensherlock/watermark-js-plus/issues/179)) ([d0a88ed](https://github.com/zhensherlock/watermark-js-plus/commit/d0a88ed043f7b1ff7ea7503a6f90e179d3528cf8))
* update dependency @typescript-eslint/parser to v6.9.0 ([387552e](https://github.com/zhensherlock/watermark-js-plus/commit/387552e4767deb30cbcdbf551b68b4add92b9b77))
* update dependency eslint-plugin-import to v2.29.0 ([95d8563](https://github.com/zhensherlock/watermark-js-plus/commit/95d856390c58602e4ed63f49483c42c9aac32602))
* update dependency rollup to v4.1.4 ([443baa7](https://github.com/zhensherlock/watermark-js-plus/commit/443baa79b3d50e98dacfc3f7577d591f676054a2))
* update dependency vue to v3.3.7 ([#178](https://github.com/zhensherlock/watermark-js-plus/issues/178)) ([13df3b4](https://github.com/zhensherlock/watermark-js-plus/commit/13df3b4d4aca43e6b54b31ee6f8bb6dc113e1ca2))



## [1.3.14](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.13...v1.3.14) (2023-10-21)


### 🎫 Chores | 其他更新

* **deps:** update commitlint monorepo to v17.8.1 ([ece2e37](https://github.com/zhensherlock/watermark-js-plus/commit/ece2e3738a4ad018b5fb9f0b190535b248d23699))
* **deps:** update commitlint monorepo to v18 ([6c12217](https://github.com/zhensherlock/watermark-js-plus/commit/6c122176c055dcc97c87656c2a146f282362df9f))
* **deps:** update dependency @types/markdown-it to v13.0.4 ([7d4d487](https://github.com/zhensherlock/watermark-js-plus/commit/7d4d48787e73c2ae394f8ceb3baf1c79ad5581fc))
* **deps:** update dependency concurrently to v8.2.2 ([d24e2f4](https://github.com/zhensherlock/watermark-js-plus/commit/d24e2f48b30caf8fe9c41bba9ee803c5567c7cc8))
* **deps:** update dependency core-js to v3.33.1 ([5a22ff2](https://github.com/zhensherlock/watermark-js-plus/commit/5a22ff22780f0f40ca6d3c77c9db1670dd704b06))
* **deps:** update dependency element-plus to v2.4.1 ([1d43407](https://github.com/zhensherlock/watermark-js-plus/commit/1d43407b001b60409e628150cb80d5307e8ee933))
* **deps:** update dependency eslint to v8.52.0 ([d49c7a5](https://github.com/zhensherlock/watermark-js-plus/commit/d49c7a59f52015b90beaa499702bce29d0225d93))
* **deps:** update dependency lint-staged to v15.0.2 ([ac3e3ee](https://github.com/zhensherlock/watermark-js-plus/commit/ac3e3ee40a43890c831d52c11d49d61df7fc8ec4))
* **deps:** update dependency vue to v3.3.6 ([147d086](https://github.com/zhensherlock/watermark-js-plus/commit/147d086e4f1a1b9aaafe87465ae69283e768d1fa))
* update dependency @types/markdown-it to v13.0.4 ([#169](https://github.com/zhensherlock/watermark-js-plus/issues/169)) ([a38fbc7](https://github.com/zhensherlock/watermark-js-plus/commit/a38fbc79ea13b087457845bbe3f77700133c97ff))
* update dependency concurrently to v8.2.2 ([#168](https://github.com/zhensherlock/watermark-js-plus/issues/168)) ([abad478](https://github.com/zhensherlock/watermark-js-plus/commit/abad478c7458dfb0b1472bd0c17730af29fa922a))
* update dependency core-js to v3.33.1 ([#167](https://github.com/zhensherlock/watermark-js-plus/issues/167)) ([082aac9](https://github.com/zhensherlock/watermark-js-plus/commit/082aac952e0fb1f9741cef6851efd2fa9a7e799f))
* update dependency element-plus to v2.4.1 ([#166](https://github.com/zhensherlock/watermark-js-plus/issues/166)) ([f4bde14](https://github.com/zhensherlock/watermark-js-plus/commit/f4bde1434b503d61a91990f95455c169d5f2bf81))
* update dependency eslint to v8.52.0 ([#163](https://github.com/zhensherlock/watermark-js-plus/issues/163)) ([0ca0076](https://github.com/zhensherlock/watermark-js-plus/commit/0ca00766e7d33df4c9df530b50de3c521203a684))
* update dependency lint-staged to v15.0.2 ([#165](https://github.com/zhensherlock/watermark-js-plus/issues/165)) ([7dc793f](https://github.com/zhensherlock/watermark-js-plus/commit/7dc793f927fee3c214d1b817e26f8f5eb9c4a078))
* update dependency vue to v3.3.6 ([#164](https://github.com/zhensherlock/watermark-js-plus/issues/164)) ([602eb2d](https://github.com/zhensherlock/watermark-js-plus/commit/602eb2dc0517f7d28c20f81be0421f3df4375a5b))



## [1.3.13](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.12...v1.3.13) (2023-10-18)


### 🎫 Chores | 其他更新

* **deps:** update dependency lint-staged to v15 ([7a7bfcf](https://github.com/zhensherlock/watermark-js-plus/commit/7a7bfcfeaa44c210e8554875341ef127ba3155fc))
* **deps:** update dependency vitepress to v1.0.0-rc.22 ([3cab947](https://github.com/zhensherlock/watermark-js-plus/commit/3cab947ad0641d8983412a69a0c5beea7e5ae394))
* update commitlint monorepo to v17.8.0 ([#149](https://github.com/zhensherlock/watermark-js-plus/issues/149)) ([c3f6abe](https://github.com/zhensherlock/watermark-js-plus/commit/c3f6abecb211ad04bf2d199fc6ed576ab64e50b1))
* update dependency @rollup/plugin-commonjs to v25.0.7 ([#152](https://github.com/zhensherlock/watermark-js-plus/issues/152)) ([30641e2](https://github.com/zhensherlock/watermark-js-plus/commit/30641e2ca3c1cbcf1d8768ee3e55d8e8e9b68410))
* update dependency @rollup/plugin-replace to v5.0.4 ([#151](https://github.com/zhensherlock/watermark-js-plus/issues/151)) ([4003367](https://github.com/zhensherlock/watermark-js-plus/commit/4003367f9070837571ab3e218e223e05de5d24e1))
* update dependency @rollup/plugin-strip to v3.0.4 ([#150](https://github.com/zhensherlock/watermark-js-plus/issues/150)) ([00b0253](https://github.com/zhensherlock/watermark-js-plus/commit/00b0253582ee7788588bce5a5bffe2d73f4b11f3))
* update dependency @typescript-eslint/parser to v6.8.0 ([#147](https://github.com/zhensherlock/watermark-js-plus/issues/147)) ([b00e505](https://github.com/zhensherlock/watermark-js-plus/commit/b00e505239304f6be8bb0592bb7348e8e00bd21b))
* update dependency lint-staged to v15.0.1 ([#153](https://github.com/zhensherlock/watermark-js-plus/issues/153)) ([43d6970](https://github.com/zhensherlock/watermark-js-plus/commit/43d69704b6b293b7e45a98ca82f2e0064b43df3a))
* update dependency terser to v5.22.0 ([#148](https://github.com/zhensherlock/watermark-js-plus/issues/148)) ([6d5b1f1](https://github.com/zhensherlock/watermark-js-plus/commit/6d5b1f172798f372f6a4bd4f318022545bd874bf))



## [1.3.12](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.11...v1.3.12) (2023-10-14)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.23.2 ([1ebf8c4](https://github.com/zhensherlock/watermark-js-plus/commit/1ebf8c4396eaa428c38c8081b9a24e5064c04f90))
* **deps:** update dependency element-plus to v2.4.0 ([a7a156f](https://github.com/zhensherlock/watermark-js-plus/commit/a7a156fd5f389a50b8b21d45c01ab2eb9f4bc0dd))
* **deps:** update dependency pinia to v2.1.7 ([2ce6d54](https://github.com/zhensherlock/watermark-js-plus/commit/2ce6d540cc617107ac96e3360d07c6a2788e498d))
* **deps:** update dependency vitepress to v1.0.0-rc.21 ([4b96534](https://github.com/zhensherlock/watermark-js-plus/commit/4b965345f4a940f5ec11182c69c11d10ce87d680))
* update babel monorepo to v7.23.2 ([#136](https://github.com/zhensherlock/watermark-js-plus/issues/136)) ([bd23a4e](https://github.com/zhensherlock/watermark-js-plus/commit/bd23a4e9dad549b300c03a00047e3762183fc49e))
* update dependency element-plus to v2.4.0 ([#133](https://github.com/zhensherlock/watermark-js-plus/issues/133)) ([a134a00](https://github.com/zhensherlock/watermark-js-plus/commit/a134a00ce3d222940c3123c441d73b81fd6db886))
* update dependency pinia to v2.1.7 ([#135](https://github.com/zhensherlock/watermark-js-plus/issues/135)) ([4b821bf](https://github.com/zhensherlock/watermark-js-plus/commit/4b821bf86f7b566cbe1ed27488c3bd26515c94dc))
* update dependency vitepress to v1.0.0-rc.21 ([#134](https://github.com/zhensherlock/watermark-js-plus/issues/134)) ([4f2cba8](https://github.com/zhensherlock/watermark-js-plus/commit/4f2cba8c04295815ac99f748690f02c195b50c23))


### 🐛 Bug Fixes | Bug 修复

* compile failure ([115c6ec](https://github.com/zhensherlock/watermark-js-plus/commit/115c6ece154255f78b9f0b7945226a7f56c35bb1))



## [1.3.11](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.10...v1.3.11) (2023-10-10)


### 🎫 Chores | 其他更新

* **deps:** update dependency @rollup/plugin-babel to v6.0.4 ([69bc33f](https://github.com/zhensherlock/watermark-js-plus/commit/69bc33f67baa7b296135ff679e585dfa58b2e35e))
* **deps:** update dependency @rollup/plugin-commonjs to v25.0.5 ([cc3707f](https://github.com/zhensherlock/watermark-js-plus/commit/cc3707fc755527898305459349e95c9980dd791a))
* **deps:** update dependency @rollup/plugin-eslint to v9.0.5 ([15c10a2](https://github.com/zhensherlock/watermark-js-plus/commit/15c10a25a3bc67a2b3b68c2269e589ddc0ea4389))
* **deps:** update dependency @rollup/plugin-node-resolve to v15.2.3 ([12cc16f](https://github.com/zhensherlock/watermark-js-plus/commit/12cc16f80ae7b4c47aba221fe5eca9f524bc415d))
* **deps:** update dependency @typescript-eslint/parser to v6.7.5 ([628f43a](https://github.com/zhensherlock/watermark-js-plus/commit/628f43aa8b491384f3a42d3732c4632ee3bbf3ed))
* **deps:** update dependency eslint to v8.51.0 ([10bcfe2](https://github.com/zhensherlock/watermark-js-plus/commit/10bcfe2f73b90fbd1c71b082409f90236eb3cd3b))
* **deps:** update dependency rollup-plugin-sass to v1.12.21 ([6b1654c](https://github.com/zhensherlock/watermark-js-plus/commit/6b1654c15c3672cc7b5b602c1db8879a088491e1))
* update dependency @rollup/plugin-babel to v6.0.4 ([#122](https://github.com/zhensherlock/watermark-js-plus/issues/122)) ([73e1014](https://github.com/zhensherlock/watermark-js-plus/commit/73e10142c9100a243eaf2eade8d4630d3c13228f))
* update dependency @rollup/plugin-commonjs to v25.0.5 ([#123](https://github.com/zhensherlock/watermark-js-plus/issues/123)) ([7dd1213](https://github.com/zhensherlock/watermark-js-plus/commit/7dd1213378f94d99b0afbeef55e9dc93924fda54))
* update dependency @rollup/plugin-eslint to v9.0.5 ([#124](https://github.com/zhensherlock/watermark-js-plus/issues/124)) ([1540f4f](https://github.com/zhensherlock/watermark-js-plus/commit/1540f4f21838ec6718a9ea1f82a29c9aa5886095))
* update dependency @rollup/plugin-node-resolve to v15.2.3 ([#125](https://github.com/zhensherlock/watermark-js-plus/issues/125)) ([ed7da9c](https://github.com/zhensherlock/watermark-js-plus/commit/ed7da9ce57eedf087d1378d152195e80747be8d2))
* update dependency @typescript-eslint/parser to v6.7.5 ([#126](https://github.com/zhensherlock/watermark-js-plus/issues/126)) ([26790e7](https://github.com/zhensherlock/watermark-js-plus/commit/26790e73d3f5e0472221e07497267921812d485e))
* update dependency eslint to v8.51.0 ([#128](https://github.com/zhensherlock/watermark-js-plus/issues/128)) ([63835e3](https://github.com/zhensherlock/watermark-js-plus/commit/63835e375cfabaf2cd77a5e2a77c7a8bb3461a89))
* update dependency rollup-plugin-sass to v1.12.21 ([#127](https://github.com/zhensherlock/watermark-js-plus/issues/127)) ([f56d649](https://github.com/zhensherlock/watermark-js-plus/commit/f56d6499ed8e3cb35cf125f640111ac890399e2b))



## [1.3.10](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.9...v1.3.10) (2023-10-06)


### 🎫 Chores | 其他更新

* **deps:** update dependency @rollup/plugin-replace to v5.0.3 ([b227fdb](https://github.com/zhensherlock/watermark-js-plus/commit/b227fdbc0cdd389dd5216aca58d79de954880d47))
* **deps:** update dependency @rollup/plugin-strip to v3.0.3 ([d532eb6](https://github.com/zhensherlock/watermark-js-plus/commit/d532eb6f30c6307fd55d524cdc2de0f03ff6b4fc))
* **deps:** update dependency @rollup/plugin-terser to v0.4.4 ([04d084a](https://github.com/zhensherlock/watermark-js-plus/commit/04d084aa581a74e99f9cf6740d62df084b193c18))
* **deps:** update dependency @rollup/plugin-typescript to v11.1.5 ([1578255](https://github.com/zhensherlock/watermark-js-plus/commit/1578255b8d664ee93f9be9d7a45743351aca68f9))
* **deps:** update dependency @typescript-eslint/parser to v6.7.4 ([3d99647](https://github.com/zhensherlock/watermark-js-plus/commit/3d99647ceae29ded07f5c59eaf9d90b8cfa25960))
* **deps:** update dependency core-js to v3.33.0 ([122ce72](https://github.com/zhensherlock/watermark-js-plus/commit/122ce729d8b839cdefe9db8bb7791736c0746291))
* **deps:** update dependency terser to v5.21.0 ([d5188f0](https://github.com/zhensherlock/watermark-js-plus/commit/d5188f0cc0acb233a9d33a199371e5d00c505516))
* update dependency @rollup/plugin-replace to v5.0.3 ([#113](https://github.com/zhensherlock/watermark-js-plus/issues/113)) ([5313615](https://github.com/zhensherlock/watermark-js-plus/commit/5313615d0d3f6bb699a04dfce39f28e6f0ff12d7))
* update dependency @rollup/plugin-strip to v3.0.3 ([#112](https://github.com/zhensherlock/watermark-js-plus/issues/112)) ([17b066a](https://github.com/zhensherlock/watermark-js-plus/commit/17b066a23aff124ff36de66f76f675aed4fe420e))
* update dependency @rollup/plugin-typescript to v11.1.5 ([#116](https://github.com/zhensherlock/watermark-js-plus/issues/116)) ([67b6f8d](https://github.com/zhensherlock/watermark-js-plus/commit/67b6f8d72c06a133d55e09f77eafbaeb70325369))
* update dependency @typescript-eslint/parser to v6.7.4 ([#110](https://github.com/zhensherlock/watermark-js-plus/issues/110)) ([7e1f97a](https://github.com/zhensherlock/watermark-js-plus/commit/7e1f97ad8e4a107d9276884a73c4ca968ff92d74))
* update dependency core-js to v3.33.0 ([#109](https://github.com/zhensherlock/watermark-js-plus/issues/109)) ([f307604](https://github.com/zhensherlock/watermark-js-plus/commit/f30760465956f81803a7e756b0084d479a55d017))
* update dependency terser to v5.21.0 ([#108](https://github.com/zhensherlock/watermark-js-plus/issues/108)) ([c8f90f7](https://github.com/zhensherlock/watermark-js-plus/commit/c8f90f795b106ec8c31b9e6537fd82c36e39d2b0))



## [1.3.9](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.8...v1.3.9) (2023-10-01)


### 🎫 Chores | 其他更新

* **deps:** update dependency @commitlint/cli to v17.7.2 ([88e297a](https://github.com/zhensherlock/watermark-js-plus/commit/88e297a0181715e87d20f648ae1cc0881f7ddf8e))
* **deps:** update dependency @typescript-eslint/parser to v6.7.3 ([9a9787e](https://github.com/zhensherlock/watermark-js-plus/commit/9a9787eae9433c9dad50a65ec73661bec2506b24))
* **deps:** update dependency markdown-it to v13.0.2 ([5354921](https://github.com/zhensherlock/watermark-js-plus/commit/53549219337c3483f75846b258d5d2720b2eba4f))
* **deps:** update dependency rollup to v3.29.4 ([8ba73c8](https://github.com/zhensherlock/watermark-js-plus/commit/8ba73c86e064795830210ecc6a6f77522b6d44ef))
* update dependency @commitlint/cli to v17.7.2 ([#97](https://github.com/zhensherlock/watermark-js-plus/issues/97)) ([b5ed88e](https://github.com/zhensherlock/watermark-js-plus/commit/b5ed88e7f90e0bdff624f15b69fda21e06c3603c))
* update dependency @typescript-eslint/parser to v6.7.3 ([#96](https://github.com/zhensherlock/watermark-js-plus/issues/96)) ([fb77d48](https://github.com/zhensherlock/watermark-js-plus/commit/fb77d48eb2ea40cd23ea838294054dbc7bd6451b))
* update dependency markdown-it to v13.0.2 (markdown-it, @types/markdown-it) ([#95](https://github.com/zhensherlock/watermark-js-plus/issues/95)) ([e65f3cb](https://github.com/zhensherlock/watermark-js-plus/commit/e65f3cb96b57d62b3330bdaf2ddfb0b1c91f728d))
* update dependency rollup to v3.29.4 ([#94](https://github.com/zhensherlock/watermark-js-plus/issues/94)) ([54bd1db](https://github.com/zhensherlock/watermark-js-plus/commit/54bd1db36dffc56a277359cc1edf03f606ff53a7))



## [1.3.8](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.7...v1.3.8) (2023-09-28)


### 🎫 Chores | 其他更新

* **deps:** update dependency @babel/core to v7.23.0 ([7e6f31f](https://github.com/zhensherlock/watermark-js-plus/commit/7e6f31feecd731ea22a146703225bc92495904d8))
* **deps:** update dependency @rollup/plugin-typescript to v11.1.4 ([62ac8c2](https://github.com/zhensherlock/watermark-js-plus/commit/62ac8c27f7e2cc70a05dede88713500333199951))
* **deps:** update dependency rimraf to v5.0.5 ([b5646b9](https://github.com/zhensherlock/watermark-js-plus/commit/b5646b9094fb7b75d22e5a9946472c0c6deca5b8))
* **deps:** update dependency rollup to v3.29.3 ([84fd561](https://github.com/zhensherlock/watermark-js-plus/commit/84fd561507bb2ff5ed140aab3212e870172be937))
* **deps:** update dependency vitepress to v1.0.0-rc.20 ([544e8c7](https://github.com/zhensherlock/watermark-js-plus/commit/544e8c7bb7a28a7e00b3519a423f8260c199453b))
* update dependency @babel/core to v7.23.0 ([#87](https://github.com/zhensherlock/watermark-js-plus/issues/87)) ([5f63ffa](https://github.com/zhensherlock/watermark-js-plus/commit/5f63ffacde261fc9ec2c8c1093afd4a4895af87d))
* update dependency @rollup/plugin-typescript to v11.1.4 ([#91](https://github.com/zhensherlock/watermark-js-plus/issues/91)) ([75217e1](https://github.com/zhensherlock/watermark-js-plus/commit/75217e154a724ba8cde4aad85204af97d9216df9))
* update dependency rimraf to v5.0.5 ([#90](https://github.com/zhensherlock/watermark-js-plus/issues/90)) ([41e2636](https://github.com/zhensherlock/watermark-js-plus/commit/41e2636398307af0b450a7ecbbfe435d19303b17))
* update dependency rollup to v3.29.3 ([#89](https://github.com/zhensherlock/watermark-js-plus/issues/89)) ([4eec942](https://github.com/zhensherlock/watermark-js-plus/commit/4eec9424712429c59affa605b4affcfc7cd2f54b))
* update dependency vitepress to v1.0.0-rc.20 ([#88](https://github.com/zhensherlock/watermark-js-plus/issues/88)) ([8625155](https://github.com/zhensherlock/watermark-js-plus/commit/86251550505cd3f922348e737fa95908d37b75e4))



## [1.3.7](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.6...v1.3.7) (2023-09-23)


### 🎫 Chores | 其他更新

* **deps:** update dependency autoprefixer to v10.4.16 ([4432e58](https://github.com/zhensherlock/watermark-js-plus/commit/4432e588d3d0f7b86a459c660e9a0186021e86e7))
* **deps:** update dependency eslint to v8.50.0 ([1460ed0](https://github.com/zhensherlock/watermark-js-plus/commit/1460ed05e3e86b4b25499403603152e4b4e227a6))
* update dependency autoprefixer to v10.4.16 ([#79](https://github.com/zhensherlock/watermark-js-plus/issues/79)) ([d320d2e](https://github.com/zhensherlock/watermark-js-plus/commit/d320d2e0cce9f212156d275c2b5b378030a815ea))
* update dependency eslint to v8.50.0 ([#78](https://github.com/zhensherlock/watermark-js-plus/issues/78)) ([fa66778](https://github.com/zhensherlock/watermark-js-plus/commit/fa6677863db64cdcd95cacea197f925a62f29683))



## [1.3.6](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.5...v1.3.6) (2023-09-21)


### 🎫 Chores | 其他更新

* **deps:** update dependency terser to v5.20.0 ([308fbaf](https://github.com/zhensherlock/watermark-js-plus/commit/308fbafb97f4ac542d19381c8c42f38c271b0b3a))
* update dependency terser to v5.20.0 ([#76](https://github.com/zhensherlock/watermark-js-plus/issues/76)) ([3a22519](https://github.com/zhensherlock/watermark-js-plus/commit/3a22519a10899411cc720bcbd9b3a26e8829510f))



## [1.3.5](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.4...v1.3.5) (2023-09-19)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.22.20 ([9152356](https://github.com/zhensherlock/watermark-js-plus/commit/915235623a4b86733bb51848f7e4ea529955dfbc))
* **deps:** update dependency @typescript-eslint/parser to v6.7.2 ([4d791a4](https://github.com/zhensherlock/watermark-js-plus/commit/4d791a46c9c11415ed8b9563642a093e1b46bad2))
* **deps:** update dependency vitepress to v1.0.0-rc.14 ([4f80bf9](https://github.com/zhensherlock/watermark-js-plus/commit/4f80bf9fd048a0f3e252d7373fa62914968857e6))
* update babel monorepo to v7.22.20 (@babel/core, @babel/preset-env) ([#70](https://github.com/zhensherlock/watermark-js-plus/issues/70)) ([ce5be97](https://github.com/zhensherlock/watermark-js-plus/commit/ce5be970a0ce5ea78751c1e33fe6ea43d3c9c472))
* update dependency @typescript-eslint/parser to v6.7.2 ([#71](https://github.com/zhensherlock/watermark-js-plus/issues/71)) ([e0ebb6d](https://github.com/zhensherlock/watermark-js-plus/commit/e0ebb6d1ab10d5221327e2109ae8a15f318a9b90))
* update dependency vitepress to v1.0.0-rc.14 ([#72](https://github.com/zhensherlock/watermark-js-plus/issues/72)) ([8240c6e](https://github.com/zhensherlock/watermark-js-plus/commit/8240c6e0e3c07347e91f8e33c60bcb1641a04b3f))



## [1.3.4](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.3...v1.3.4) (2023-09-16)


### 🎫 Chores | 其他更新

* **deps:** update dependency @babel/core to v7.22.19 ([29671fd](https://github.com/zhensherlock/watermark-js-plus/commit/29671fd2d0a3cffa4cd840018f47d018cb5e45c7))
* **deps:** update dependency element-plus to v2.3.14 ([7f4b444](https://github.com/zhensherlock/watermark-js-plus/commit/7f4b44459ebb825e3ba30d588ecd88d70a581eee))
* **deps:** update dependency rollup to v3.29.2 ([de0bb24](https://github.com/zhensherlock/watermark-js-plus/commit/de0bb249d1bbe9e9c1cb937e64302462c6031950))
* **deps:** update dependency vitepress to v1.0.0-rc.13 ([3f45a74](https://github.com/zhensherlock/watermark-js-plus/commit/3f45a74ae9b57acee1aa018d1817bf60a11e09c8))
* update dependency @babel/core to v7.22.19 ([#66](https://github.com/zhensherlock/watermark-js-plus/issues/66)) ([5f139c3](https://github.com/zhensherlock/watermark-js-plus/commit/5f139c32be1082d6b961ff3c42de0173a8fbadd8))
* update dependency element-plus to v2.3.14 ([#65](https://github.com/zhensherlock/watermark-js-plus/issues/65)) ([45def8c](https://github.com/zhensherlock/watermark-js-plus/commit/45def8ca5cf2d589680da8ebd0c65e19e2eae474))
* update dependency rollup to v3.29.2 ([#64](https://github.com/zhensherlock/watermark-js-plus/issues/64)) ([134ea9f](https://github.com/zhensherlock/watermark-js-plus/commit/134ea9f22db53cc00a9ac45e276b5c330e9c7230))
* update dependency vitepress to v1.0.0-rc.13 ([#63](https://github.com/zhensherlock/watermark-js-plus/issues/63)) ([766a4f3](https://github.com/zhensherlock/watermark-js-plus/commit/766a4f337ed02c5e7d05870067ae96f97b32b5ec))



## [1.3.3](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.2...v1.3.3) (2023-09-12)


### 🎫 Chores | 其他更新

* **deps:** update dependency @babel/core to v7.22.17 ([16458a0](https://github.com/zhensherlock/watermark-js-plus/commit/16458a0e8c5a8416fa73954ec10f85f7baf365ed))
* **deps:** update dependency @typescript-eslint/parser to v6.7.0 ([063ef9b](https://github.com/zhensherlock/watermark-js-plus/commit/063ef9b75285caa332b59e48e6990044639ec9f5))
* **deps:** update dependency conventional-changelog-cli to v4.1.0 ([abcc946](https://github.com/zhensherlock/watermark-js-plus/commit/abcc946b7018722d30d5e65dea430188684bc685))
* **deps:** update dependency eslint to v8.49.0 ([3d93f4e](https://github.com/zhensherlock/watermark-js-plus/commit/3d93f4e22db39cd912d51229bae57aa396a0675a))
* **deps:** update dependency rollup to v3.29.1 ([f0ba561](https://github.com/zhensherlock/watermark-js-plus/commit/f0ba561cfe314bd32db87dce2ae680b27cb4bbb1))
* **deps:** update dependency vitepress to v1.0.0-rc.12 ([da25e26](https://github.com/zhensherlock/watermark-js-plus/commit/da25e26999872ecb4dd2afb0ddc9d8305f3654d7))
* update dependency @babel/core to v7.22.17 ([#53](https://github.com/zhensherlock/watermark-js-plus/issues/53)) ([f9168e8](https://github.com/zhensherlock/watermark-js-plus/commit/f9168e88e22e2614f93fb478fcadf592e242ff2e))
* update dependency @typescript-eslint/parser to v6.7.0 ([#56](https://github.com/zhensherlock/watermark-js-plus/issues/56)) ([356c67a](https://github.com/zhensherlock/watermark-js-plus/commit/356c67a428e59e20066be16ea21a170094e376ef))
* update dependency conventional-changelog-cli to v4.1.0 ([#57](https://github.com/zhensherlock/watermark-js-plus/issues/57)) ([d9437db](https://github.com/zhensherlock/watermark-js-plus/commit/d9437db8964957b4e3a17764652f40da39f41c63))
* update dependency eslint to v8.49.0 ([#58](https://github.com/zhensherlock/watermark-js-plus/issues/58)) ([e6161c2](https://github.com/zhensherlock/watermark-js-plus/commit/e6161c29ecea8f6ab9bc552a35013f1ef12123bf))
* update dependency rollup to v3.29.1 ([#54](https://github.com/zhensherlock/watermark-js-plus/issues/54)) ([106c9f3](https://github.com/zhensherlock/watermark-js-plus/commit/106c9f3a8b8363e9eaecc45db3102426dd86fd70))
* update dependency vitepress to v1.0.0-rc.12 ([#55](https://github.com/zhensherlock/watermark-js-plus/issues/55)) ([1a83ddd](https://github.com/zhensherlock/watermark-js-plus/commit/1a83dddb0e12f288f54960e45de8a7a96bddda49))



## [1.3.2](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.1...v1.3.2) (2023-09-08)


### 🎫 Chores | 其他更新

* update dependency core-js to v3.32.2 ([#46](https://github.com/zhensherlock/watermark-js-plus/issues/46)) ([d3d808d](https://github.com/zhensherlock/watermark-js-plus/commit/d3d808d7ac8e6dec377f6e1b0c18565bc6ee6b14))
* update dependency rollup to v3.29.0 ([#47](https://github.com/zhensherlock/watermark-js-plus/issues/47)) ([bc07b83](https://github.com/zhensherlock/watermark-js-plus/commit/bc07b835f0b0fbc524862997b39cdad5d41f6051))



## [1.3.1](https://github.com/zhensherlock/watermark-js-plus/compare/v1.3.0...v1.3.1) (2023-09-05)


### 🎫 Chores | 其他更新

* **deps:** update actions/checkout action to v4 ([279ec71](https://github.com/zhensherlock/watermark-js-plus/commit/279ec71649642c02c4e894064aa127573344e5cc))
* **deps:** update babel monorepo to v7.22.15 ([c9c9537](https://github.com/zhensherlock/watermark-js-plus/commit/c9c9537fa42efd1f689490a58ad45d92b41d0811))
* **deps:** update dependency @typescript-eslint/parser to v6.6.0 ([0d3b236](https://github.com/zhensherlock/watermark-js-plus/commit/0d3b236d4df0ab8a2bc100a43fd4a679cb34a895))
* **deps:** update dependency terser to v5.19.4 ([b72fc9d](https://github.com/zhensherlock/watermark-js-plus/commit/b72fc9d55bde66df7fed759efd0674055ac13a86))
* update dependencies ([376fd7a](https://github.com/zhensherlock/watermark-js-plus/commit/376fd7a283f63d2d81a5f3f7d14a9942d3541910))



# [1.3.0](https://github.com/zhensherlock/watermark-js-plus/compare/v1.2.1...v1.3.0) (2023-08-31)


### 🎫 Chores | 其他更新

* **deps:** update actions/checkout action to v3 ([25812bc](https://github.com/zhensherlock/watermark-js-plus/commit/25812bcdd42f9adf276e82f7439e3128bc454f6f))
* **deps:** update dependency @babel/preset-env to v7.22.14 ([44ea9c6](https://github.com/zhensherlock/watermark-js-plus/commit/44ea9c698b985da9d672f1da76da3518d86c17e1))
* **deps:** update dependency @typescript-eslint/parser to v6.5.0 ([efe1fb6](https://github.com/zhensherlock/watermark-js-plus/commit/efe1fb6c10b26bc1dc7889a749d202aa97c336a4))
* **deps:** update dependency terser to v5.19.3 ([3a365ad](https://github.com/zhensherlock/watermark-js-plus/commit/3a365ad6140d9a810009ef39e2bf1f22e38b3c42))
* **deps:** update dependency vitepress to v1.0.0-rc.10 ([2653a1b](https://github.com/zhensherlock/watermark-js-plus/commit/2653a1bef8e92f5fca4db4309e8ea05717db7cfc))
* update dependencies ([edea1ab](https://github.com/zhensherlock/watermark-js-plus/commit/edea1abbebd081c94171443b625f89d2b08abd48))


### 👷‍ Build System | 构建

* add visualizer ([9e635dc](https://github.com/zhensherlock/watermark-js-plus/commit/9e635dc6404415846ee5e9fc2b87fd0c38c62a38))


### 💄 Styles | 风格

* add banner ([507a232](https://github.com/zhensherlock/watermark-js-plus/commit/507a2323e2d2c3c93e8e98fb3e1ed7443aa985d7))



## [1.2.1](https://github.com/zhensherlock/watermark-js-plus/compare/v1.2.0...v1.2.1) (2023-08-28)


### 🎫 Chores | 其他更新

* **deps:** update dependency @rollup/plugin-typescript to v11.1.3 ([2c1fe8b](https://github.com/zhensherlock/watermark-js-plus/commit/2c1fe8b6ddffe7f1cd68fdee227b8d2a1c86b635))
* **deps:** update dependency @types/markdown-it to v13.0.1 ([cee1561](https://github.com/zhensherlock/watermark-js-plus/commit/cee1561347980efafb8c6facd35bad0fe28baa0b))
* **deps:** update dependency conventional-changelog-angular to v7 ([cafb3b8](https://github.com/zhensherlock/watermark-js-plus/commit/cafb3b88a30fb9e166ffa0394c32a9ea2777eee1))
* **deps:** update dependency conventional-changelog-cli to v4 ([03d05d1](https://github.com/zhensherlock/watermark-js-plus/commit/03d05d1738ca63af98cfd4fe4a37f601813f5c28))
* **deps:** update dependency element-plus to v2.3.12 ([be9278b](https://github.com/zhensherlock/watermark-js-plus/commit/be9278b1773cd58bdddefdf55abbbdd7e4c4baf5))
* **deps:** update dependency eslint to v8.48.0 ([f7a3122](https://github.com/zhensherlock/watermark-js-plus/commit/f7a3122f6eeabef164b93af5d7983524893ef940))
* **deps:** update dependency vitepress to v1.0.0-rc.7 ([f35b486](https://github.com/zhensherlock/watermark-js-plus/commit/f35b486c01bec676165b46acbcb23c44eadab5c4))
* update dependencies ([6977c41](https://github.com/zhensherlock/watermark-js-plus/commit/6977c4168dd0950c46469d659b3c4c0ef8b3fe48))



# [1.2.0](https://github.com/zhensherlock/watermark-js-plus/compare/v1.1.2...v1.2.0) (2023-08-25)


### 🎫 Chores | 其他更新

* **deps:** update babel monorepo to v7.22.11 ([3ebb984](https://github.com/zhensherlock/watermark-js-plus/commit/3ebb98489cbee3b6c88a08f4aa6b7fb7d25ff3d8))
* **deps:** update dependency @rollup/plugin-node-resolve to v15.2.1 ([5a5ed7d](https://github.com/zhensherlock/watermark-js-plus/commit/5a5ed7d5a2a23af63db405346e838d8cfd2c3b8b))
* **deps:** update dependency concurrently to v8.2.1 ([a230f99](https://github.com/zhensherlock/watermark-js-plus/commit/a230f997c386999f1faff3a05f95cfbce9fda7bc))
* **deps:** update dependency lint-staged to v14 ([097ba91](https://github.com/zhensherlock/watermark-js-plus/commit/097ba91a5f2f8d644ce27aaa038342793c03d3f6))
* **deps:** update dependency rollup to v3.28.1 ([6397284](https://github.com/zhensherlock/watermark-js-plus/commit/6397284955e0f0b69c1431ba737ed8725d64751f))
* **deps:** update dependency typescript to v5.2.2 ([60f5e5f](https://github.com/zhensherlock/watermark-js-plus/commit/60f5e5f9262ebc8e592b06813e3b8e5ce6f25950))
* update dependencies ([69fd10b](https://github.com/zhensherlock/watermark-js-plus/commit/69fd10bdd2cd09bae359447bb17e656f488f5545))



## [1.1.2](https://github.com/zhensherlock/watermark-js-plus/compare/v1.1.1...v1.1.2) (2023-08-22)


### 🎫 Chores | 其他更新

* update dependencies ([b661438](https://github.com/zhensherlock/watermark-js-plus/commit/b66143855264168b75ecb86f09d88cb758fd1bc5))



## [1.1.1](https://github.com/zhensherlock/watermark-js-plus/compare/v1.1.0...v1.1.1) (2023-08-19)


### 🎫 Chores | 其他更新

* update dependencies ([3369e3c](https://github.com/zhensherlock/watermark-js-plus/commit/3369e3c2459a48e8801adcff2f2e5af608404a5d))



# [1.1.0](https://github.com/zhensherlock/watermark-js-plus/compare/v1.0.4...v1.1.0) (2023-08-16)


### 🎫 Chores | 其他更新

* update dependencies ([b8e3954](https://github.com/zhensherlock/watermark-js-plus/commit/b8e3954cf25fa47c45c5b30423bbd6ebaadc2243))


### 🐛 Bug Fixes | Bug 修复

* Rich text watermark not working in firefox ([#17](https://github.com/zhensherlock/watermark-js-plus/issues/17)) ([d6bf066](https://github.com/zhensherlock/watermark-js-plus/commit/d6bf066f827e6bc84610e4802a4872681537b912))



## [1.0.4](https://github.com/zhensherlock/watermark-js-plus/compare/v1.0.3...v1.0.4) (2023-08-13)


### 🎫 Chores | 其他更新

* update dependencies ([f0f6791](https://github.com/zhensherlock/watermark-js-plus/commit/f0f67910fa5a72f1d5f955eba68478021005b9cc))



## [1.0.3](https://github.com/zhensherlock/watermark-js-plus/compare/v1.0.2...v1.0.3) (2023-08-09)


### 🎫 Chores | 其他更新

* update dependencies ([cb66b8e](https://github.com/zhensherlock/watermark-js-plus/commit/cb66b8eaee5a7659f94ba8d2a636993cd9c69fff))



## [1.0.2](https://github.com/zhensherlock/watermark-js-plus/compare/v1.0.1...v1.0.2) (2023-08-07)


### 🎫 Chores | 其他更新

* update dependencies ([bb659a7](https://github.com/zhensherlock/watermark-js-plus/commit/bb659a78c624a8517ac0bade8f38cd41e4fd431a))



## [1.0.1](https://github.com/zhensherlock/watermark-js-plus/compare/v1.0.0...v1.0.1) (2023-08-04)


### ✨ Features | 新功能

* add changeOptions annotation ([d394d74](https://github.com/zhensherlock/watermark-js-plus/commit/d394d74f347fa1f16e221c15a0d807f0fdf1f368))


### 🎫 Chores | 其他更新

* update dependencies ([73a95da](https://github.com/zhensherlock/watermark-js-plus/commit/73a95da88b39b47c178efa10dfdb41da8456635c))



# [1.0.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.13.3...v1.0.0) (2023-08-01)


### ✨ Features | 新功能

* update auxiliary line logic ([964bf43](https://github.com/zhensherlock/watermark-js-plus/commit/964bf43c7434625f3c31e0760897ab3f0a85ff72))


### 🎫 Chores | 其他更新

* update dependencies ([c445712](https://github.com/zhensherlock/watermark-js-plus/commit/c445712b279abc05fc61dec2efd02727631bf3d5))



## [0.13.3](https://github.com/zhensherlock/watermark-js-plus/compare/v0.13.2...v0.13.3) (2023-07-28)


### 🎫 Chores | 其他更新

* update dependencies ([3dc0bee](https://github.com/zhensherlock/watermark-js-plus/commit/3dc0beef4a02fa0203658ead84659b1c06705801))



## [0.13.2](https://github.com/zhensherlock/watermark-js-plus/compare/v0.13.1...v0.13.2) (2023-07-26)


### 🎫 Chores | 其他更新

* update dependencies ([240be66](https://github.com/zhensherlock/watermark-js-plus/commit/240be6658476ade2c524333c224e0382ec24f521))



## [0.13.1](https://github.com/zhensherlock/watermark-js-plus/compare/v0.13.0...v0.13.1) (2023-07-23)


### 🎫 Chores | 其他更新

* update dependencies ([50dcf37](https://github.com/zhensherlock/watermark-js-plus/commit/50dcf374d4ab17c28a0405b60b7c205e8f5e1d27))



# [0.13.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.12.3...v0.13.0) (2023-07-20)


### ♻ Code Refactoring | 代码重构

* change initConfigData logic ([5b2b60c](https://github.com/zhensherlock/watermark-js-plus/commit/5b2b60c5776955aea5a906ec99e25dd61d6f2b17))


### 🎫 Chores | 其他更新

* update dependencies ([8b11c91](https://github.com/zhensherlock/watermark-js-plus/commit/8b11c91549f1be96a9c8469136b6aeabe7a3fdd6))


### 🐛 Bug Fixes | Bug 修复

* redraw after execute changeOptions ([8c89b8a](https://github.com/zhensherlock/watermark-js-plus/commit/8c89b8af8dc6999670847572853d0d2efa721015))



## [0.12.3](https://github.com/zhensherlock/watermark-js-plus/compare/v0.12.2...v0.12.3) (2023-07-17)


### 🎫 Chores | 其他更新

* update dependencies ([44d26fe](https://github.com/zhensherlock/watermark-js-plus/commit/44d26fe8bf07683dba00ed0e31745568ef207574))



## [0.12.2](https://github.com/zhensherlock/watermark-js-plus/compare/v0.12.1...v0.12.2) (2023-07-14)


### 🎫 Chores | 其他更新

* update dependencies ([ed01989](https://github.com/zhensherlock/watermark-js-plus/commit/ed019891207adf382a0a46f04f08c1560ff47afb))
* update dependencies ([a66b9e2](https://github.com/zhensherlock/watermark-js-plus/commit/a66b9e2516141ddb78e1ca3a32a5b187944b59af))



## [0.12.1](https://github.com/zhensherlock/watermark-js-plus/compare/v0.12.0...v0.12.1) (2023-07-11)


### 🎫 Chores | 其他更新

* the node version is upgraded to 16 ([2179703](https://github.com/zhensherlock/watermark-js-plus/commit/21797032a6ddfa3cbcc1482c340e14f271fa35e6))
* update dependencies ([3ef7c4a](https://github.com/zhensherlock/watermark-js-plus/commit/3ef7c4a2c681f630d65f8879b18bcd326770916e))



# [0.12.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.11.3...v0.12.0) (2023-07-07)


### ✨ Features | 新功能

* add style files ([660d34f](https://github.com/zhensherlock/watermark-js-plus/commit/660d34f92ae92e099534231a888cbd37fbe0c320))
* add watermark movable logic ([0967a4f](https://github.com/zhensherlock/watermark-js-plus/commit/0967a4fbf61ee7a05a00a828e1b9faadb061f52a))


### 🎫 Chores | 其他更新

* update dependencies ([7e093ef](https://github.com/zhensherlock/watermark-js-plus/commit/7e093ef21fa6a3c55d0edc83908b31d843266f54))



## [0.11.3](https://github.com/zhensherlock/watermark-js-plus/compare/v0.11.2...v0.11.3) (2023-07-05)


### 🎫 Chores | 其他更新

* update dependencies ([5a8b1a7](https://github.com/zhensherlock/watermark-js-plus/commit/5a8b1a708def94f3422567e493e6c6238611cacc))


### 🐛 Bug Fixes | Bug 修复

* remove unique argument ([#15](https://github.com/zhensherlock/watermark-js-plus/issues/15)) ([7d6e821](https://github.com/zhensherlock/watermark-js-plus/commit/7d6e82161d6064361fed1f99fb7711c09094c281))



## [0.11.2](https://github.com/zhensherlock/watermark-js-plus/compare/v0.11.1...v0.11.2) (2023-07-02)


### ⚡ Performance Improvements | 性能优化

* update check watermark logic ([5bcad5c](https://github.com/zhensherlock/watermark-js-plus/commit/5bcad5c8330054566dc36a72370a4b214e6e3bb5))


### 🎫 Chores | 其他更新

* update dependencies ([e83c6b5](https://github.com/zhensherlock/watermark-js-plus/commit/e83c6b51febb68cf38e6c591c717af59427aab10))



## [0.11.1](https://github.com/zhensherlock/watermark-js-plus/compare/v0.11.0...v0.11.1) (2023-06-29)


### 🎫 Chores | 其他更新

* update dependencies ([9188267](https://github.com/zhensherlock/watermark-js-plus/commit/9188267c3d5d05a3fd1a99be4fc1c9cfa538f9d6))



# [0.11.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.10.6...v0.11.0) (2023-06-26)


### ✨ Features | 新功能

* images can be watermarked ([c4091b8](https://github.com/zhensherlock/watermark-js-plus/commit/c4091b89cf56992bba79222b05bb108837546b27))


### 🎫 Chores | 其他更新

* update dependencies ([3267b81](https://github.com/zhensherlock/watermark-js-plus/commit/3267b8170876007226156130905fe028d580b997))



## [0.10.6](https://github.com/zhensherlock/watermark-js-plus/compare/v0.10.5...v0.10.6) (2023-06-23)


### 🎫 Chores | 其他更新

* update dependencies ([7dacc2e](https://github.com/zhensherlock/watermark-js-plus/commit/7dacc2e91d72a6a50776d8ae9df895a6dd4b5e58))



## [0.10.5](https://github.com/zhensherlock/watermark-js-plus/compare/v0.10.4...v0.10.5) (2023-06-20)


### 🎫 Chores | 其他更新

* update dependencies ([5511dda](https://github.com/zhensherlock/watermark-js-plus/commit/5511dda172731d1b274c9046340b48d69873a338))



## [0.10.4](https://github.com/zhensherlock/watermark-js-plus/compare/v0.10.3...v0.10.4) (2023-06-17)


### 🎫 Chores | 其他更新

* update dependencies ([156dbe5](https://github.com/zhensherlock/watermark-js-plus/commit/156dbe57012484acecdceb07d2908cbdfeeaee59))



## [0.10.3](https://github.com/zhensherlock/watermark-js-plus/compare/v0.10.2...v0.10.3) (2023-06-14)


### 🎫 Chores | 其他更新

* update dependencies ([a509a65](https://github.com/zhensherlock/watermark-js-plus/commit/a509a6548a50ddee72cb9ed2135ff9fff8224839))


### 🐛 Bug Fixes | Bug 修复

* text watermark line-height not work ([92cf6f4](https://github.com/zhensherlock/watermark-js-plus/commit/92cf6f413876ca56157dfbdf238fd23718cbb832))



## [0.10.2](https://github.com/zhensherlock/watermark-js-plus/compare/v0.10.1...v0.10.2) (2023-06-10)


### 🎫 Chores | 其他更新

* update dependencies ([b46bf20](https://github.com/zhensherlock/watermark-js-plus/commit/b46bf20dec8cbb60c7689526da722ba65f4bcc1c))



## [0.10.1](https://github.com/zhensherlock/watermark-js-plus/compare/v0.10.0...v0.10.1) (2023-06-08)


### 🎫 Chores | 其他更新

* update dependencies ([5548af2](https://github.com/zhensherlock/watermark-js-plus/commit/5548af2ccc414da14d7eff74755863a8dca7af0f))



# [0.10.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.13...v0.10.0) (2023-06-05)


### ✨ Features | 新功能

* add image watermark ([1ab76b2](https://github.com/zhensherlock/watermark-js-plus/commit/1ab76b2fbb3e512e5ae6eb2af2a6d95df45d3cf9))


### 🎫 Chores | 其他更新

* update dependencies ([99564fc](https://github.com/zhensherlock/watermark-js-plus/commit/99564fce0b48c7d05a20d6b77765ef3970f4bc01))



## [0.9.13](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.12...v0.9.13) (2023-06-02)


### ♻ Code Refactoring | 代码重构

* WatermarkCanvas class ([884e8ca](https://github.com/zhensherlock/watermark-js-plus/commit/884e8ca805d08d03aac285257ed0ff47d59377f1))


### 🎫 Chores | 其他更新

* update dependencies ([6a2e319](https://github.com/zhensherlock/watermark-js-plus/commit/6a2e319135cc2b3c6e1df24627c19e669c9348c0))



## [0.9.12](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.11...v0.9.12) (2023-05-30)


### ♻ Code Refactoring | 代码重构

* add clearCanvas function ([e99cd6b](https://github.com/zhensherlock/watermark-js-plus/commit/e99cd6b1a16245fb96beaf8725f4015fc710fccd))


### 🎫 Chores | 其他更新

* update dependencies ([96cd2da](https://github.com/zhensherlock/watermark-js-plus/commit/96cd2da64e325459920ec24b0542f18ab65915e3))



## [0.9.11](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.10...v0.9.11) (2023-05-27)


### ♻ Code Refactoring | 代码重构

* add WatermarkCanvas class ([c3687c8](https://github.com/zhensherlock/watermark-js-plus/commit/c3687c82a8b9d434ad108b45a60695b11b99d351))


### 🎫 Chores | 其他更新

* update dependencies ([080fed6](https://github.com/zhensherlock/watermark-js-plus/commit/080fed6e8c2d8672b1e46ca230103552a0168145))



## [0.9.10](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.9...v0.9.10) (2023-05-24)


### 🎫 Chores | 其他更新

* update dependencies ([8be4dd1](https://github.com/zhensherlock/watermark-js-plus/commit/8be4dd1090defb79a67f77e2838c4b90807907d8))


### 🐛 Bug Fixes | Bug 修复

* issue [#14](https://github.com/zhensherlock/watermark-js-plus/issues/14) ([f895f23](https://github.com/zhensherlock/watermark-js-plus/commit/f895f238deebdc14326ba64f0913a2464b68710d))



## [0.9.9](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.8...v0.9.9) (2023-05-20)


### ✨ Features | 新功能

* add grid layout gap ([458a616](https://github.com/zhensherlock/watermark-js-plus/commit/458a616bfdea3b2befd26656c4ae49cea030f996))


### 🎫 Chores | 其他更新

* update dependencies ([6bd9ae2](https://github.com/zhensherlock/watermark-js-plus/commit/6bd9ae2dba03028fdc35d5a813aa2dc0613ec743))



## [0.9.8](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.7...v0.9.8) (2023-05-18)


### ✨ Features | 新功能

* add grid layout function [#11](https://github.com/zhensherlock/watermark-js-plus/issues/11) ([0d6efaf](https://github.com/zhensherlock/watermark-js-plus/commit/0d6efafed2761043fbf4121ebf738e60f3f8f9a3))
* optimized typescript ([e2b0fd9](https://github.com/zhensherlock/watermark-js-plus/commit/e2b0fd94495c53372a25c0b906eaa094544e537a))


### 🎫 Chores | 其他更新

* update dependencies ([549a036](https://github.com/zhensherlock/watermark-js-plus/commit/549a036baffdea8f7cd29ca4dfbbe6cc011fcd88))



## [0.9.7](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.6...v0.9.7) (2023-05-15)


### 🎫 Chores | 其他更新

* update dependencies ([c17091d](https://github.com/zhensherlock/watermark-js-plus/commit/c17091d3d53e248729a376c75bc5db7660b64e43))



## [0.9.6](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.5...v0.9.6) (2023-05-12)


### 🎫 Chores | 其他更新

* update dependencies ([c678b0e](https://github.com/zhensherlock/watermark-js-plus/commit/c678b0e93fc844551da267d22f7cb129d8d5dcfd))


### 🐛 Bug Fixes | Bug 修复

* issue [#10](https://github.com/zhensherlock/watermark-js-plus/issues/10) ([8db0708](https://github.com/zhensherlock/watermark-js-plus/commit/8db0708a8781222fd447ba988d03c866832cc6f9))



## [0.9.5](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.4...v0.9.5) (2023-05-09)


### ✨ Features | 新功能

* optimized typescript ([1925340](https://github.com/zhensherlock/watermark-js-plus/commit/19253402cd7af1e7dbd5ed2f820d9d89a8ab8aeb))


### 🎫 Chores | 其他更新

* update dependencies ([6e1b7ac](https://github.com/zhensherlock/watermark-js-plus/commit/6e1b7aca0eddd6cb2ace1a29f16e8ed6fb74c35c))



## [0.9.4](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.3...v0.9.4) (2023-05-06)


### 🎫 Chores | 其他更新

* update dependencies ([5fe0278](https://github.com/zhensherlock/watermark-js-plus/commit/5fe02786b3eafa2ce2f1781903a1777419b9c9b3))


### 🐛 Bug Fixes | Bug 修复

* issue [#9](https://github.com/zhensherlock/watermark-js-plus/issues/9) ([6c20786](https://github.com/zhensherlock/watermark-js-plus/commit/6c2078611ca20ba682c80a06a19f268ddd481ac7))



## [0.9.3](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.2...v0.9.3) (2023-05-03)


### 🎫 Chores | 其他更新

* update dependencies ([1f56c2b](https://github.com/zhensherlock/watermark-js-plus/commit/1f56c2b9e10b8e9b74feb2cd52583f962c181b4d))



## [0.9.2](https://github.com/zhensherlock/watermark-js-plus/compare/v0.9.1...v0.9.2) (2023-04-30)


### 🎫 Chores | 其他更新

* update dependencies ([afb59f2](https://github.com/zhensherlock/watermark-js-plus/commit/afb59f2b012425315b24635e4c8044e9bff779d2))



## [0.9.1](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.23...v0.9.1) (2023-04-27)


### ✨ Features | 新功能

* Better typescript support ([6e6409e](https://github.com/zhensherlock/watermark-js-plus/commit/6e6409e8edb7f452d21a4dfe294f9cb967436ab0))



## [0.8.23](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.22...v0.8.23) (2023-04-24)


### 🎫 Chores | 其他更新

* update dependencies ([b4f4bf9](https://github.com/zhensherlock/watermark-js-plus/commit/b4f4bf992c6b2da57dd14ef7ecb81df443cf69db))



## [0.8.22](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.21...v0.8.22) (2023-04-21)


### 🎫 Chores | 其他更新

* update dependencies ([39e8f14](https://github.com/zhensherlock/watermark-js-plus/commit/39e8f1422a9e0df249aac8ed1b882a2ed8095746))



## [0.8.21](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.20...v0.8.21) (2023-04-18)


### 🎫 Chores | 其他更新

* update dependencies ([6818635](https://github.com/zhensherlock/watermark-js-plus/commit/681863516aa28e236cb92be174d806d4115925f5))



## [0.8.20](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.19...v0.8.20) (2023-04-15)


### 🎫 Chores | 其他更新

* update dependencies ([033a309](https://github.com/zhensherlock/watermark-js-plus/commit/033a309639448c664c4f4a14c0d5e51837fdaf5b))



## [0.8.19](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.18...v0.8.19) (2023-04-12)


### 🎫 Chores | 其他更新

* update dependencies ([50eae1c](https://github.com/zhensherlock/watermark-js-plus/commit/50eae1cdaa6acd8fda214da3d438b57059d10a8a))



## [0.8.18](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.17...v0.8.18) (2023-04-09)


### 🎫 Chores | 其他更新

* update dependencies ([956ceec](https://github.com/zhensherlock/watermark-js-plus/commit/956ceeccd0811eebad1d04637b4142bfdfc7b2c2))



## [0.8.17](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.16...v0.8.17) (2023-04-06)


### 🎫 Chores | 其他更新

* update dependencies ([6768d53](https://github.com/zhensherlock/watermark-js-plus/commit/6768d535b4a42fbf906b63cff3b0dc2ae9d06a98))



## [0.8.16](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.15...v0.8.16) (2023-04-03)


### 🎫 Chores | 其他更新

* update dependencies ([01c8dff](https://github.com/zhensherlock/watermark-js-plus/commit/01c8dff79558571206cc963b54b0193754db7b6c))



## [0.8.15](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.14...v0.8.15) (2023-03-31)


### 🎫 Chores | 其他更新

* update dependencies ([fd5d38d](https://github.com/zhensherlock/watermark-js-plus/commit/fd5d38d57fb52b5a700c2897e3a64bade47ee491))



## [0.8.14](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.13...v0.8.14) (2023-03-28)


### ⚡ Performance Improvements | 性能优化

* onSuccess trigger logic ([14ea465](https://github.com/zhensherlock/watermark-js-plus/commit/14ea4652e4773975a017d545b8a2d9e3a7f91d84))


### 🎫 Chores | 其他更新

* update dependencies ([42b5ee5](https://github.com/zhensherlock/watermark-js-plus/commit/42b5ee52ee4d33e190f0e6adf6ccf5eb17848433))



## [0.8.13](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.12...v0.8.13) (2023-03-25)


### ✨ Features | 新功能

* add check public function ([0d5ee0c](https://github.com/zhensherlock/watermark-js-plus/commit/0d5ee0c5383bb4ff4f64a29d08e5ae7b3a14a980))
* add check watermark element logic ([fe6808e](https://github.com/zhensherlock/watermark-js-plus/commit/fe6808e629b75266216686492b85971a265e08d7))
* add observe error callback ([6431acf](https://github.com/zhensherlock/watermark-js-plus/commit/6431acf01cec8dde66e1d4d65e497d9e622ed457))


### 🎫 Chores | 其他更新

* update dependencies ([71ada5e](https://github.com/zhensherlock/watermark-js-plus/commit/71ada5e386c7f94dbb1cbb925547315686c16598))



## [0.8.12](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.11...v0.8.12) (2023-03-22)


### ⚡ Performance Improvements | 性能优化

* canvas draw logic ([efeeebf](https://github.com/zhensherlock/watermark-js-plus/commit/efeeebfeb0dd25422ca82f127a282006b04f230a))



## [0.8.11](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.10...v0.8.11) (2023-03-21)


### 🎫 Chores | 其他更新

* update dependencies ([93df7ff](https://github.com/zhensherlock/watermark-js-plus/commit/93df7ffcae9ace3b8b9c0ebbf635e22a2e5e9da8))
* update dependencies ([29fc1b2](https://github.com/zhensherlock/watermark-js-plus/commit/29fc1b22ed14da73aa0e8c6501708ac168ba5af4))
* update dependencies ([f02ac8a](https://github.com/zhensherlock/watermark-js-plus/commit/f02ac8a4f629fad3bb00e256e9dd62dac09ff47c))


### 🐛 Bug Fixes | Bug 修复

* issue [#7](https://github.com/zhensherlock/watermark-js-plus/issues/7) ([4c9f26d](https://github.com/zhensherlock/watermark-js-plus/commit/4c9f26d96f6bee45c7909e292b1a84f96660a276))
* issue [#7](https://github.com/zhensherlock/watermark-js-plus/issues/7) ([74c87b4](https://github.com/zhensherlock/watermark-js-plus/commit/74c87b4e1457d3ea27f1851977570068e67f823c))



## [0.8.10](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.9...v0.8.10) (2023-03-18)


### 🎫 Chores | 其他更新

* update dependencies ([cdf64c4](https://github.com/zhensherlock/watermark-js-plus/commit/cdf64c4f8821e955c09f1c1353eef6f6a6dc40e2))


### 🐛 Bug Fixes | Bug 修复

* issue [#6](https://github.com/zhensherlock/watermark-js-plus/issues/6) ([3099f1f](https://github.com/zhensherlock/watermark-js-plus/commit/3099f1f9d6f17ea8b3069aa14f6fafddd6c91fe9))



## [0.8.9](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.8...v0.8.9) (2023-03-17)


### 🎫 Chores | 其他更新

* update dependencies ([28497b6](https://github.com/zhensherlock/watermark-js-plus/commit/28497b6645a1c48e991736761929805454e2d12e))


### 🐛 Bug Fixes | Bug 修复

* issue [#5](https://github.com/zhensherlock/watermark-js-plus/issues/5) ([18d6681](https://github.com/zhensherlock/watermark-js-plus/commit/18d66818266ebcd383d470954ba5c2f36a0843a4))



## [0.8.8](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.7...v0.8.8) (2023-03-16)


### 🎫 Chores | 其他更新

* update dependencies ([b56c3a9](https://github.com/zhensherlock/watermark-js-plus/commit/b56c3a9bb760780df566c066d33e19c8a13d8a10))


### 🐛 Bug Fixes | Bug 修复

* issue [#4](https://github.com/zhensherlock/watermark-js-plus/issues/4) ([2367d1b](https://github.com/zhensherlock/watermark-js-plus/commit/2367d1b3f6576c53917c5710f869d357a3313a65))



## [0.8.7](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.6...v0.8.7) (2023-03-15)


### 🎫 Chores | 其他更新

* update dependencies ([a262b97](https://github.com/zhensherlock/watermark-js-plus/commit/a262b97074640d4cdc74e9b6f40e6477b39b1fde))


### 🐛 Bug Fixes | Bug 修复

* issue [#3](https://github.com/zhensherlock/watermark-js-plus/issues/3) ([df5c633](https://github.com/zhensherlock/watermark-js-plus/commit/df5c633c48c3b008e553affffaa4fa870354de82))



## [0.8.6](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.5...v0.8.6) (2023-03-13)


### 🎫 Chores | 其他更新

* update dependencies ([1f4b3e1](https://github.com/zhensherlock/watermark-js-plus/commit/1f4b3e1445be854fe3414a9a6150725d29133c32))



## [0.8.5](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.4...v0.8.5) (2023-03-10)


### ⚡ Performance Improvements | 性能优化

* canvas draw logic ([4b86823](https://github.com/zhensherlock/watermark-js-plus/commit/4b86823b6e42fd1463c4e03884ba883649de89d1))


### 🎫 Chores | 其他更新

* update dependencies ([52504c9](https://github.com/zhensherlock/watermark-js-plus/commit/52504c9c912843223708162cbb68f77aa69a75ed))



## [0.8.4](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.3...v0.8.4) (2023-03-07)


### 🎫 Chores | 其他更新

* update dependencies ([915930f](https://github.com/zhensherlock/watermark-js-plus/commit/915930fb0d807056b6a88b959e55c4a036fa4545))



## [0.8.3](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.2...v0.8.3) (2023-03-05)


### 🎫 Chores | 其他更新

* update dependencies ([31070d5](https://github.com/zhensherlock/watermark-js-plus/commit/31070d56bf2661b418b25f2808e71a502e61c1a1))



## [0.8.2](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.1...v0.8.2) (2023-03-01)


### 🎫 Chores | 其他更新

* update dependencies ([9787ba2](https://github.com/zhensherlock/watermark-js-plus/commit/9787ba248ef646cca72177febce09fac8bb0a053))



## [0.8.1](https://github.com/zhensherlock/watermark-js-plus/compare/v0.8.0...v0.8.1) (2023-02-27)


### ✨ Features | 新功能

* add the auxiliary line function ([39e8b6d](https://github.com/zhensherlock/watermark-js-plus/commit/39e8b6d0c496c02fdcabdfbaf80531747f356e06))


### 🎫 Chores | 其他更新

* update dependencies ([0f0eb83](https://github.com/zhensherlock/watermark-js-plus/commit/0f0eb83509b86a0a1bf45988be958d79e759ebee))



# [0.8.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.7.0...v0.8.0) (2023-02-24)


### ✨ Features | 新功能

* add watermark.esm.min.js ([2060a8c](https://github.com/zhensherlock/watermark-js-plus/commit/2060a8c4b2e3b73beb28a045f928d151dfd851b3))
* perfect watermark advanced style logic ([0eb1998](https://github.com/zhensherlock/watermark-js-plus/commit/0eb199867feb3342d6a33a8a5208fdae561b4918))


### 🐛 Bug Fixes | Bug 修复

* build docs errors ([3c7a959](https://github.com/zhensherlock/watermark-js-plus/commit/3c7a959f602bcbfade51d534919522edc55622c4))
* missing lodash package ([2fa56ec](https://github.com/zhensherlock/watermark-js-plus/commit/2fa56ec82c813f59d8cd6a26cbdf2c9184f41810))



# [0.7.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.6.0...v0.7.0) (2023-01-29)


### ✨ Features | 新功能

* add change watermark options function ([93b87fe](https://github.com/zhensherlock/watermark-js-plus/commit/93b87fe96cb47626475c50a9e28cf71741a8b6b7))
* add watermark advanced style ([0ca97a7](https://github.com/zhensherlock/watermark-js-plus/commit/0ca97a7de2d3cda5ff453e2114b31ee00e001340))
* watermark supports font variant ([5890789](https://github.com/zhensherlock/watermark-js-plus/commit/5890789872bd05b650a737a191cf66890a967004))
* watermark supports more font size ([9d62e2f](https://github.com/zhensherlock/watermark-js-plus/commit/9d62e2fa7a899c3a0d700fc701bab1f3f101d987))


### 🎫 Chores | 其他更新

* update dependencies ([c8e455f](https://github.com/zhensherlock/watermark-js-plus/commit/c8e455fb432408f6b744792fe87a08f81eb6d664))



# [0.6.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.5.1...v0.6.0) (2023-01-13)


### ✨ Features | 新功能

* watermark supports extra draw function ([17daedd](https://github.com/zhensherlock/watermark-js-plus/commit/17daedd1df60ccc97f79583443afa438ee98e961))
* watermark supports filter ([f9ab1dc](https://github.com/zhensherlock/watermark-js-plus/commit/f9ab1dcb62793c742f0711f3c90109620e7e9bba))
* watermark supports font style ([65787ef](https://github.com/zhensherlock/watermark-js-plus/commit/65787ef6ad304e6090eff129c43c39a33f37da93))
* watermark supports shadow style ([801c477](https://github.com/zhensherlock/watermark-js-plus/commit/801c4778350dc900b4546feaaaab416b577212eb))



## [0.5.1](https://github.com/zhensherlock/watermark-js-plus/compare/v0.5.0...v0.5.1) (2023-01-11)


### 🐛 Bug Fixes | Bug 修复

* 'style' is never reassigned. Use 'const' instead ([3e1c38c](https://github.com/zhensherlock/watermark-js-plus/commit/3e1c38cdbf823ecd64129407161c5bd629f242d7))



# [0.5.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.4.0...v0.5.0) (2023-01-11)


### ✨ Features | 新功能

* multi line text watermark supports stroke text ([0c46128](https://github.com/zhensherlock/watermark-js-plus/commit/0c4612878b1034b2794a6cb821aed8b164be0ffb))
* multi text supports row max width ([877b5b7](https://github.com/zhensherlock/watermark-js-plus/commit/877b5b7cda75ddd7a0633ebf38baebfbbbc1f394))
* text watermark supports row max width ([dfbfc5c](https://github.com/zhensherlock/watermark-js-plus/commit/dfbfc5c88891520b0f7787cd19b54c48cbd8043e))
* text watermark supports stroke text ([3aa3c0c](https://github.com/zhensherlock/watermark-js-plus/commit/3aa3c0cad1a23a3f27898332a4821a30f0f4c3c8))



# [0.4.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.3.0...v0.4.0) (2023-01-09)


### ✨ Features | 新功能

* support image watermark position dynamic calculation ([8b9c6e0](https://github.com/zhensherlock/watermark-js-plus/commit/8b9c6e0256a310402cc3a0ca99c690b22faec8e2))
* support multiline text watermark position dynamic calculation ([a9a59b2](https://github.com/zhensherlock/watermark-js-plus/commit/a9a59b2adcd5f8b548954e43c322417622012243))
* support rich text watermark position dynamic calculation ([a19d820](https://github.com/zhensherlock/watermark-js-plus/commit/a19d820240762814273631c3891f417d27162fd6))
* support text watermark position dynamic calculation ([65cb1a8](https://github.com/zhensherlock/watermark-js-plus/commit/65cb1a8b580c6aa1aabaf302a3ce9264c448cb3a))


### 🎫 Chores | 其他更新

* update dependencies ([3332411](https://github.com/zhensherlock/watermark-js-plus/commit/3332411a04bbf5626678e1cc131084330c1ef2cd))
* update dependencies ([2d622a5](https://github.com/zhensherlock/watermark-js-plus/commit/2d622a5b99fe2fb060b2207d248fab2efb8dcae8))



# [0.3.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.2.0...v0.3.0) (2023-01-05)


### ♻ Code Refactoring | 代码重构

* textAlign and textBaseline default values ([a3557f8](https://github.com/zhensherlock/watermark-js-plus/commit/a3557f87232e7e18a0d4a5a127c82d285b0d78bd))
* ts enum replaces type ([bf18df3](https://github.com/zhensherlock/watermark-js-plus/commit/bf18df38c2ce724251b0eefe16103f5b408113bb))


### ✨ Features | 新功能

* support translate placement ([7181b81](https://github.com/zhensherlock/watermark-js-plus/commit/7181b81c3139c6e487c2b094047332ec7d768183))


### 🎫 Chores | 其他更新

* update changelog-option.js ([679b719](https://github.com/zhensherlock/watermark-js-plus/commit/679b719be5ffe5b9a9a6e90d1fda077e0ddfe83d))



# [0.2.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.1.0...v0.2.0) (2023-01-03)


### ✨ Features | 新功能

* add options: backgroundRepeat ([295883b](https://github.com/zhensherlock/watermark-js-plus/commit/295883b0581b867a23397c9fd1dff8d7b0f15e56))
* support child element watermark ([a687054](https://github.com/zhensherlock/watermark-js-plus/commit/a6870541257f937e61962dbf57dd401a08ac94ec))


### 🎫 Chores | 其他更新

* update dependencies ([892dbcb](https://github.com/zhensherlock/watermark-js-plus/commit/892dbcbc13566690f9618c114778a00c6ba38b7c))



# [0.1.0](https://github.com/zhensherlock/watermark-js-plus/compare/v0.0.4...v0.1.0) (2022-12-14)


### ✨ Features | 新功能

* support typescript ([4ccd410](https://github.com/zhensherlock/watermark-js-plus/commit/4ccd410006ac0ea45eca543b7ab35a22dd3d54b9))



## [0.0.4](https://github.com/zhensherlock/watermark-js-plus/compare/v0.0.3...v0.0.4) (2022-12-08)


### 🎫 Chores | 其他更新

* update version ([2da181c](https://github.com/zhensherlock/watermark-js-plus/commit/2da181c817e223fa31ef7347076b61990810bf65))


### 🐛 Bug Fixes | Bug 修复

* npm publish issue ([b5ebb7a](https://github.com/zhensherlock/watermark-js-plus/commit/b5ebb7aeecbf400d51f2e462082185a16aca1d3d))
* npm publish issue ([f4e73f4](https://github.com/zhensherlock/watermark-js-plus/commit/f4e73f4472d04007086f268696146cf5516adb0d))



## [0.0.3](https://github.com/zhensherlock/watermark-js-plus/compare/v0.0.2...v0.0.3) (2022-12-08)


### ✨ Features | 新功能

* update export mode ([eba399c](https://github.com/zhensherlock/watermark-js-plus/commit/eba399cca1031c112c6884ca426825ea059d57d4))


### 🎫 Chores | 其他更新

* update dependencies ([50b62ec](https://github.com/zhensherlock/watermark-js-plus/commit/50b62ec2f36fa109420214ab64b2abd8bc099492))


### 🐛 Bug Fixes | Bug 修复

* i18n document path problem ([18e69e4](https://github.com/zhensherlock/watermark-js-plus/commit/18e69e4568bf3aad97bc04c955e792fd96f68194))



## [0.0.2](https://github.com/zhensherlock/watermark-js-plus/compare/v0.0.1...v0.0.2) (2022-12-07)


### ✨ Features | 新功能

* optimize parent element logic ([836a1ee](https://github.com/zhensherlock/watermark-js-plus/commit/836a1eed2319c42444bdb6362dbf8114ab9bcf0e))



## [0.0.1](https://github.com/zhensherlock/watermark-js-plus/compare/fb530a78a35020947fec230142a131b56b3588b4...v0.0.1) (2022-12-05)


### ✨ Features | 新功能

* add initial version ([fb530a7](https://github.com/zhensherlock/watermark-js-plus/commit/fb530a78a35020947fec230142a131b56b3588b4))


### 🎫 Chores | 其他更新

* add GitHub Actions ([8d7f6db](https://github.com/zhensherlock/watermark-js-plus/commit/8d7f6db492986d7077ea3c7e70ec7150fe408251))
* perfect commit hook ([613cca2](https://github.com/zhensherlock/watermark-js-plus/commit/613cca2217704735ff80a4e3595107cac35f2117))
* replace 'yarn' to 'npm' ([addbe19](https://github.com/zhensherlock/watermark-js-plus/commit/addbe1954bb2d6b084910498bd6a03c5f3735164))
* update dependencies ([748f0d5](https://github.com/zhensherlock/watermark-js-plus/commit/748f0d5b20892aa919da62168d076570a6d6b64e))
* update package.json ([cd927b1](https://github.com/zhensherlock/watermark-js-plus/commit/cd927b16bcdf0ad65226dd65ae145803fdce73fa))



