# Nishika Kansal: portfolio

A portfolio for equity research recruiters, designed as a dark Excel workbook. Built with Next.js, Tailwind CSS and Three.js.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit it

- Facts and photo list: `content/profile.ts`
- Recruiter roles: `content/roles.ts`
- Marketing concepts: `content/marketing.ts`
- Photos: `public/interests`

## Useful links

- `?role=audit` or `?role=corpfin` opens the page for that kind of recruiter
- `?marketing=on` opens every marketing note
- `/resume` is the printable résumé

## Deploy

Import the repository in Vercel. The defaults work and no settings are needed. For a custom domain, set `NEXT_PUBLIC_SITE_URL` to the full address.
