# Shifat Bin Azam — Portfolio

A responsive, dark editorial-style developer portfolio built with Next.js, TypeScript and custom CSS. Designed for Vercel deployment and easy editing in Vercel v0.

## 1. Personalize before publishing
Contact email is configured as `shifatjim246@gmail.com`.
- LinkedIn is configured as `https://www.linkedin.com/in/shifat-jim-45b713457`.
- Review every project description and repository URL. The EcoSafe-VLM and EasyMove links are placeholders until you add the exact public repositories.
- Add a real PDF CV as `public/resume.pdf` only after you have one. Add a resume link/button if desired.
- Replace the metadata URL in `app/layout.tsx` with your deployed domain.
- Add a professional headshot only if you want one; the current design intentionally uses an abstract monogram.

## 2. Run locally
Install Node.js 20 or newer, then:
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## 3. Deploy to Vercel
1. Create a GitHub repository and push this folder.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import your GitHub repository.
4. Keep the detected Next.js settings and click **Deploy**.
5. Add your custom domain if you have one.

## 4. Use Vercel v0
Open v0 and import/attach this project. Suggested prompt:
> Refine this existing Next.js portfolio without changing the factual content. Keep its dark charcoal and restrained lime visual identity, editorial typography, responsive layout, accessible contrast, and lightweight motion. Improve micro-interactions and mobile navigation. Do not invent employment, awards, metrics, clients, or project outcomes. Keep all content editable in the existing React components.

## Notes
- No fabricated job experience, impact metrics, awards or client claims are included.
- The contact email, LinkedIn and GitHub profile are configured. Review the EcoSafe-VLM and EasyMove repository links and add your final deployed domain before publishing.
- External Google Fonts are used for typography; system fallbacks are defined.
