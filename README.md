# Study Abroad Assistant 🌍✈️

An AI-powered platform helping teenagers from underserved communities apply to study abroad for free.

## 🚀 Features

### 🎯 Core Features
- **💰 Scholarship Finder**: Search scholarships with AI-powered matching
- **🏫 College Research**: Discover universities with generous financial aid
- **✍️ Essay Helper**: AI brainstorming and feedback for personal statements
- **📚 SAT & IELTS Prep**: Free resources + AI tutor + personalized study plans
- **📋 CSS Profile Assistant**: AI-powered guidance for financial aid applications
- **⏰ Time Management**: AI deadline tracking and personalized schedules
- **💚 Mental Health Support**: Empathetic AI chat for stress and anxiety

### ✨ NEW: Chat Session Management
- **💾 Auto-Save Conversations**: All your AI chats are automatically saved
- **📚 Chat History**: Access previous conversations anytime
- **🔄 Continue Where You Left Off**: Resume your study plans, essay brainstorms, and more
- **🗂️ Organize Sessions**: Rename and manage your chat sessions
- **No Sign-Up Required**: Everything saved locally in your browser instantly

## 🛠️ Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Your Free Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

### 3. Add API Key to Environment

Create a `.env.local` file in the root directory:

```bash
VITE_GEMINI_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your actual API key from step 2.

### 4. Run Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

## 🚀 Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variable:
   - Key: `VITE_GEMINI_API_KEY`
   - Value: Your Gemini API key
5. Deploy!

## 🤖 AI Features

### Essay Helper
- **Brainstorm**: Chat with AI to discover compelling essay topics
- **Get Feedback**: Paste your essay and receive detailed, constructive feedback
- **Tips**: Writing guidelines and common prompts

### Mental Health Support
- Empathetic AI conversation for stress and anxiety
- Quick prompts for common concerns
- Crisis resources and professional help information

### Test Prep
- **AI Tutor**: Ask questions, get explanations, request practice problems
- **Study Plan Generator**: Personalized SAT/IELTS study schedule
- **Free Resources**: Curated links to Khan Academy, College Board, IELTS materials

### Scholarship Advisor
- AI-powered personalized scholarship recommendations
- Browse and filter scholarship database
- Application strategy suggestions

## 📝 Adding Your Own Scholarship Data

Currently, the app uses sample scholarship data. To add real scholarships:

1. Open `src/data/scholarships.ts`
2. Add scholarships in this format:

```typescript
{
  id: 'unique-id',
  name: 'Scholarship Name',
  country: 'Country',
  amount: 'Full tuition + living costs',
  deadline: 'Month Day',
  description: 'Brief description',
  eligibility: 'Who can apply'
}
```

## 🌐 Tech Stack

- **Frontend**: React + TypeScript + Vite
- **AI**: Google Gemini API
- **Styling**: Custom CSS with modern design
- **Deployment**: Vercel

## 💡 Future Enhancements

- User accounts and progress tracking
- Push notifications for deadlines
- Community forum for students
- Video tutorials
- Multi-language support (Kyrgyz, Russian, English)
- Mobile app

## 🙏 Contributing

This is a passion project to help students from underserved communities. Contributions are welcome!

## 📄 License

MIT License - Use this to help students!

---

**Made with ❤️ for students who dream of studying abroad**
