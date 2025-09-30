const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Create data directory if it doesn't exist
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-frontend-domain.com'] 
    : ['http://localhost:3000'],
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(dataDir, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only PDF, images, and Word documents are allowed.'), false);
    }
  }
});

// Data storage files
const USERS_FILE = path.join(dataDir, 'users.json');
const STUDENTS_FILE = path.join(dataDir, 'students.json');
const MENTORS_FILE = path.join(dataDir, 'mentors.json');

// Helper functions for data persistence
const readJsonFile = (filePath) => {
  try {
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
};

const writeJsonFile = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    return false;
  }
};

// Initialize data files
const initializeData = () => {
  if (!fs.existsSync(USERS_FILE)) {
    writeJsonFile(USERS_FILE, []);
  }
  if (!fs.existsSync(STUDENTS_FILE)) {
    writeJsonFile(STUDENTS_FILE, []);
  }
  if (!fs.existsSync(MENTORS_FILE)) {
    writeJsonFile(MENTORS_FILE, []);
  }
};

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, userData } = req.body;

    const users = readJsonFile(USERS_FILE);
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ error: 'User already exists with this email' });
    }

    // Create new user
    const newUser = {
      id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      email,
      password, // In real app, this would be hashed
      user_metadata: userData,
      created_at: new Date().toISOString(),
      user_type: userData.user_type || 'student'
    };

    users.push(newUser);
    writeJsonFile(USERS_FILE, users);

    // Create profile record
    if (userData.user_type === 'student') {
      const students = readJsonFile(STUDENTS_FILE);
      students.push({
        id: newUser.id,
        mentor_name: userData.mentor_name,
        college_id: userData.college_id,
        year: userData.year,
        department: userData.department,
        created_at: new Date().toISOString()
      });
      writeJsonFile(STUDENTS_FILE, students);
    } else if (userData.user_type === 'mentor') {
      const mentors = readJsonFile(MENTORS_FILE);
      mentors.push({
        id: newUser.id,
        employee_id: userData.employee_id,
        department: userData.department,
        designation: userData.designation,
        created_at: new Date().toISOString()
      });
      writeJsonFile(MENTORS_FILE, mentors);
    }

    res.status(201).json({
      message: 'User registered successfully',
      user: newUser
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const users = readJsonFile(USERS_FILE);
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    res.json({
      message: 'Login successful',
      user: user,
      session: { user: user }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Student routes
app.get('/api/students/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const students = readJsonFile(STUDENTS_FILE);
    const student = students.find(s => s.id === userId);
    
    if (!student) {
      return res.status(404).json({ error: 'Student profile not found' });
    }

    res.json(student);
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/students/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const updateData = {
      ...req.body,
      updated_at: new Date().toISOString()
    };

    const students = readJsonFile(STUDENTS_FILE);
    const studentIndex = students.findIndex(s => s.id === userId);
    
    if (studentIndex === -1) {
      return res.status(404).json({ error: 'Student profile not found' });
    }

    students[studentIndex] = { ...students[studentIndex], ...updateData };
    writeJsonFile(STUDENTS_FILE, students);

    res.json({
      message: 'Profile updated successfully',
      data: students[studentIndex]
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// File upload route
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { userId, fileType } = req.body;
    
    if (!userId || !fileType) {
      return res.status(400).json({ error: 'userId and fileType are required' });
    }

    const fileUrl = `/uploads/${req.file.filename}`;

    // Update student record with file URL if it's a resume
    if (fileType === 'resume') {
      const students = readJsonFile(STUDENTS_FILE);
      const studentIndex = students.findIndex(s => s.id === userId);
      
      if (studentIndex !== -1) {
        students[studentIndex].resume_url = fileUrl;
        writeJsonFile(STUDENTS_FILE, students);
      }
    }

    res.json({
      message: 'File uploaded successfully',
      fileUrl: fileUrl,
      fileName: req.file.filename
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Serve uploaded files
app.use('/uploads', express.static(path.join(dataDir, 'uploads')));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    mode: 'mock'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
    }
  }
  
  res.status(500).json({ 
    error: process.env.NODE_ENV === 'production' 
      ? 'Something went wrong!' 
      : err.message 
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Initialize data and start server
initializeData();

app.listen(PORT, () => {
  console.log(`🚀 Mock Backend server running on port ${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
  console.log(`💾 Data directory: ${dataDir}`);
});

