# Savor - Mindful Tab Management

A Chrome extension designed for ADHD/neurodiverse minds to manage browser tabs with compassion and understanding.

## What Savor Does

Savor helps you manage tab overload without judgment. When you have 20+ tabs open, it provides a gentle interface to decide what to do with each tab:

- **Keep** - Leave it open, it's still active
- **Savor** - Save it for later with context
- **Release** - Let it go and make space

## Key Features

### 🧠 ADHD-Friendly Design
- Non-judgmental language and tone
- Clear, simple choices
- Progress indicators
- Undo safety net (24-hour recovery)

### 🎨 Beautiful Glassmorphism UI
- Warm cream background (#F6F3E7)
- Glass cards with backdrop blur
- Animated gradient orbs
- Smooth transitions and animations

### 📱 Complete Onboarding
- 5-screen introduction flow
- Explains the philosophy behind Savor
- Shows how the three actions work
- Demonstrates the saved tabs library

### 🔄 Smart Tab Management
- Monitors tab count automatically
- Shows badge when 20+ tabs are open
- AI-suggested actions (contextual)
- Local storage for saved tabs

## Philosophy

Savor is built on the understanding that:
- Tab overload isn't disorganization—it's how some minds work
- Each tab represents a thought, possibility, or connection
- Managing tabs should feel like relief, not loss
- Technology should support neurodiversity, not shame it

## Technical Details

- **Built with:** React + TypeScript + Tailwind CSS v4
- **Animations:** Motion (motion/react)
- **Build tool:** Vite with multi-entry configuration
- **Chrome APIs:** Tabs, Storage, Action, Runtime
- **Manifest:** Version 3

## Installation

See [INSTALLATION.md](./INSTALLATION.md) for detailed setup instructions.

## Usage

1. **First Install:** Onboarding flow opens automatically
2. **Tab Monitoring:** Extension watches your tab count
3. **Badge Alert:** When 20+ tabs, badge appears with count
4. **Popup Management:** Click icon to review and manage tabs
5. **Saved Library:** "Savor" action saves tabs for later

## Design System

### Colors
- Background: `#F6F3E7` (warm cream)
- Text: `#1A1A1A` (dark gray)
- Keep: `#CFE2B2` (soft green)
- Savor: `#A4D0E6` (calm teal)
- Release: `#F9E871` (gentle yellow)

### Typography
- Sentence case throughout
- Conversational, validating tone
- No Tailwind text classes (uses globals.css)
- Generous spacing and readable line heights

### Components
- Glass cards with backdrop blur
- Gradient buttons with hover effects
- Animated progress indicators
- Floating background orbs

## Development

The extension is built with modern web technologies and follows Chrome Extension Manifest V3 standards. The codebase is organized into reusable components and follows React best practices.

### Key Components
- `App.tsx` - Main onboarding flow manager
- `PopupApp.tsx` - Tab management interface
- `BackgroundOrbs.tsx` - Animated background elements
- `GlassCard.tsx` - Reusable glassmorphism container
- `GradientButton.tsx` - Styled action buttons
- Screen components (Screen1-5) - Individual onboarding screens

## Contributing

This extension is designed to be a compassionate tool for managing digital overwhelm. Any contributions should maintain the warm, non-judgmental tone and focus on supporting neurodiverse users.

## License

Built with care for the ADHD/neurodiverse community. Use responsibly and spread the message of digital compassion.
