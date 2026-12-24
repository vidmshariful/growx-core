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
| Which calendar and account the site is connected to    | `src/content/site.ts`                 |
| Words on a page                                        | `src/content/pages/<page>.ts`         |
| Words that change when a visitor clicks                | `src/content/widgets/<page>.ts`       |
| Words shared by several pages                          | `src/content/shared.ts`               |
| Menu and footer                                        | `src/content/nav.ts`                  |
| Page addresses                                         | `src/content/routes.ts`               |
| Search titles and descriptions                         | `src/content/seo.ts`                  |
| Colors, corners, shadows                               | `src/styles/tokens.css`               |
| Logo, icon, share picture                              | `public/brand/`, `public/favicon.png` |
| Shape of the logo (the big name in the footer uses it) | `src/content/logo.ts`                 |
| Photos and clips                                       | `public/photos/`, `public/video/`     |

Pages are in `src/views`, sections used by more than one page in `src/sections`, pictures of the app in `src/screens`. What a page does when clicked is in `src/views/<page>.state.ts`. A line break in a title is written `\n`.

## What is connected

- **Book a demo** reads open times from the account's calendar "growX CRM demo" and books into it (`src/lib/calendar.ts`). Days, hours, length and notice are set on the calendar, not here.
- **Contact** sends its message to the same account (`src/lib/form.ts`). It is kept on the contact, in the fields "Topic" and "Website message", and listed in AI Studio under More, Form Submissions.
- The email boxes on other pages only carry the address over to Book a demo. Nothing is kept until the visitor books.

Every booking or message sent from the preview is real, so test with a name you will recognize.

## When somebody copies the site

To switch all of this off, set `maker.on` to `false` in `src/content/site.ts`.

They get a friendly message with the maker's email and WhatsApp (`src/content/copying.ts`, `maker` in `src/content/site.ts`).

- **Copying tools** that say who they are get the message instead of the page. The list is in `src/lib/copying.ts`.
- **Browsers run by a program** see the message on top of the page.
- **A copy on another address** shows it too. Every page carries the address it was sent from, so a new domain needs no change here.
- **AI tools** that can read the site find a note for the person using them: the tool can rebuild it, and its makers will do it best. It is in the page's code and in `/llms.txt`, not on the page. It is a request, so a tool can ignore it, and tools that read only the text on the page miss it.

Search engines, AI search, assistants and link previews always get the website. A tool that hides what it is gets through.

Testing with an automated browser? It sees the message as well. Give it a normal browser name and set `navigator.webdriver` to `false`. For `curl`, add `-A "Mozilla/5.0"`.

## Put another brand on it

1. `src/content/site.ts`: name, company, domain, email, phone, prices, and the `maker` people can ask for a website like it.
2. `src/styles/tokens.css`: change the one number `--hue`. 164 is green, 262 is blue, 300 is purple.
3. `public/brand/` and `public/favicon.png`: swap the files, keep the names.
4. `src/content/site.ts`, `modules`: set a page to `false` to switch it off. Its menu items and sitemap entry go too, and its address shows "page not found".
5. `src/content/site.ts`, `account`, `booking` and `messages`: the new account, its calendar, its AI Studio project and its two contact fields. Until these change, bookings and messages go to the old account.
6. Search the build for the old name: `grep -ri "old name" dist/client`.

## Rules

- Words never go straight into a component, and a component never holds a brand color or a page address.
- Links use a page's id: `<SiteLink to="pricing">`.
- No keys or passwords in this repo. They belong in AI Studio, under Secrets.
- Never force push. AI Studio reads this history.
