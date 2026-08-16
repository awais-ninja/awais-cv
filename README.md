# Awais Ahmad — Professional Portfolio

A premium personal CV and portfolio website for **Awais Ahmad**, built for UK recruiters, hiring managers and professional networking.

The site presents a multidisciplinary profile across office administration, digital operations, IT support, digital marketing, client services and project management.

## Technologies

- Next.js (App Router)
- React
- JavaScript
- Tailwind CSS
- lucide-react
- [React Bits](https://reactbits.dev/) for motion, cards and background effects

The site is mostly static, has no database, and is ready to deploy to Vercel.

## Development setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Vercel deployment

1. Push the project to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Leave the default Next.js build settings.
4. Set `NEXT_PUBLIC_SITE_URL` to your live domain, for example `https://your-domain.vercel.app`.
5. Deploy.

Copy `.env.example` to `.env.local` for local environment variables.

## Where to put your profile photograph

Place a professional photograph at:

```text
public/images/profile.jpg
```

Until that file exists, the hero visual shows the initials **AA**. No broken image is displayed.

## Where to put your CV PDF

Place the CV at:

```text
public/Awais-Ahmad-CV.pdf
```

The **Download CV** buttons appear automatically once this file exists. They stay hidden if the PDF is missing, so visitors never see a broken download.

## Where to change contact information

Edit `data/site.js` to update:

- name
- location
- phone
- email
- LinkedIn URL
- page title and description
- contact form endpoint

LinkedIn is currently set to:

```text
https://www.linkedin.com/in/awais-ahmad-mirza/
```

## How to add projects

Edit `data/projects.js`.

Each project can include:

- `name`
- `category`
- `description`
- `skills`
- `url` (optional — leave empty if there is no public link)
- `image` (optional)

## How to add experience

Edit `data/experience.js`.

Add a new object with company, role, dates, description, responsibilities, skills and `categories` for the client-side filters:

- `administration`
- `it`
- `marketing`
- `security`

## How to modify skills

Edit `data/skills.js` to add, remove or regroup capabilities.

Related content also lives in:

- `data/capabilities.js` — capability cards, highlights and “What I Bring”
- `data/education.js` — degrees and the MSc research project
- `data/certifications.js` — licences and training. Optional fields: `issuer`, `date`, `credentialUrl`

## How to connect the contact form later

The form already validates on the front end.

To connect an email backend later, set one of the following:

1. `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` in `.env.local` or Vercel
2. `contactFormEndpoint` in `data/site.js`

Supported later options include:

- Formspree
- Resend
- a Next.js API route
- another email provider

If no endpoint is configured, the form shows a graceful message and provides the direct email address, plus a pre-filled `mailto:` option.

Do not commit API secrets to the repository. If you add a server route later, keep keys in environment variables only.

## React Bits

Selected [React Bits](https://reactbits.dev/) components live in `components/react-bits/` and are used sparingly so the site stays corporate rather than flashy:

- `LightRays` — subtle gold light in the hero
- `SplitText` and `ShinyText` — hero heading
- `Magnet` — primary buttons
- `SpotlightCard` — highlights, “What I Bring”, contact and CTA cards
- `CountUp` — 5+ years highlight
- `FadeContent` — section entrance
- `GlareHover` — project cards
- `ClickSpark` — gold click sparks across the page

Animations respect `prefers-reduced-motion`.

## Project structure

```text
app/                  App Router pages, metadata, sitemap, robots and OG image
components/           Reusable UI sections
components/react-bits React Bits motion components
data/                 Experience, skills, projects, education and site config
lib/                  Helpers and file-existence checks
public/               CV PDF and profile photograph
```

## Accessibility and SEO

- Semantic HTML and keyboard-accessible navigation
- British English (`en-GB`)
- Open Graph, Twitter, canonical, robots and sitemap support
- Person JSON-LD structured data
- Reduced-motion support
- Favicon and generated social images
