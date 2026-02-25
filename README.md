# Starr-Brianna — Personal Brand Website

A complete personal brand website for Starr-Brianna: creator, organizer, storyteller, and strategist based in Maryland.

## Tech Stack

- **HTML/CSS/JS** — static site, no build tools required
- **Google Fonts** — Playfair Display, DM Sans, Cormorant Garamond
- **Deployable to** Vercel, Netlify, or any static host

## Site Structure

| File | Page |
|------|------|
| `index.html` | Home — hero, services overview, CTA, lead magnet |
| `about.html` | About — story, faith, beauty & order, contact teaser |
| `services.html` | Work With Me — organizing, digital/branding, experiences |
| `writing.html` | Writing/Journal — Substack embed, blog posts |
| `contact.html` | Contact — inquiry form, email, phone, FAQ |
| `css/style.css` | Main stylesheet and design system |
| `css/responsive.css` | Mobile/tablet responsive styles |
| `js/main.js` | Navigation, forms, scroll animations |

## Placeholders to Replace

Search for `[BRACKETS]` across all HTML files. Key placeholders:

### Media
- `[HERO_PHOTO]` — Main hero portrait photo
- `[HERO_VIDEO]` — Hero video embed (YouTube/Vimeo iframe or HTML5 video)
- `[ABOUT_HERO]` — About page hero image
- `[ABOUT_PORTRAIT_PHOTO]` — About page portrait
- `[POST_1_IMAGE]` through `[POST_4_IMAGE]` — Journal post images

### Content
- `[MY_STORY]` — Personal story text
- `[BEAUTY_ORDER_TEXT]` — "Heart for beauty and order" section
- `[FAITH_TEXT]` — Faith-rooted grounding section
- `[THREAD_TEXT]` — "The thread connecting everything" section
- `[FREE_RESOURCE_TITLE]` — Lead magnet resource name
- `[RESOURCE_DESCRIPTION]` — Brief description of the free resource
- `[POST_1_TITLE]` through `[POST_4_TITLE]` — Journal post titles
- `[POST_1_DATE]` through `[POST_4_DATE]` — Journal post dates
- `[POST_1_EXCERPT]` through `[POST_4_EXCERPT]` — Journal post excerpts

### Links & Contact
- `[EMAIL_ADDRESS]` — Contact email
- `[PHONE_NUMBER]` — Phone number
- `[SUBSTACK_URL]` — Substack publication URL
- `[INSTAGRAM_URL]` — Instagram profile URL
- `[GIVING_ROOM_URL]` — The Giving Room website URL
- `[SITE_URL]` — Live site URL (for OG tags)
- `[OG_IMAGE_URL]` — Open Graph share image

## Deployment

1. Replace all `[PLACEHOLDER]` values with real content
2. Add images to the project directory
3. Deploy to Vercel or Netlify by pointing to this directory
4. No build step needed — it's pure HTML/CSS/JS

## Design System

- **Background:** `#FEFCF9` (warm cream)
- **Text:** `#1A1A1A`
- **Accent:** `#8B7355` (warm taupe)
- **Secondary:** `#C4A882`
- **Fonts:** Playfair Display (headings), DM Sans (body), Cormorant Garamond (accent/italic)

## Forms

Forms currently use client-side validation only. To make them functional, integrate with:
- [Formspree](https://formspree.io) — add `action="https://formspree.io/f/YOUR_ID"` to form tags
- [Netlify Forms](https://docs.netlify.com/forms/setup/) — add `netlify` attribute to form tags
- Or any backend/serverless form handler
