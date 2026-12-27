# pdf-generate

A sample invoice that downloads as a PDF, created entirely in the browser. Built with React, TypeScript, Vite and Tailwind CSS.

**Live site:** https://kabeerchaturvedi.com/pdf-generate/

## How it works

`html2canvas` takes a picture of the invoice on the page, and `jsPDF` places that picture on an A4 page and saves it as `invoice.pdf`. No server is involved. Because the PDF holds an image, its text can't be selected.

The invoice content is fixed sample text. To change it, edit `pdf-app/src/components/invoice.tsx`.

## Run it locally

You need Node.js 22. The app lives in the `pdf-app` folder.

```bash
cd pdf-app
npm install
npm run dev
```

`npm run build` writes the production files to `pdf-app/dist`.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through [`deploy.yml`](.github/workflows/deploy.yml). The repository's Pages source must be set to **GitHub Actions**.
