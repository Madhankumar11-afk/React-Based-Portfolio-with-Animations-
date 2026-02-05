const express = require('express')
const cors = require('cors')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Sample projects data
const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with React and Node.js. Features include user authentication, product management, shopping cart, and payment integration.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com'
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'Collaborative task management application with real-time updates using Socket.io. Includes drag-and-drop functionality and team collaboration features.',
    tech: ['React', 'Socket.io', 'Express', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com'
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'Beautiful weather dashboard with API integration. Displays current weather, forecasts, and interactive maps with smooth animations.',
    tech: ['React', 'API', 'CSS3', 'Chart.js'],
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=400&h=250&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com'
  },
  {
    id: 4,
    title: 'Social Media Analytics',
    description: 'Real-time social media analytics platform with data visualization. Tracks engagement metrics and provides insights.',
    tech: ['React', 'Node.js', 'D3.js', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    github: 'https://github.com',
    demo: 'https://example.com'
  }
]

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Get all projects
app.get('/api/projects', (req, res) => {
  res.json(projects)
})

// Get single project
app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id))
  if (!project) {
    return res.status(404).json({ error: 'Project not found' })
  }
  res.json(project)
})

// Contact form submission
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body

  // Validate input
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required' })
  }

  // In a real application, you would:
  // 1. Send an email using nodemailer
  // 2. Save to database
  // 3. Send notification
  
  // For now, we'll just log and return success
  console.log('Contact form submission:', { name, email, message })
  
  // Simulate async operation
  setTimeout(() => {
    res.json({
      success: true,
      message: 'Thank you for your message! I will get back to you soon.'
    })
  }, 1000)
})

// External API proxy - GitHub stats
app.get('/api/github-stats', (req, res) => {
  const https = require('https')
  const username = req.query.username || 'octocat'
  const url = `https://api.github.com/users/${username}`
  
  https.get(url, {
    headers: {
      'User-Agent': 'Portfolio-App'
    }
  }, (response) => {
    let data = ''
    
    response.on('data', (chunk) => {
      data += chunk
    })
    
    response.on('end', () => {
      try {
        const userData = JSON.parse(data)
        res.json({
          username: userData.login,
          repos: userData.public_repos,
          followers: userData.followers,
          following: userData.following,
          avatar: userData.avatar_url
        })
      } catch (error) {
        res.status(500).json({ error: 'Failed to parse GitHub data' })
      }
    })
  }).on('error', (error) => {
    res.status(500).json({ error: 'Failed to fetch GitHub stats' })
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`)
})
