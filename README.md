# The website

A TanStack Start site, connected to AI Studio. A push to `main` shows up in the AI Studio preview. Nothing goes live until someone presses Publish there.

## Run it

```sh
npx bun install
npx vite dev      # work on it
npx vite build    # the real build
npx vite preview  # look at the real build
npx tsc --noEmit && npx eslint src
```

## Where things are

| Change                                                 | File                                  |
| ------------------------------------------------------ | ------------------------------------- |
| Name, email, phone, prices, social and app store links | `src/content/site.ts`                 |
| Words on a page                                        | `src/content/pages/<page>.ts`         |
| Words that change when a visitor clicks                | `src/content/widgets/<page>.ts`       |
| Words shared by several pages                          | `src/content/shared.ts`               |
| Menu and footer                                        | `src/content/nav.ts`                  |
| Page addresses                                         | `src/content/routes.ts`               |
| Search titles and descriptions                         | `src/content/seo.ts`                  |
| Colors, corners, shadows                               | `src/styles/tokens.css`               |
| Logo, icon, share picture                              | `public/brand/`, `public/favicon.png` |
| Photos and clips                                       | `public/photos/`, `public/video/`     |

Pages are in `src/views`, sections used by more than one page in `src/sections`, pictures of the app in `src/screens`. What a page does when clicked is in `src/views/<page>.state.ts`. A line break in a title is written `\n`.

## Put another brand on it

1. `src/content/site.ts`: name, company, domain, email, phone, prices.
2. `src/styles/tokens.css`: change the one number `--hue`. 164 is green, 262 is blue, 300 is purple.
3. `public/brand/` and `public/favicon.png`: swap the files, keep the names.
4. `src/content/site.ts`, `modules`: set a page to `false` to switch it off. Its menu items and sitemap entry go too, and its address shows "page not found".
5. Search the build for the old name: `grep -ri "old name" dist/client`.

## Rules

- Words never go straight into a component, and a component never holds a brand color or a page address.
- Links use a page's id: `<SiteLink to="pricing">`.
- No keys or passwords in this repo. They belong in AI Studio, under Secrets.
- Never force push. AI Studio reads this history.
