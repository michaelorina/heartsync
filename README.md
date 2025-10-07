# HeartSync 💙

A sleek, modern, gender-neutral dating app built with Next.js 14, featuring glassmorphism design, smooth animations, and a minimal color palette.

![HeartSync](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- **🎨 Modern Glassmorphism Design**: Beautiful glass-like UI components with backdrop blur effects
- **🎭 Smooth Animations**: Powered by Framer Motion for fluid, engaging interactions
- **💫 Swipeable Cards**: Intuitive Tinder-like card swiping with drag gestures
- **💬 Real-time Chat Interface**: Sleek messaging system with conversation history
- **❤️ Match System**: View and manage your matches with an elegant grid layout
- **👤 Profile Management**: Customizable user profiles with settings
- **🎯 Discovery Preferences**: Adjust distance and age range filters
- **📱 Responsive Design**: Works seamlessly on all device sizes
- **🌈 Minimal Color Palette**: Gender-neutral, accessible color scheme
- **⚡ Fast Performance**: Built with Next.js 14 App Router

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd heartsync
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Project Structure

```
heartsync/
├── app/
│   ├── discover/          # Swipe/discovery page
│   ├── matches/           # Matches grid page
│   ├── messages/          # Messages list and chat
│   │   └── [id]/         # Individual chat page
│   ├── profile/          # User profile and settings
│   ├── layout.tsx        # Root layout with navigation
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles and glassmorphism
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── navigation.tsx    # Bottom navigation bar
│   └── swipe-card.tsx    # Swipeable profile card
├── lib/
│   ├── mock-data.ts      # Mock profiles and conversations
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## 🎯 Key Pages

### Landing Page (`/`)
- Hero section with animated elements
- Feature showcase
- Stats display
- Call-to-action buttons

### Discover (`/discover`)
- Swipeable profile cards
- Like/Nope gestures
- Match animations
- Profile previews

### Matches (`/matches`)
- Grid layout of matches
- Quick chat access
- Match timestamps
- Unread indicators

### Messages (`/messages`)
- Conversation list
- Search functionality
- Unread badges
- Individual chat pages with real-time messaging simulation

### Profile (`/profile`)
- User profile display
- Edit mode for bio, occupation, interests
- Discovery preferences (distance, age range)
- Notification settings
- Activity stats

## 🎨 Design Features

### Glassmorphism
The app uses custom glassmorphism utilities:
- `.glass` - Standard glass effect
- `.glass-card` - Enhanced glass for cards
- `.glass-nav` - Navigation glass style

### Color Palette
Minimal, gender-neutral colors:
- Primary: Blue hues (HSL 220-280)
- Accent: Purple/Pink gradient
- Background: Dark mode with subtle gradients
- Glass effects with white overlays

### Animations
Smooth transitions using Framer Motion:
- Page transitions
- Card swipe gestures
- Button interactions
- Match celebrations
- List item stagger effects

## 🧪 Mock Data

The app includes comprehensive mock data:
- 8 diverse profile cards
- 4 match conversations
- Sample messages and timestamps
- User profile with stats

## 🛠️ Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 📱 Features Showcase

- **Swipe Mechanics**: Drag cards left or right with visual feedback
- **Match Animation**: Celebratory animation on successful matches
- **Chat Interface**: Send and receive messages with timestamps
- **Profile Editing**: Toggle edit mode to update profile information
- **Settings Panel**: Adjust preferences with sliders and switches
- **Responsive Navigation**: Bottom nav bar with active state indicators

## 🌟 Future Enhancements

- User authentication
- Real backend integration
- Push notifications
- Video/voice calls
- Advanced filters
- Location-based matching
- Profile verification
- Photo upload and management
- Block/report functionality
- Premium features

## 📄 License

MIT License - feel free to use this project for learning or as a foundation for your own dating app!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

Made with 💙 by HeartSync Team
