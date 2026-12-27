# Riverside Woodworks RVA

The website for riversidewoodworksrva.com. It's a React + Vite site, hosted on GitHub Pages.

## Editing the site

The site's text, contact info and gallery list all live in `src/content.js`. Gallery photos go in `public/gallery/`.

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build into dist/
```

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.

## Domain and HTTPS setup (one time)

1. **GitHub → repo Settings → Pages:** set *Source* to **GitHub Actions**.
2. **Your registrar's DNS settings:** delete any default parking or forwarding records, then add:

   | Type  | Host / Name | Value                         |
   |-------|-------------|-------------------------------|
   | A     | @           | 185.199.108.153               |
   | A     | @           | 185.199.109.153               |
   | A     | @           | 185.199.110.153               |
   | A     | @           | 185.199.111.153               |
   | AAAA  | @           | 2606:50c0:8000::153           |
   | AAAA  | @           | 2606:50c0:8001::153           |
   | AAAA  | @           | 2606:50c0:8002::153           |
   | AAAA  | @           | 2606:50c0:8003::153           |
   | CNAME | www         | tuckerlarrabee.github.io      |

3. **Settings → Pages → Custom domain:** enter `riversidewoodworksrva.com` and save. The DNS check should pass.
4. Wait for the certificate (usually 15–60 min, up to 24h). Then check **Enforce HTTPS**.
5. (Recommended) **Your GitHub profile Settings → Pages → Add a domain:** verify the domain with the TXT record GitHub gives you. This stops anyone else from claiming it.
