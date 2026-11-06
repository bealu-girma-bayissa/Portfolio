# My Portfolio

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## 🚀 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript** - ES6+ features

## 📁 Project Structure

```
my-portfolio/
├── public/              # Static assets (images, favicon, resume)
├── src/
│   ├── assets/         # Images, icons, fonts
│   ├── components/     # Reusable UI components
│   ├── sections/       # Page sections (Hero, About, Skills, etc.)
│   ├── data/           # Content data files
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Helper functions and constants
│   ├── styles/         # Additional CSS files
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # React entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
└── tailwind.config.js  # Tailwind configuration
```

## 🛠️ Prerequisites

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)

## 📦 Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd my-portfolio
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## 💻 Development

Start the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 📝 Customization

### Personal Information
Edit files in `src/data/`:
- `personalInfo.js` - Name, bio, contact details
- `skills.js` - Technical skills
- `projects.js` - Portfolio projects
- `experience.js` - Work experience and education

### Styling
- Global styles: `src/index.css`
- Tailwind config: `tailwind.config.js`
- Component-specific styles: Use Tailwind utility classes

### Components
Reusable components are in `src/components/`:
- `Navbar.jsx` - Navigation bar
- `Footer.jsx` - Page footer
- `Button.jsx` - Reusable buttons
- `ProjectCard.jsx` - Project display cards
- `SkillCard.jsx` - Skill display cards
- And more...

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will auto-detect Vite and deploy

### Manual Build
1. Run `npm run build`
2. Upload the `dist/` folder to your hosting provider

## 📄 License

This project is open source and available for personal use.

## 🤝 Contributing

This is a personal portfolio project, but suggestions are welcome!

---

**Built with ❤️ using React and Vite**
