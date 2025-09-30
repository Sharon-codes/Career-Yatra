const express = require('express');
const { supabase, supabaseAdmin } = require('../config/supabase');
const router = express.Router();

// Middleware to verify authentication
const verifyAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
};

// Get student profile
router.get('/profile', verifyAuth, async (req, res) => {
  try {
    const { data: student, error } = await supabaseAdmin
      .from('students')
      .select('*')
      .eq('id', req.user.id)
      .single();

    if (error) {
      return res.status(404).json({ error: 'Student profile not found' });
    }

    res.json(student);
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update student profile
router.put('/profile', verifyAuth, async (req, res) => {
  try {
    const updateData = {
      ...req.body,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabaseAdmin
      .from('students')
      .update(updateData)
      .eq('id', req.user.id)
      .select()
      .single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Profile updated successfully',
      data
    });

  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all students (for admin/mentor view)
router.get('/all', verifyAuth, async (req, res) => {
  try {
    const { data: students, error } = await supabaseAdmin
      .from('students')
      .select(`
        id,
        college_id,
        year,
        department,
        linkedin_link,
        github_link,
        projects,
        skills,
        resume_url,
        created_at,
        profiles!inner(name, email)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(students);
  } catch (error) {
    console.error('Students fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Search students by department
router.get('/search/:department', verifyAuth, async (req, res) => {
  try {
    const { department } = req.params;
    const { year, skills } = req.query;

    let query = supabaseAdmin
      .from('students')
      .select(`
        id,
        college_id,
        year,
        department,
        linkedin_link,
        github_link,
        projects,
        skills,
        resume_url,
        created_at,
        profiles!inner(name, email)
      `)
      .eq('department', department);

    if (year) {
      query = query.eq('year', year);
    }

    const { data: students, error } = await query.order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Filter by skills if provided
    let filteredStudents = students;
    if (skills) {
      const requiredSkills = skills.split(',');
      filteredStudents = students.filter(student => {
        const studentSkills = student.skills || [];
        return requiredSkills.some(skill => 
          studentSkills.some(s => s.skill.toLowerCase().includes(skill.toLowerCase()))
        );
      });
    }

    res.json(filteredStudents);
  } catch (error) {
    console.error('Student search error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get student statistics
router.get('/stats', verifyAuth, async (req, res) => {
  try {
    const { data: stats, error } = await supabaseAdmin
      .from('students')
      .select('department, year');

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Calculate statistics
    const departmentStats = {};
    const yearStats = {};
    const totalStudents = stats.length;

    stats.forEach(student => {
      departmentStats[student.department] = (departmentStats[student.department] || 0) + 1;
      yearStats[student.year] = (yearStats[student.year] || 0) + 1;
    });

    res.json({
      totalStudents,
      departmentStats,
      yearStats
    });

  } catch (error) {
    console.error('Stats fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
