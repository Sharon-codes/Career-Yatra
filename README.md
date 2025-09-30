# Campus Placement Platform

A comprehensive platform designed to streamline internship and placement processes for technical education students and institutions.

## 🏗️ Project Structure

```
campus-placement-platform/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/                 # React source code
│   ├── package.json         # Frontend dependencies
│   └── README.md           # Frontend documentation
├── backend/                 # Node.js backend API
│   ├── routes/             # API route handlers
│   ├── config/             # Configuration files
│   ├── package.json        # Backend dependencies
│   └── server.js           # Main server file
├── package.json            # Root package.json for scripts
└── README.md              # This file
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Install all dependencies (frontend + backend)
npm run install-all

# Or install individually
npm install                    # Root dependencies
cd frontend && npm install     # Frontend dependencies
cd ../backend && npm install   # Backend dependencies
```

### 2. Environment Setup

#### Frontend Environment
Create `frontend/.env`:
```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### Backend Environment
Create `backend/.env`:
```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
SUPABASE_ANON_KEY=your_supabase_anon_key
NODE_ENV=development
```

### 3. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the database schema in your Supabase SQL editor:

```sql
-- Enable Row Level Security
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('student', 'mentor')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Create students table
CREATE TABLE students (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  mentor_name TEXT NOT NULL,
  college_id TEXT NOT NULL UNIQUE,
  year TEXT NOT NULL,
  department TEXT NOT NULL,
  linkedin_link TEXT,
  github_link TEXT,
  hackerrank_link TEXT,
  hackerrank_achievements TEXT,
  leetcode_link TEXT,
  leetcode_achievements TEXT,
  internships TEXT,
  projects TEXT,
  open_source_contributions TEXT,
  certifications TEXT,
  research TEXT,
  publications TEXT,
  book_chapters TEXT,
  hackathon_wins TEXT,
  capstone_project TEXT,
  key_achievements TEXT,
  research_biotech TEXT,
  conferences TEXT,
  competitions_won TEXT,
  published_research TEXT,
  internship_biotech TEXT,
  skills JSONB DEFAULT '[]',
  resume_url TEXT,
  portfolio_website TEXT,
  personal_statement TEXT,
  availability TEXT,
  preferred_location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Create mentors table
CREATE TABLE mentors (
  id UUID REFERENCES auth.users ON DELETE CASCADE,
  employee_id TEXT NOT NULL UNIQUE,
  department TEXT NOT NULL,
  designation TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE students ENABLE ROW LEVEL SECURITY;
ALTER TABLE mentors ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Students can view own data" ON students FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Students can update own data" ON students FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Mentors can view own data" ON mentors FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Mentors can update own data" ON mentors FOR UPDATE USING (auth.uid() = id);

-- Create storage bucket for documents
INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', true);

-- Storage policies
CREATE POLICY "Users can upload their own documents" ON storage.objects FOR INSERT WITH CHECK (auth.uid()::text = (storage.foldername(name))[2]);
CREATE POLICY "Users can view their own documents" ON storage.objects FOR SELECT USING (auth.uid()::text = (storage.foldername(name))[2]);
CREATE POLICY "Users can update their own documents" ON storage.objects FOR UPDATE USING (auth.uid()::text = (storage.foldername(name))[2]);
CREATE POLICY "Users can delete their own documents" ON storage.objects FOR DELETE USING (auth.uid()::text = (storage.foldername(name))[2]);
```

### 4. Run the Application

```bash
# Development mode (both frontend and backend)
npm run dev

# Or run individually
npm run frontend:dev    # Frontend only (http://localhost:3000)
npm run backend:dev     # Backend only (http://localhost:5000)
```

## 🌐 Deployment

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `frontend/build` folder to your hosting service.

### Backend Deployment (Railway/Heroku/Render)

1. Set environment variables in your hosting service
2. Deploy the `backend` folder

### Environment Variables for Production

#### Frontend (.env.production)
```env
REACT_APP_SUPABASE_URL=your_production_supabase_url
REACT_APP_SUPABASE_ANON_KEY=your_production_anon_key
REACT_APP_API_URL=https://your-backend-domain.com/api
```

#### Backend (.env.production)
```env
PORT=5000
SUPABASE_URL=your_production_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_production_service_role_key
SUPABASE_ANON_KEY=your_production_anon_key
NODE_ENV=production
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile/:userId` - Get user profile
- `POST /api/auth/logout` - User logout

### Student Endpoints
- `GET /api/students/profile` - Get student profile
- `PUT /api/students/profile` - Update student profile
- `GET /api/students/all` - Get all students (admin)
- `GET /api/students/search/:department` - Search students by department
- `GET /api/students/stats` - Get student statistics

### Mentor Endpoints
- `GET /api/mentors/profile` - Get mentor profile
- `PUT /api/mentors/profile` - Update mentor profile
- `GET /api/mentors/students` - Get students in mentor's department
- `GET /api/mentors/all` - Get all mentors
- `GET /api/mentors/stats` - Get mentor statistics

### Upload Endpoints
- `POST /api/upload` - Upload file
- `GET /api/upload/:filePath` - Download file
- `DELETE /api/upload/:filePath` - Delete file
- `GET /api/upload/user/:userId` - List user's files

## 🎨 Features

✅ **Landing Page** - Modern, responsive design with feature showcase  
✅ **Authentication** - Secure login/signup for students and mentors  
✅ **Student Profiles** - Multi-step profile creation with department-specific forms  
✅ **Skills Management** - Interactive skill selection with proficiency levels  
✅ **Document Upload** - Secure file upload and management  
✅ **API Backend** - RESTful API with authentication and file handling  
✅ **Responsive Design** - Works on mobile and desktop  
✅ **Database Integration** - Supabase PostgreSQL with Row Level Security  

## 🔧 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Custom CSS** - Responsive design with CSS variables
- **Supabase Client** - Authentication and real-time data

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Supabase** - Database and authentication
- **Multer** - File upload handling
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

### Database
- **PostgreSQL** - Primary database
- **Row Level Security** - Data access control
- **Supabase Storage** - File storage

## 🚀 Next Steps

- [ ] Internship posting system
- [ ] Matching algorithm
- [ ] Interview scheduling
- [ ] Progress tracking dashboard
- [ ] Certificate generation
- [ ] Email notifications
- [ ] Analytics and reporting

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For support, email support@campusplace.com or create an issue in the repository.