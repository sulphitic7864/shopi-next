# shopiNext Template for Next JS 13+, Tailwind CSS 3.3 and TypeScript

🚀 shopiNext Template for Next JS 13+ with App Router support, Tailwind CSS and TypeScript ⚡️ Made with developer
experience first: Next.js, TypeScript, ESLint, Prettier, Husky, Lint-Staged, Commitlint, Netlify, PostCSS, Tailwind CSS

### Features

Developer experience first:

- ⚡ [Next.js](https://nextjs.org) with App Router support
- 🔥 Type checking [TypeScript](https://www.typescriptlang.org)
- 💎 Integrate with [Tailwind CSS](https://tailwindcss.com)
- ✅ Strict Mode for TypeScript and React 18
- 🌈 Light and Dark Mode
- ♻️ Type-safe environment variables with T3 Env
- ⌨️ Form with React Hook From
- 📏 Linter with [ESLint](https://eslint.org) (default NextJS, NextJS Core Web Vitals, Tailwind CSS and Airbnb configuration)
- 💖 Code Formatter with [Prettier](https://prettier.io)
- 🦊 Husky for Git Hooks
- 🚫 Lint-staged for running linters on Git staged files
- 🚓 Lint git commit with Commitlint
- 📓 Write standard compliant commit messages with Commitizen
- 🎁 Automatic changelog generation with Semantic Release
- 💡 Absolute Imports using `@` prefix
- 🗂 VSCode configuration: Debug, Settings, Tasks and extension for PostCSS, ESLint, Prettier, TypeScript
- 🤖 SEO metadata, JSON-LD and Open Graph tags with Next SEO
- 🗺️ Sitemap.xml and robots.txt with next-sitemap
- ⚙️ [Bundler Analyzer](https://www.npmjs.com/package/@next/bundle-analyzer)
- 🖱️ One click deployment with Vercel or Netlify (or manual deployment to any hosting services)

Built-in feature from Next.js:

- ☕ Minify HTML & CSS
- 💨 Live reload
- ✅ Cache busting

### Philosophy

- Nothing is hidden from you, so you have the freedom to make the necessary adjustments to fit your needs and preferences.
- Easy to customize
- Minimal code
- SEO-friendly
- 🚀 Production-ready

### Requirements

- Node.js 18+ and npm
- Next.js 13+
- Npm 10.7.0+
- Tailwind CSS 3+
- "typescript": "^5.2.2"
- "react-icons": "^4.11.0",
- "react-redux": "^9.2.0",
<!-- More libraraies can be check in package.josn -->

### Getting started

Run the following command on your local environment:

```shell
npm install or yarn install
```

Then, you can run locally in development mode with live reload:

```shell
npm run dev or yarn dev
```

Open http://localhost:3000 with your favorite browser to see your project.

### Project structure

```
└── 📁shopi-next
        └── 📁hookse
    └── 📁public
        └── 📁assets
            └── 📁images
    └── └── 📁src
    └── 📁app
        └── 📁address
            ├── page.tsx
        └── 📁blog
            └── 📁[blogId]
                ├── page.tsx
                ├── SectionBlogBody.tsx
                ├── SectionBlogHero.tsx
            ├── page.tsx
            ├── SectionBlogs.tsx
            ├── SectionBlogsHero.tsx
        └── 📁cart
            ├── page.tsx
        └── 📁checkout
            ├── AddressCard.tsx
            ├── ContactInfo.tsx
            ├── DeliveryTime.tsx
            ├── ItemsCard.tsx
            ├── LoyaltyProgram.tsx
            ├── page.tsx
            ├── PaymentMethod.tsx
            ├── PromoCode.tsx
            ├── RecommendedItemCard.tsx
            ├── RedeemedPoint.tsx
            ├── ShippingAddress.tsx
        └── 📁contact
            ├── ContactForm.tsx
            ├── page.tsx
        └── 📁faqs
            ├── FAQtab.tsx
            ├── page.tsx
        └── 📁forgot-pass
            ├── page.tsx
        └── 📁home
            ├── page.tsx
            ├── ProductCard.tsx
            ├── SectionBestDeals.tsx
            ├── SectionBrands.tsx
            ├── SectionHeader.tsx
            ├── SectionProducts.tsx
        └── 📁login
            ├── page.tsx
        └── 📁order-details
            └── 📁[id]
                ├── page.tsx
        └── 📁preview-page-sections
            ├── BannerCard.tsx
            ├── BuyOrExplore.tsx
            ├── content.ts
            ├── ImageScroll.tsx
            ├── Includes.tsx
            ├── MainPages.tsx
            ├── MidSection.tsx
            ├── UtilityPages.tsx
        └── 📁products
            └── 📁[productId]
                ├── page.tsx
                ├── ProductInfoTab.tsx
                ├── Ratings.tsx
                ├── SectionMoreProducts.tsx
                ├── SectionNavigation.tsx
                ├── SectionProductHeader.tsx
                ├── SectionProductInfo.tsx
            ├── page.tsx
        └── 📁profile
            └── 📁addresses
                ├── page.tsx
            └── 📁loyalty-program
                ├── page.tsx
            └── 📁orders
                ├── page.tsx
            └── 📁points
                ├── page.tsx
            └── 📁registration-form
                ├── page.tsx
            └── 📁wallet
                ├── page.tsx
            ├── layout.tsx
            ├── page.tsx
            ├── ProfileSidebar.tsx
        └── 📁view
            ├── page.tsx
        ├── layout.tsx
        ├── loading.tsx
        ├── not-found.tsx
        ├── page.tsx
    └── 📁assets
        └── 📁images
            └── 📁preview
                ├── 404.jpg
                ├── blogs.jpg
                ├── blogsingle.jpg
                ├── cart.jpg
                ├── checkout.jpg
                ├── collection.jpg
                ├── contact.jpg
                ├── faq.jpg
                ├── forgotPass.jpg
                ├── login.jpg
                ├── showcase1.jpg
                ├── showcase2.jpg
                ├── signup.jpg
                ├── singleProduct.jpg
            ├── al_rajhi_bank.png
            ├── alfursan-airline-logo.png
            ├── berain.png
            ├── cod.png
            ├── compass_profile.jpeg
            ├── mada.png
            ├── master.png
            ├── preview.jpg
            ├── qitaf_Logo.png
            ├── reward.png
            ├── stc.png
            ├── visa.png
            ├── wallet.png
        ├── logo.png
        ├── map-marker.svg
        ├── map-marker1.svg
    └── 📁axios
        └── 📁services
            ├── exampleService.ts
        ├── api.ts
        ├── axiosInstance.ts
        ├── CallExamples.tsx
        ├── endpoints.ts
    └── 📁components
        └── 📁Header
            ├── Header.tsx
            ├── MainNav.tsx
            ├── MenuBar.tsx
            ├── NavMobile.tsx
            ├── OrderNow.tsx
            ├── TopLink.tsx
            ├── TopNav.tsx
        ├── Accordion.tsx
        ├── AuthGuard.tsx
        ├── BlogCard.tsx
        ├── BrandCard.tsx
        ├── CartSideBar.tsx
        ├── CountDownTimer.tsx
        ├── Counter.tsx
        ├── DarkModeToggle.tsx
        ├── Filter.tsx
        ├── GoogleMapComponent.tsx
        ├── ImageShowCase.tsx
        ├── Language.tsx
        ├── LikeButton.tsx
        ├── Loader.tsx
        ├── NavItem.tsx
        ├── ProductSlider.tsx
        ├── PromoTag.tsx
        ├── SearchIcon.tsx
        ├── ShoeSizeButton.tsx
        ├── SideBarFilter.tsx
    └── 📁data
        ├── content.tsx
        ├── types.tsx
    └── 📁hooks
        ├── use-toast.tsx
        ├── useCountDownTime.tsx
        ├── useTranslation.ts
    └── 📁images
        ├── logo.png
        ├── payment.png
    └── 📁locales
        ├── ar.json
        ├── en.json
    └── 📁providers
        ├── ThemeProviderWrapper.tsx
    └── 📁redux
        └── 📁features
            ├── authSlice.ts
            ├── cartSlice.ts
            ├── exampleSlice.ts
            ├── languageSlice.ts
        └── 📁providers
            ├── ReduxProvider.tsx
        ├── rootReducer.ts
        ├── store.ts
    └── 📁shared
        └── 📁Button
            ├── alhazamButton.tsx
            ├── Button.tsx
            ├── ButtonCircle.tsx
            ├── ButtonCircle3.tsx
            ├── ButtonClose.tsx
            ├── ButtonPrimary.tsx
            ├── ButtonSecondary.tsx
            ├── ChooseLocation.tsx
            ├── CityArea.tsx
            ├── GoogleMap.tsx
            ├── Loyaltybtn.tsx
            ├── SearchCity.tsx
        └── 📁Checkbox
            ├── Checkbox.tsx
        └── 📁Footer
            ├── Footer.tsx
            ├── FooterBanner.tsx
            ├── Subscribe.tsx
        └── 📁Footer-default
            ├── Footer.tsx
            ├── FooterBanner.tsx
            ├── Subscribe.tsx
        └── 📁Heading
            ├── Heading.tsx
        └── 📁Input
            ├── Input.tsx
        └── 📁InputNumber
            ├── InputNumber.tsx
        └── 📁Logo
            ├── Logo.tsx
        └── 📁Model
            ├── Model.tsx
        └── 📁NextPrev
            ├── Next.tsx
            ├── NextBtn.tsx
            ├── NextPrev.tsx
            ├── Prev.tsx
            ├── PrevBtn.tsx
        └── 📁ProgressBar
            ├── ProgressBar.tsx
        └── 📁Radio
            ├── Radio.tsx
        └── 📁Select
            ├── Select.tsx
        └── 📁Slider
            ├── Slider.tsx
        └── 📁TextArea
            ├── TextArea.tsx
        └── 📁Toggle
            ├── Toggle.tsx
        ├── Badge.tsx
        ├── Card.tsx
        ├── FormItem.tsx
    └── 📁styles
        ├── global-old.css
        ├── global.css
    └── 📁utils
        ├── animationVariants.ts
        ├── AppConfig.ts
        └── utils.ts
    ├── .env
    ├── .env.example
    ├── .eslintignore
    ├── .eslintrc
    ├── .gitignore
    ├── CHANGELOG.md
    ├── commitlint.config.js
    ├── LICENSE
    ├── lint-staged.config.js
    ├── netlify.toml
    ├── next-env.d.ts
    ├── next-sitemap.config.js
    ├── next.config.mjs
    ├── package-lock.json
    ├── package.json
    ├── postcss.config.js
    ├── README.md
    ├── tailwind.config.js
    └── tsconfig.json
```

### Customization

You can easily configure Next js Boilerplate by making a search in the whole project with `FIXME:` for making quick customization. Here is some of the most important files to customize:

- `public/favicon.png.png`, `public/favicon.png`, `public/favicon.png` and `public/favicon.png`: your website favicon, you can generate from https://favicon.io/favicon-converter/
- `src/styles/global.css`: your CSS file using Tailwind CSS
- `src/utils/AppConfig.ts`: configuration file
- `next-sitemap.config.js`: sitemap configuration
- `.env`: default environment variables

You have access to the whole code source if you need further customization. The provided code is only example for you to start your project. The sky is the limit 🚀.

### Enable Edge runtime (optional)

The App Router folder is compatible with the Edge runtime. You can enable it by uncommenting the following lines `src/app/layouts.tsx`:

```tsx
// export const runtime = 'edge';
```

### Deploy to production

Generate a production build with:

```shell
$ npm run build or yarn build
```

It generates an optimized production build of the boilerplate. For testing the generated build, you can run:

```shell
$ npm run start or yarn start
```

The command starts a local server with the production build. Then, you can now open http://localhost:3000 with your favorite browser to see the project.

### Deploy to Netlify

Clone this repository on own GitHub account and deploy to Netlify in one click:

[![Netlify Deploy button](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=)

### Deploy to Vercel

Deploy this Next JS Boilerplate on Vercel in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=)

### VSCode information (optional)

If you are VSCode users, you can have a better integration with VSCode by installing the suggested extension in `.vscode/extension.json`. The starter code comes up with Settings for a seamless integration with VSCode. The Debug configuration is also provided for frontend and backend debugging experience.

With the plugins installed on your VSCode, ESLint and Prettier can automatically fix the code and show you the errors. Same goes for testing, you can install VSCode Jest extension to automatically run your tests and it also show the code coverage in context.

Pro tips: if you need a project wide type checking with TypeScript, you can run a build with <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> on Mac.

### Contributions

Everyone is welcome to contribute to this project. Feel free to open an issue if you have question or found a bug. Totally open to any suggestions and improvements.

---

Made with ♥ by [Devspherelabs | Themealchemy](https://www.innovotechnologies.com)
