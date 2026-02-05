# React-Based Portfolio with Animations and API Integration

A modern, animated portfolio website built with React and Node.js, featuring smooth animations, API integrations, and a beautiful UI.

## 🚀 Features

- **Modern React Frontend** with Vite
- **Smooth Animations** using Framer Motion
- **Node.js/Express Backend** API
- **External API Integration** (Quotable API for quotes, GitHub API for stats)
- **Responsive Design** - Works on all devices
- **Contact Form** with backend integration
- **Project Showcase** with dynamic data
- **Animated UI Components** throughout

## 📁 Project Structure

```
protfolio/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── server/                 # Node.js backend
│   ├── server.js          # Express server
│   └── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 2: Install Backend Dependencies

```bash
cd ../server
npm install
```

### Step 3: Configure Environment Variables (Optional)

Create a `.env` file in the `server` directory:

```bash
cd server
cp .env.example .env
```

Edit `.env` with your configuration if needed.

## 🎯 Running the Application

### Development Mode

#### Terminal 1 - Start Backend Server

```bash
cd server
npm run dev
```

The backend will run on `http://localhost:5000`

#### Terminal 2 - Start Frontend

```bash
cd client
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

### Production Mode

#### Build Frontend

```bash
cd client
npm run build
```

#### Start Backend

```bash
cd server
npm start
```

## 📡 API Endpoints

### Backend API Routes

- `GET /api/health` - Health check endpoint
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/contact` - Submit contact form
- `GET /api/github-stats?username=octocat` - Get GitHub user stats

### External APIs Used

- **Quotable API** - Fetches inspirational quotes for the hero section
- **GitHub API** - Fetches GitHub statistics for the about section

## 🎨 Technologies Used

### Frontend
- **React** - UI library
- **Vite** - Build tool and dev server
- **Framer Motion** - Animation library
- **Axios** - HTTP client
- **React Router** - Routing

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 🎭 Components Overview

### Navbar
- Fixed navigation bar with smooth scroll
- Animated hover effects
- Responsive design

### Hero Section
- Animated introduction
- Fetches inspirational quotes from external API
- Smooth scroll indicators
- Call-to-action buttons

### About Section
- Skills showcase with animated progress bars
- Statistics cards
- GitHub API integration for stats

### Projects Section
- Dynamic project cards
- Fetches projects from backend API
- Hover animations
- Links to GitHub and live demos

### Contact Section
- Contact form with validation
- Sends data to backend API
- Animated form inputs
- Success/error feedback

## 🔧 Customization

### Update Personal Information

1. Edit `client/src/components/Hero.jsx` - Update name and title
2. Edit `client/src/components/About.jsx` - Update bio and skills
3. Edit `client/src/components/Contact.jsx` - Update contact details
4. Edit `server/server.js` - Update projects array with your projects

### Change Colors/Theme

Edit the CSS files in `client/src/components/` to customize colors:
- Gradient colors: `#667eea` and `#764ba2`
- Background: `#0a0a0a` and `#121212`

### Add More Projects

Edit the `projects` array in `server/server.js`:

```javascript
const projects = [
  {
    id: 5,
    title: 'Your New Project',
    description: 'Project description',
    tech: ['React', 'Node.js'],
    image: 'image-url',
    github: 'github-url',
    demo: 'demo-url'
  }
]
```

## 🐛 Troubleshooting

### Backend not connecting

- Make sure the backend server is running on port 5000
- Check CORS settings if you're running on different ports
- Verify the API URL in frontend components matches your backend URL

### API errors

- Check browser console for CORS errors
- Verify external APIs are accessible
- Check network tab for failed requests

### Port already in use

- Change the port in `server/server.js` or use environment variable
- For frontend, Vite will automatically use the next available port

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📧 Contact

For questions or suggestions, feel free to reach out!

---

**Happy Coding! 🚀**
