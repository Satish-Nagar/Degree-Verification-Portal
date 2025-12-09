# Government Academic Verification Portal

A modern, secure, and professional academic verification portal built with Next.js 15, TypeScript, and Tailwind CSS.

## 🎯 Features

- **Modern UI/UX Design**: Inspired by RGPV Bhopal, MP TASS Portal, and Digital India dashboards
- **Premium Government Theme**: Royal Blue + White + Gold accents
- **4 User Panels**: Super Admin, Institution Admin, Student, and Recruiter
- **Interactive Components**: Animated hero sections, carousels, stats counters, and smooth transitions
- **Responsive Design**: Mobile and desktop optimized
- **Component Library**: Reusable UI components (buttons, cards, modals, tables, etc.)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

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

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   └── Table.tsx
│   ├── layout/             # Layout components
│   │   ├── Header.tsx
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   └── home/               # Home page sections
│       ├── HeroSection.tsx
│       ├── WhySection.tsx
│       ├── UserPanelsSection.tsx
│       ├── StatsSection.tsx
│       ├── HowItWorksSection.tsx
│       └── ImageCarousel.tsx
├── tailwind.config.ts      # Tailwind configuration
└── package.json
```

## 🎨 Design System

### Colors
- **Primary Blue**: #0066cc (Royal Blue)
- **Gold**: #ffd700 (Accent color)
- **White**: #ffffff
- **Dark**: #001429

### Typography
- **Font Family**: Inter, Poppins, Roboto (sans-serif)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components
- Buttons: Primary, Secondary, Gold, Outline variants
- Cards: With hover effects and animations
- Forms: Input, Select with validation
- Modals: Responsive with backdrop
- Tables: Styled with hover effects

## 📄 Pages

### Completed
- ✅ Home Page (with all sections)

### To Be Built
- Login Page (4 user panels)
- Signup/Onboarding flows
- Super Admin Dashboard
- Institution Admin Dashboard
- Student Panel Dashboard
- Recruiter Panel Dashboard
- About Page
- Services Page
- Contact Page

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: CSS animations + Framer Motion ready

## 📝 License

This project is for educational/demonstration purposes.

