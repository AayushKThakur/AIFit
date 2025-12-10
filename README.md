# AIFit - AI-Powered Fitness Coach

AIFit is a modern, AI-driven fitness application that provides personalized workout routines, progress tracking, and comprehensive fitness guidance. Built with React, TypeScript, and Supabase, it offers a seamless experience for users looking to transform their fitness journey.

## 🚀 Features

- **AI-Powered Workouts**: Personalized exercise routines tailored to your goals and fitness level
- **Progress Tracking**: Monitor your transformation with before/after comparisons
- **Interactive Demo**: Experience AIFit's capabilities firsthand
- **User Authentication**: Secure user accounts with Supabase
- **Responsive Design**: Optimized for all devices with a modern UI
- **Real-time Analytics**: Track workouts, calories, and performance metrics

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: ShadCN/UI, Tailwind CSS
- **Animations**: Framer Motion
- **Backend**: Supabase
- **State Management**: TanStack Query
- **Routing**: React Router
- **Forms**: React Hook Form with Zod validation

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account (for database and authentication)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd AIFit
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**

   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:8080`

## 🏗️ Build & Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deployment Options

#### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
3. Deploy automatically on push

#### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Add environment variables in Netlify dashboard

#### Manual Deployment
- Build the project: `npm run build`
- Deploy the `dist` folder to your hosting provider

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # ShadCN/UI components
│   └── ...             # Feature-specific components
├── pages/              # Route components
├── hooks/              # Custom React hooks
├── integrations/       # External service integrations
│   └── supabase/       # Supabase client and types
├── lib/                # Utility functions
└── ...
```

## 🔒 Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Get your project URL and anon key from Settings > API
3. Configure authentication providers in Authentication > Providers
4. Set up database tables for users, workouts, and progress tracking

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Quality

- ESLint for code linting
- TypeScript for type checking
- Prettier for code formatting (configure in your IDE)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'Add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support or questions:
- Create an issue in this repository
- Contact the development team

---

**Transform your fitness journey with AI-powered coaching.**