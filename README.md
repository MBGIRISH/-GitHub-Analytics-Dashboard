# GitHub Analytics Dashboard

A production-ready GitHub Analytics Dashboard built with Next.js, TypeScript, Tailwind CSS, and Chart.js. Features a modern dark-themed UI inspired by GitHub's design language.

## Features

- 📊 **Visual Analytics**: Interactive charts for contributions and language statistics
- 🎨 **Dark Theme**: Modern GitHub/Tokyo Night inspired design
- 📱 **Responsive**: Desktop-first design that works on all devices
- ⚡ **Fast**: Built with Next.js 14 App Router
- 🔧 **Type-Safe**: Full TypeScript support

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Chart.js** (via react-chartjs-2)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main dashboard page
│   └── globals.css         # Global styles
├── components/
│   ├── SectionHeader.tsx   # Reusable section header
│   ├── StatCard.tsx        # Statistics card component
│   ├── StreakCard.tsx      # Streak card with circular progress
│   ├── ChartCard.tsx       # Chart container component
│   ├── ContributionChart.tsx # Area chart for contributions
│   ├── LanguageChart.tsx   # Donut chart for languages
│   └── QuoteCard.tsx       # Random dev quote card
├── lib/
│   └── constants.ts        # Mock data and constants
└── public/                 # Static assets
```

## Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel
```

3. Follow the prompts to link your project and deploy.

### Option 2: Deploy via GitHub Integration

1. Push your code to a GitHub repository.

2. Go to [vercel.com](https://vercel.com) and sign in.

3. Click "New Project" and import your GitHub repository.

4. Vercel will automatically detect Next.js and configure the build settings.

5. Click "Deploy" and your dashboard will be live in minutes.

### Environment Variables

If you plan to integrate the GitHub API later, add your API key as an environment variable in Vercel:

1. Go to your project settings in Vercel
2. Navigate to "Environment Variables"
3. Add `GITHUB_API_KEY` with your token value

## Building for Production

```bash
npm run build
npm start
```

## Customization

### Updating Mock Data

Edit `lib/constants.ts` to update:
- User statistics
- Contribution data
- Language data
- Dev quotes

### Styling

The color scheme is defined in `tailwind.config.ts`. Modify the `colors` object to customize the theme.

## License

MIT
