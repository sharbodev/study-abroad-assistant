# 🔑 Getting Your Free Gemini API Key

Follow these simple steps to get your free Google Gemini API key:

## Step 1: Go to Google AI Studio

Visit: [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)

## Step 2: Sign In

Sign in with your Google account (Gmail)

## Step 3: Create API Key

1. Click the **"Create API Key"** button
2. Select **"Create API key in new project"** (or use an existing project)
3. Your API key will be generated instantly

## Step 4: Copy Your Key

Click the copy button to copy your API key. It will look something like:

```
AIzaSyB1234567890abcdefghijklmnopqrstuvwxyz
```

## Step 5: Add to Your Project

1. Open your project folder
2. Create a file named `.env.local` (if it doesn't exist)
3. Add this line:

```
GEMINI_API_KEY=AIzaSyB1234567890abcdefghijklmnopqrstuvwxyz
```

Make sure to replace the example key with YOUR actual key!

## Step 6: Restart Development Server

If your dev server is running, stop it (`Ctrl+C`) and start it again:

```bash
npm run dev
```

## ✅ You're Done!

Your AI features should now work. Try the Essay Helper or Mental Health chat to test it.

## 🚨 Important Notes

- **Keep your API key secret!** Never share it or commit it to GitHub
- **Never add the `VITE_` prefix** to the key name: Vite puts such values into the public website
- The free tier includes generous limits (60 requests per minute)
- If you hit rate limits, just wait a minute and try again
- For production deployment on Vercel, add the API key in the Vercel dashboard under Settings → Environment Variables

## 🆘 Troubleshooting

**Error: "API key not configured"**
- Make sure `.env.local` file exists in the root folder
- Check that the file contains: `GEMINI_API_KEY=your_key`
- Restart the dev server

**Error: "Rate limit reached"**
- You've made too many requests too quickly
- Refresh the page to reset the session counter
- Consider upgrading to a paid tier if needed for production

**AI is not responding**
- Check your internet connection
- Verify your API key is correct
- Check browser console for error messages
