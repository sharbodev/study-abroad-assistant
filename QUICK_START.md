# 🚀 Quick Start Guide

## Get Your AI Features Working in 5 Minutes

### Step 1: Get API Key (2 minutes)

1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key

### Step 2: Add API Key (1 minute)

Open the file `.env.local` in your project root and paste your key:

```
VITE_GEMINI_API_KEY=paste_your_key_here
```

### Step 3: Run the App (2 minutes)

```bash
npm install
npm run dev
```

Open http://localhost:5173

### Step 4: Test AI Features

Try these:

1. **Essay Helper** → Brainstorm tab → Ask "Help me find an essay topic"
2. **Mental Health** → Click "Start a Conversation"
3. **Test Prep** → Study Plan tab → Generate a plan
4. **Scholarships** → Switch to "AI Scholarship Advisor"

## ✅ You're Done!

If everything works, you're ready to deploy!

## 🚀 Deploy to Vercel

```bash
# Push to GitHub
git add .
git commit -m "Add AI features"
git push

# Then on Vercel:
# 1. Import your repo
# 2. Add environment variable: VITE_GEMINI_API_KEY = (your key)
# 3. Deploy!
```

## ❓ Troubleshooting

**"API key not configured" error?**
- Check `.env.local` exists
- Restart the dev server with `npm run dev`

**AI not responding?**
- Check internet connection
- Verify API key is correct in `.env.local`
- Check browser console for errors

**Still stuck?**
- Read [API_KEY_SETUP.md](./API_KEY_SETUP.md) for detailed instructions
- Read [README.md](./README.md) for full documentation

---

**Happy building! 🎉**
