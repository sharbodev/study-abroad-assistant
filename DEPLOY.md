# Deploy Study Abroad Assistant

## Option 1: Vercel (Recommended — Free & Easy)

1. **Push your code to GitHub** (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/study-abroad-assistant.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign up (free with GitHub)
   - Click "Add New Project" → Import your `study-abroad-assistant` repo
   - Vercel auto-detects Vite. Leave settings as default.
   - Click **Deploy**

3. **Done!** You'll get a URL like `study-abroad-assistant.vercel.app`

---

## Option 2: Netlify

> The AI features use a Vercel Function (`api/ai.ts`), so they work only on Vercel.

1. Push to GitHub (same as above)

2. Go to [netlify.com](https://netlify.com) → "Add new site" → "Import an existing project"

3. Connect GitHub and select your repo

4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`

5. Add a file `public/_redirects` with:
   ```
   /*    /index.html   200
   ```

6. Deploy!

---

## Local Build Test

Before deploying, test the production build locally:

```bash
cd Desktop\study-abroad-assistant
npm run build
npx serve dist
```

Then open http://localhost:3000
