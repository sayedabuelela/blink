# Blink

A modern, full-stack social media platform built with Next.js 15, featuring real-time interactions, image sharing, and a sleek dark-themed UI.

## Overview

Blink is a Twitter/X-inspired social media application that enables users to share thoughts, images, and engage with content through likes and comments. Built with the latest web technologies, it demonstrates modern React patterns, server-side rendering, and optimistic UI updates.

## Features

- **User Authentication**: Secure login and registration system
- **Post Creation**: Share text-based posts ("blinks") with support for multiple images
- **Social Interactions**: Like and comment on posts with real-time feedback
- **User Profiles**: View user profiles and their post history
- **Responsive Image Grid**: Dynamic image layouts supporting 1-4 images per post
- **Optimistic UI Updates**: Instant feedback using TanStack Query
- **Dark Mode Interface**: Modern, eye-friendly dark theme
- **Real-time Engagement Stats**: Live tracking of likes and comments

## Tech Stack

### Frontend
- **Next.js 15**: React framework with App Router and Turbopack
- **React 19**: Latest React with concurrent features
- **TypeScript**: Type-safe development
- **Tailwind CSS v4**: Utility-first styling with modern CSS features
- **Framer Motion**: Smooth animations and transitions

### State Management & Data Fetching
- **TanStack Query (React Query)**: Server state management with caching and optimistic updates
- **Zod**: Runtime type validation and schema validation

### UI Components
- **Lucide React**: Modern icon library
- **Custom Components**: Reusable UI components for feeds, posts, and stats

## Project Structure

```
app/
├── (auth)/              # Authentication routes
│   ├── login/
│   └── register/
├── (blink-layout)/      # Main app layout
│   ├── components/      # Reusable components
│   │   └── feeds/       # Feed-related components
│   ├── entities/        # TypeScript type definitions
│   └── [userId]/        # User profile pages
│       └── blinks/[blinkId]/  # Individual post pages
└── utilities/           # Helper functions
```

## Getting Started

### Prerequisites
- Node.js 20 or higher
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd blink
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Key Features Implementation

### Dynamic Image Grid
Posts support 1-4 images with responsive grid layouts that automatically adjust based on the number of images.

### Optimistic Updates
Using TanStack Query's optimistic update pattern for instant user feedback on likes and interactions.

### Type Safety
Full TypeScript implementation with Zod validation for runtime type checking.

### Performance
- Next.js 15 App Router for optimal performance
- Turbopack for faster development builds
- Image optimization with next/image
- React Query for efficient data caching

## Future Enhancements

- Real-time notifications
- Direct messaging
- Trending topics
- Advanced search functionality
- User mentions and hashtags
- Media upload support (video, GIFs)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.
