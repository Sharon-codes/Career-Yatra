# Campus Placement Platform

A comprehensive platform designed to streamline internship and placement processes for technical education students and institutions.

## Features

- **Smart Profile Management**: Comprehensive student profiles with department-specific information
- **Intelligent Matching**: AI-powered recommendation system for internships and placements
- **Automated Workflows**: Streamlined mentor approvals and interview scheduling
- **Real-time Analytics**: Track progress with detailed dashboards
- **Document Management**: Secure upload and management of resumes and certificates
- **Role-based Access**: Secure, privacy-focused access control

## Tech Stack

- **Frontend**: React 18
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Styling**: Custom CSS with responsive design
- **Routing**: React Router DOM

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key
3. Create a `.env` file in the root directory:

```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Schema

Run these SQL commands in your Supabase SQL editor:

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
```

### 4. Run the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── common/         # Shared components
│   ├── landing/        # Landing page components
│   └── student/        # Student-specific components
│       └── profile/    # Profile form steps
├── contexts/           # React contexts
├── supabase.js         # Supabase configuration
└── index.css          # Global styles
```

## Color Scheme

- **Primary White**: #ffffff
- **Secondary Gray**: #6b7280
- **Light Gray**: #f3f4f6
- **Dark Gray**: #374151
- **Caramel Yellow**: #d97706
- **Caramel Light**: #fbbf24

## Features Implemented

✅ Landing page with feature showcase  
✅ User authentication (Student/Mentor)  
✅ Multi-step student profile creation  
✅ Department-specific forms (AI/ML, CSE, ECE, BioTech)  
✅ Skills management with proficiency levels  
✅ Document upload functionality  
✅ Responsive design for mobile and desktop  

## Next Steps

- [ ] Mentor dashboard and functionality
- [ ] Internship posting system
- [ ] Matching algorithm
- [ ] Interview scheduling
- [ ] Progress tracking
- [ ] Certificate generation
- [ ] Analytics dashboard

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
