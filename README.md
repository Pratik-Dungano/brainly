# Brainly.AI Website

A modern, responsive website for an AI-powered business solutions platform built with React and Vite.

## 🚀 Features

- **Modern Design**: Clean, professional design with gradient backgrounds and glass-morphism effects
- **Responsive Layout**: Fully responsive design that works on all devices
- **Interactive Elements**: Smooth animations, hover effects, and floating UI components
- **AI-Themed Visuals**: Custom SVG illustrations and neural network animations
- **Performance Optimized**: Built with Vite for fast development and optimized production builds

## 🛠️ Technologies Used

- **React 19**: Latest React version for building user interfaces
- **Vite**: Next-generation frontend tooling for fast development
- **CSS3**: Modern CSS with custom properties, gradients, and animations
- **SVG**: Custom vector graphics for icons and illustrations

## 📁 Project Structure

```
brainly-ai-website/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header component
│   │   ├── Header.css          # Header component styles
│   │   ├── Hero.jsx            # Main hero section component
│   │   └── Hero.css            # Hero component styles
│   ├── styles/
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Application styles
│   ├── index.css               # Global styles and CSS variables
│   └── main.jsx                # Application entry point
├── public/
└── package.json
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Gradient from cyan (#22d3ee) to green (#4ade80)
- **Secondary**: Various shades of green and white
- **Background**: Dynamic gradient with animated elements

### Typography
- **Font**: Inter font family for modern, clean readability
- **Hierarchy**: Clear typographic scale with proper contrast
- **Responsive**: Fluid typography that scales with screen size

### Components
- **Header**: Fixed navigation with glass-morphism effect
- **Hero Section**: Split layout with AI illustration and floating cards
- **Buttons**: Two variants (primary and secondary) with hover animations
- **Floating Elements**: Animated cards showing key features

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd brainly-ai-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## ✨ Key Features

### Header Component
- Fixed positioning with scroll effects
- Responsive navigation menu
- Mobile-friendly hamburger menu
- Glass-morphism background effect

### Hero Section
- Split-screen layout (text + visual)
- Custom AI figure illustration
- Floating UI cards with animations
- Responsive button group
- Background gradient orbs

### Animations
- Floating animations for UI elements
- Fade-in animations on page load
- Hover effects on interactive elements
- Neural network pulse animation

## 🎯 Performance Optimizations

- **CSS Variables**: Centralized design system
- **Efficient Animations**: GPU-accelerated transforms
- **Responsive Images**: Scalable SVG graphics
- **Modern CSS**: Flexbox and Grid layouts
- **Optimized Bundle**: Vite's tree-shaking and code splitting

## 🔧 Customization

### Colors
Update CSS custom properties in `src/index.css`:
```css
:root {
  --primary-green: #4ade80;
  --secondary-green: #22d3ee;
  /* ... other variables */
}
```

### Typography
Modify font settings in the `:root` selector:
```css
:root {
  --font-primary: 'Inter', sans-serif;
  --font-weight-bold: 700;
  /* ... other typography variables */
}
```

### Layout
Adjust spacing and layout in component CSS files or global variables.

## 📄 License

This project is for demonstration purposes. Please ensure you have proper licensing for any fonts or assets used in production.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

Built with ❤️ using React + Vite