# Manoj N - Professional Portfolio

A modern, fully responsive professional portfolio built with Next.js 16, TypeScript, and Tailwind CSS. Showcasing AI/ML projects, experience, skills, and publications.

## Features

- ✨ **Modern Design** - Clean, professional interface with smooth animations
- 🌓 **Dark Mode** - Theme toggle with persistent preference
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Performance** - Static generation with optimized images
- ♿ **Accessible** - Semantic HTML and keyboard navigation
- 🔍 **SEO Friendly** - Meta tags and structured data
- 🎯 **Project Filtering** - Filter and search projects by category and keywords
- 📄 **Dynamic Routes** - Individual pages for each project

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Icons**: lucide-react
- **Animations**: CSS transitions and Framer Motion ready
- **Deployment**: Vercel optimized

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles with custom theme
│   └── projects/
│       └── [slug]/
│           └── page.tsx    # Dynamic project detail pages
├── components/
│   ├── header.tsx          # Sticky header with nav
│   ├── hero.tsx            # Hero section with CTA
│   ├── about.tsx           # About section
│   ├── experience-section.tsx  # Timeline view
│   ├── skills-section.tsx  # Skills showcase
│   ├── projects-section.tsx    # Projects grid with filters
│   ├── publications-section.tsx # Research papers
│   ├── contact-section.tsx # Contact form
│   ├── project-card.tsx    # Project card component
│   ├── footer.tsx          # Footer
│   └── ui/                 # shadcn/ui components
├── data/
│   ├── resume.ts           # Resume content (projects, experience, skills)
│   └── projects-metadata.ts # Project filters config
├── lib/
│   ├── types.ts            # TypeScript types
│   └── utils.ts            # Utility functions
└── public/                 # Static assets
\`\`\`

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
\`\`\`bash
git clone <repository-url>
cd portfolio
\`\`\`

2. Install dependencies
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Customization

### Update Personal Information

Edit `data/resume.ts` to update:
- Personal info (name, email, phone, location)
- Social links
- Experience and education
- Projects and publications
- Skills

### Modify Colors & Theme

Edit `app/globals.css` to customize:
- Primary, secondary, and accent colors
- Light and dark mode themes
- Border and background colors

### Add New Projects

1. Add project data to `data/resume.ts`
2. Project detail pages are automatically generated at `/projects/[id]`

## Deployment

### Deploy on Vercel (Recommended)

1. Push your repository to GitHub
2. Import the project in Vercel
3. Deploy with one click

\`\`\`bash
vercel deploy
\`\`\`

### Environment Variables

No environment variables required for the basic portfolio.

## Features Overview

### Dark Mode
- Toggle button in header
- Persists to localStorage
- System preference detection

### Project Filtering
- Filter by category: All, ML, Web, Research, Healthcare
- Search by title, description, or technologies
- Real-time filtering with instant results

### Smooth Scrolling
- Navigation links smoothly scroll to sections
- Sticky header with scroll-based styling

### Responsive Design
- Mobile-first approach
- Hamburger menu on small screens
- Optimized layouts for all screen sizes

### Contact Form
- Name, email, message fields
- Client-side validation
- Success feedback

## Performance Optimizations

- ✅ Static generation for all pages
- ✅ Image optimization with Next.js Image
- ✅ CSS-in-JS with Tailwind
- ✅ Minimal JavaScript bundle
- ✅ Lazy loading for non-critical content

## Accessibility

- ✅ Semantic HTML elements
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Color contrast compliance
- ✅ Focus indicators

## SEO

- ✅ Meta tags and descriptions
- ✅ Open Graph tags
- ✅ Structured data ready
- ✅ Sitemap generation ready
- ✅ Robot meta tags

## License

MIT License - feel free to use this portfolio as a template for your own!

## Support

For issues or questions, please open an issue in the repository.

## Credits

Built with modern web technologies and inspired by contemporary portfolio designs.
