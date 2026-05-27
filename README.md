# Autumn's Portfolio

![App Preview](https://imgix.cosmicjs.com/e611a5f0-59f2-11f1-ab5f-510f297ffc99-autopilot-photo-1499750310107-5fef28a66643-1779903520158.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern portfolio and blog platform built with Next.js 16 and Cosmic CMS. Showcase your writing and creative projects in one elegant space.

## Features

- 📝 Blog with posts, categories, and tags
- 💼 Project portfolio showcase
- ✍️ Author profiles with social links
- 🏷️ Category-based filtering
- 🎨 Beautiful, responsive design
- ⚡ Fast performance with Server Components
- 🔍 SEO optimized

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a172bb2f2c683f5f2b35fb9&clone_repository=6a172ce0f2c683f5f2b35ff9)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
> 
> User instructions: I have an existing website. I want to reinvent it as a blog and place to share my writing as well as a portfolio"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "Autumn's Portfolio". The content is managed in Cosmic CMS with the following object types: categories, authors, posts, projects. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
> 
> User instructions: I have an existing website. I want to reinvent it as a blog and place to share my writing as well as a portfolio

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic CMS** - Headless CMS
- **Inter Font** - Typography

## Getting Started

### Prerequisites
- Bun installed
- Cosmic account with bucket configured

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch posts with author and category
const posts = await cosmic.objects
  .find({ type: 'posts' })
  .depth(1)

// Fetch single project
const project = await cosmic.objects
  .findOne({ type: 'projects', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app uses Cosmic CMS to manage all content including posts, projects, authors, and categories. Content is fetched server-side for optimal performance.

## Deployment Options

- **Vercel** (recommended for Next.js)
- **Netlify**
- Set environment variables in your hosting platform

<!-- README_END -->