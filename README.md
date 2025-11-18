# InkX 🚀

> **AI-Powered Content Generator** - Create high-quality content in seconds using Google's Gemini AI

![InkX Banner](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?style=for-the-badge&logo=tailwindcss)
![Gemini AI](https://img.shields.io/badge/Gemini-AI-orange?style=for-the-badge)

InkX is a production-ready, modern web application that leverages Google's Gemini AI to generate various types of content including blog articles, emails, social media captions, product descriptions, and more.

---

## ✨ Features

### 🎯 Core Capabilities
- **Multiple Content Types**: Blog articles, emails, social media captions, product descriptions, marketing copy, YouTube titles/descriptions, and freeform text
- **Tone Selection**: Choose from Formal, Creative, Friendly, Neutral, or Marketing tones
- **Flexible Word Count**: Generate content from 50 to 1000 words
- **Real-time Generation**: Fast AI-powered content creation using Gemini 1.5 Flash

### 🎨 User Experience
- **Modern UI**: Clean, minimal design with smooth animations
- **Dark Mode**: Full dark theme support with system preference detection
- **Responsive Design**: Mobile-first approach, works perfectly on all devices
- **Toast Notifications**: Real-time feedback for all actions
- **History Management**: LocalStorage-based history with delete and clear options
- **One-Click Actions**: Copy to clipboard and download generated content

### 🔧 Technical Excellence
- **TypeScript**: 100% type-safe codebase
- **Next.js 15**: Latest App Router with Server Components
- **TailwindCSS**: Utility-first styling with custom design system
- **Modular Architecture**: Clean separation of concerns
- **Production Ready**: Optimized for Vercel deployment
- **SEO Optimized**: Meta tags and semantic HTML

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.17 or later
- **npm** or **yarn** package manager
- **Gemini API Key** ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd InkX
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:
   ```bash
   touch .env.local
   ```

   Add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   > **Getting your API Key:**
   > 1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   > 2. Sign in with your Google account
   > 3. Click "Create API Key"
   > 4. Copy the key and paste it in your `.env.local` file

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
InkX/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts          # Gemini API integration
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with providers
│   └── page.tsx                  # Main dashboard page
├── components/
│   ├── ui/
│   │   ├── Button.tsx            # Reusable button component
│   │   ├── Card.tsx              # Card container component
│   │   ├── Loading.tsx           # Loading spinner
│   │   ├── Select.tsx            # Select dropdown component
│   │   ├── Textarea.tsx          # Textarea input component
│   │   ├── Toast.tsx             # Toast notification component
│   │   └── ToastContainer.tsx    # Toast container
│   ├── ContentGenerator.tsx      # Main content generation form
│   ├── Header.tsx                # App header with branding
│   ├── HistoryPanel.tsx          # History sidebar
│   └── ThemeToggle.tsx           # Dark mode toggle
├── contexts/
│   └── ThemeContext.tsx          # Theme context provider
├── hooks/
│   ├── useLocalStorage.ts        # LocalStorage hook
│   └── useToast.ts               # Toast notification hook
├── lib/
│   ├── constants.ts              # App constants and options
│   └── utils.ts                  # Utility functions
├── types/
│   └── index.ts                  # TypeScript type definitions
├── .env.local                    # Environment variables (create this)
├── .gitignore                    # Git ignore rules
├── next.config.js                # Next.js configuration
├── package.json                  # Dependencies
├── postcss.config.js             # PostCSS configuration
├── tailwind.config.ts            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

---

## 🎨 Usage Guide

### Generating Content

1. **Select Content Type**: Choose from 7 different content types
2. **Choose Tone**: Pick the tone that matches your needs
3. **Set Word Count**: Select target word count (50-1000 words)
4. **Enter Prompt**: Describe what you want to generate
5. **Click Generate**: AI will create your content in seconds

### Managing History

- **View History**: All generated content appears in the right sidebar
- **Copy Content**: Click the copy icon to copy any historical item
- **Delete Item**: Remove individual items from history
- **Clear All**: Remove all history items at once

### Theme Toggle

- Click the sun/moon icon in the header to switch between light and dark modes
- Theme preference is automatically saved to localStorage

---

## 🛠 Technology Stack

| Category | Technology |
|----------|-----------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | TypeScript 5.6 |
| **Styling** | TailwindCSS 3.4 |
| **AI Provider** | Google Gemini AI (1.5 Flash) |
| **Icons** | Lucide React |
| **State Management** | React Hooks + Context API |
| **Storage** | LocalStorage (History) |
| **Deployment** | Vercel (recommended) |

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository

3. **Configure Environment Variables**
   - Add `GEMINI_API_KEY` in the Vercel dashboard
   - Go to Settings → Environment Variables

4. **Deploy**
   - Vercel will automatically build and deploy your app
   - Your app will be live at `your-app.vercel.app`

### Manual Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |

---

## 🎯 Content Types Supported

| Type | Description | Use Case |
|------|-------------|----------|
| 📝 **Blog Article** | Long-form content | Blog posts, articles, guides |
| ✉️ **Email Draft** | Professional emails | Business communication |
| 📱 **Social Media Caption** | Engaging posts | Instagram, Twitter, LinkedIn |
| 🛍️ **Product Description** | Compelling product copy | E-commerce listings |
| 📢 **Marketing Copy** | Persuasive text | Ads, landing pages |
| 🎥 **YouTube Title & Description** | Video metadata | YouTube videos |
| ✨ **Freeform Text** | Custom generation | Any text content |

---

## 🎨 Color Palette

```css
/* Primary Colors */
Primary: #0ea5e9 (Sky Blue)
Primary Dark: #0284c7

/* Dark Mode */
Background: #020617 (Dark Navy)
Surface: #0f172a
Border: #1e293b

/* Light Mode */
Background: #ffffff
Surface: #f8fafc
Border: #e2e8f0
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🐛 Troubleshooting

### API Key Issues
- Ensure your `.env.local` file is in the root directory
- Verify the API key is correct (no extra spaces)
- Restart the development server after adding the API key

### Build Errors
- Delete `.next` folder and `node_modules`
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

### Dark Mode Not Working
- Check if localStorage is enabled in your browser
- Clear browser cache and reload

---

## 📧 Support

For support, please open an issue on GitHub or contact the maintainers.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React Framework
- [Google Gemini AI](https://ai.google.dev/) - AI Content Generation
- [TailwindCSS](https://tailwindcss.com/) - Styling Framework
- [Lucide Icons](https://lucide.dev/) - Beautiful Icons

---

<div align="center">

**Built with ❤️ using Next.js and Gemini AI**

[⬆ Back to Top](#inkx-)

</div>

