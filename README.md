# Creative Designer Portfolio

![Portfolio Preview](https://imgix.cosmicjs.com/9f383c80-d17f-11f0-b49a-5535b7890621-photo-1559056199-641a0ac8b55e-1764900650904.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, responsive portfolio website for creative designers built with Next.js 16 and Cosmic CMS. Showcase your projects, skills, and connect with potential clients through this beautifully designed platform.

## Features

- 🎨 **Dynamic Project Gallery** - Showcase your creative work with category filtering
- 👤 **About Page** - Tell your story with bio, skills, and social links
- 📧 **Contact Information** - Display availability status and contact details
- 🖼️ **Image Optimization** - Fast-loading, high-quality images with imgix
- 📱 **Fully Responsive** - Perfect display on desktop, tablet, and mobile
- ⚡ **Lightning Fast** - Built with Next.js 16 for optimal performance
- 🎯 **SEO Optimized** - Metadata and structured content for search engines

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69323ec43584465d0a2f8213&clone_repository=693240373584465d0a2f8233)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a portfolio for a creative designer with projects showcasing work, an about page with bio, and contact information"

### Code Generation Prompt

> "Based on the content model I created for "Create a portfolio for a creative designer with projects showcasing work, an about page with bio, and contact information", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **React Markdown** - Markdown rendering for rich content

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Projects
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching About Information
```typescript
const { object: about } = await cosmic.objects
  .findOne({ type: 'about', slug: 'about-me' })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses three main content types:

- **Projects** - Your creative work with images, descriptions, and categories
- **About** - Your bio, skills, profile photo, and social links
- **Contact** - Contact information and availability status

All content is managed through your Cosmic dashboard and updates instantly on your portfolio.

## Deployment Options

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Click the deploy button above
2. Connect your GitHub repository
3. Add your environment variables:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Deploy to Netlify

1. Connect your repository to Netlify
2. Add environment variables in Netlify dashboard
3. Deploy with build command: `bun run build`
4. Set publish directory: `.next`

## Project Structure

```
├── app/
│   ├── page.tsx              # Home page with projects
│   ├── about/                # About page
│   ├── contact/              # Contact page
│   └── projects/[slug]/      # Individual project pages
├── components/
│   ├── Header.tsx            # Navigation header
│   ├── Footer.tsx            # Footer component
│   ├── ProjectCard.tsx       # Project display card
│   └── CosmicBadge.tsx       # "Built with Cosmic" badge
├── lib/
│   └── cosmic.ts             # Cosmic SDK configuration
└── types.ts                  # TypeScript type definitions
```

<!-- README_END -->