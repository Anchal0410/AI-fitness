# AI Fitness Coach App 🏋️‍♂️

An AI-powered fitness assistant built with Next.js that generates personalized workout and diet plans using Large Language Models (LLMs). Features voice synthesis and AI image generation for an immersive user experience.

## 🚀 Features

### User Input
- **Personal Details**: Name, Age, Gender
- **Physical Stats**: Height & Weight
- **Fitness Preferences**:
  - Fitness Goal (Weight Loss, Muscle Gain, Maintain, Endurance, Strength)
  - Current Fitness Level (Beginner, Intermediate, Advanced)
  - Workout Location (Home, Gym, Outdoor)
  - Dietary Preferences (Vegetarian, Non-Vegetarian, Vegan, Keto)
- **Optional Fields**: Medical history, stress level

### AI-Powered Features

#### 🧠 Personalized Plan Generation
- **Workout Plan**: 7-day routines with exercises, sets, reps, and rest times
- **Diet Plan**: Complete daily meal breakdown with macros
- **AI Tips**: Lifestyle and posture recommendations
- **Motivation**: AI-generated motivational quotes

#### 🔊 Voice Features
- Text-to-Speech powered by ElevenLabs
- Read workout plan aloud
- Read diet plan aloud
- Natural, high-quality voice synthesis

#### 🖼️ Image Generation
- AI-generated images for exercises (using DALL-E 3)
- AI-generated images for meals
- Visual representation of workouts and food items
- Professional, realistic imagery

### Additional Features
- 📄 **Export to PDF**: Download complete plan
- 🌗 **Dark/Light Mode**: Toggle theme preference
- 💾 **Local Storage**: Save plans automatically
- 🔄 **Regenerate**: Create new plans anytime
- ⚡ **Smooth Animations**: Framer Motion integration
- 📱 **Responsive Design**: Works on all devices

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | Next.js 14 (App Router), React 18, TypeScript |
| **Styling** | Tailwind CSS |
| **AI APIs** | OpenAI GPT-4, DALL-E 3 |
| **Voice** | ElevenLabs TTS API |
| **Animation** | Framer Motion |
| **Icons** | Lucide React |
| **PDF Export** | jsPDF, html2canvas |
| **HTTP Client** | Axios |

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- API Keys for:
  - OpenAI (GPT-4 and DALL-E access)
  - ElevenLabs (for text-to-speech)

## 🚦 Installation & Setup

### 1. Clone or Create the Project

```bash
# If starting fresh, the files are already created
cd fitness-coach-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API keys:

```env
# Required
OPENAI_API_KEY=sk-your-openai-api-key-here

# Required for voice features
ELEVENLABS_API_KEY=your-elevenlabs-api-key-here

# Optional: Alternative AI providers
ANTHROPIC_API_KEY=your-anthropic-key-here
GOOGLE_API_KEY=your-google-api-key-here
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔑 Getting API Keys

### OpenAI API Key
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up or log in
3. Navigate to API Keys section
4. Create new secret key
5. Copy and paste into `.env.local`

### ElevenLabs API Key
1. Go to [elevenlabs.io](https://elevenlabs.io)
2. Sign up for free account
3. Go to Profile Settings → API Keys
4. Copy your API key
5. Paste into `.env.local`

## 📁 Project Structure

```
fitness-coach-app/
├── app/
│   ├── api/
│   │   ├── generate-plan/
│   │   │   └── route.ts          # AI plan generation endpoint
│   │   ├── text-to-speech/
│   │   │   └── route.ts          # Voice synthesis endpoint
│   │   └── generate-image/
│   │       └── route.ts          # Image generation endpoint
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page component
├── components/
│   ├── FitnessPlan.tsx          # Plan display component
│   ├── ImageModal.tsx           # Image popup component
│   ├── ThemeProvider.tsx        # Theme context
│   ├── ThemeToggle.tsx          # Dark mode toggle
│   └── UserForm.tsx             # Input form component
├── .env.example                  # Environment template
├── .env.local                    # Your API keys (create this)
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS config
├── tailwind.config.js           # Tailwind configuration
└── tsconfig.json                # TypeScript config
```

## 🎯 Usage Guide

### 1. Fill Out Your Details
- Enter personal information in the form
- Select your fitness goals and preferences
- Optionally add medical history

### 2. Generate Your Plan
- Click "Generate My Fitness Plan"
- Wait for AI to create your personalized plan
- Plan is automatically saved to browser storage

### 3. Explore Features
- **Listen**: Click "Read Workout Plan" or "Read Diet Plan" to hear it
- **Visualize**: Click on any exercise or meal to see an AI-generated image
- **Export**: Download your plan as a PDF
- **Regenerate**: Create a new plan with different parameters

### 4. Toggle Dark Mode
- Click the moon/sun icon in the header
- Preference is saved automatically

## ⚙️ Configuration Options

### Switching AI Providers

The app is configured for OpenAI by default, but you can modify the API routes to use:
- **Anthropic Claude**: Better for detailed, nuanced responses
- **Google Gemini**: Alternative with competitive pricing
- **XAI**: Another option for plan generation

### Customizing Voice
Edit `app/api/text-to-speech/route.ts` to change:
- Voice ID (ElevenLabs has multiple voices)
- Stability and similarity settings
- Model selection

### Image Generation Alternatives
Replace OpenAI DALL-E with:
- **Replicate**: Various image models
- **Stability AI**: Stable Diffusion models
- Configure in `app/api/generate-image/route.ts`

## 🐛 Troubleshooting

### "API key not configured" error
- Ensure `.env.local` file exists
- Check API keys are correctly copied
- Restart development server after adding keys

### Images not generating
- Verify OpenAI API key has DALL-E access
- Check API quota and billing
- Try alternative image generation services

### Voice not working
- Confirm ElevenLabs API key is valid
- Check API rate limits
- Ensure browser supports audio playback

### PDF export issues
- Allow browser to show pop-ups
- Check browser console for errors
- Try different browser if issue persists

## 📝 Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
- Works on any Node.js hosting (Netlify, Railway, Render)
- Add environment variables in platform settings
- Build command: `npm run build`
- Start command: `npm start`

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Acknowledgments

- OpenAI for GPT-4 and DALL-E APIs
- ElevenLabs for voice synthesis
- Next.js team for the amazing framework
- Tailwind CSS for styling utilities

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Check the troubleshooting section
- Review API provider documentation

---

**Built with ❤️ using Next.js and AI**
