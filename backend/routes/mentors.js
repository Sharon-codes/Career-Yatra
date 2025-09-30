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

// Get mentor profile
router.get('/profile', verifyAuth, async (req, res) => {
  try {
    const { data: mentor, error } = await supabaseAdmin
      .from('mentors')
      .select(`
        *,
        profiles!inner(name, email)
      `)
      .eq('id', req.user.id)
      .single();

    if (error) {
      return res.status(404).json({ error: 'Mentor profile not found' });
    }

    res.json(mentor);
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update mentor profile
router.put('/profile', verifyAuth, async (req, res) => {
  try {
    const updateData = {
      ...req.body,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabaseAdmin
      .from('mentors')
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

// Get students under mentor's department
router.get('/students', verifyAuth, async (req, res) => {
  try {
    // First get mentor's department
    const { data: mentor, error: mentorError } = await supabaseAdmin
      .from('mentors')
      .select('department')
      .eq('id', req.user.id)
      .single();

    if (mentorError) {
      return res.status(404).json({ error: 'Mentor profile not found' });
    }

    // Get students from same department
    const { data: students, error } = await supabaseAdmin
      .from('students')
      .select(`
        id,
        college_id,
        year,
        department,
        mentor_name,
        linkedin_link,
        github_link,
        projects,
        skills,
        resume_url,
        created_at,
        profiles!inner(name, email)
      `)
      .eq('department', mentor.department)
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

// Get all mentors
router.get('/all', verifyAuth, async (req, res) => {
  try {
    const { data: mentors, error } = await supabaseAdmin
      .from('mentors')
      .select(`
        id,
        employee_id,
        department,
        designation,
        created_at,
        profiles!inner(name, email)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(mentors);
  } catch (error) {
    console.error('Mentors fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get mentor statistics
router.get('/stats', verifyAuth, async (req, res) => {
  try {
    const { data: mentorStats, error: mentorError } = await supabaseAdmin
      .from('mentors')
      .select('department, designation');

    const { data: studentStats, error: studentError } = await supabaseAdmin
      .from('students')
      .select('department, year');

    if (mentorError || studentError) {
      return res.status(400).json({ error: 'Error fetching statistics' });
    }

    // Calculate mentor statistics
    const mentorDepartmentStats = {};
    const mentorDesignationStats = {};
    
    mentorStats.forEach(mentor => {
      mentorDepartmentStats[mentor.department] = (mentorDepartmentStats[mentor.department] || 0) + 1;
      mentorDesignationStats[mentor.designation] = (mentorDesignationStats[mentor.designation] || 0) + 1;
    });

    // Calculate student statistics by department
    const studentDepartmentStats = {};
    studentStats.forEach(student => {
      studentDepartmentStats[student.department] = (studentDepartmentStats[student.department] || 0) + 1;
    });

    res.json({
      totalMentors: mentorStats.length,
      totalStudents: studentStats.length,
      mentorDepartmentStats,
      mentorDesignationStats,
      studentDepartmentStats
    });

  } catch (error) {
    console.error('Stats fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Job Posting Routes
// Post a new job/internship
router.post('/jobs', verifyAuth, async (req, res) => {
  try {
    const jobData = {
      ...req.body,
      mentor_id: req.user.id,
      created_at: new Date().toISOString(),
      status: 'active'
    };

    const { data, error } = await supabaseAdmin
      .from('jobs')
      .insert(jobData)
      .select()
      .single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Job posted successfully',
      data
    });
  } catch (error) {
    console.error('Job posting error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all jobs posted by mentor
router.get('/jobs', verifyAuth, async (req, res) => {
  try {
    const { data: jobs, error } = await supabaseAdmin
      .from('jobs')
      .select(`
        *,
        applications(count)
      `)
      .eq('mentor_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(jobs);
  } catch (error) {
    console.error('Jobs fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get job applications for a specific job
router.get('/jobs/:jobId/applications', verifyAuth, async (req, res) => {
  try {
    const { jobId } = req.params;

    const { data: applications, error } = await supabaseAdmin
      .from('applications')
      .select(`
        *,
        students!inner(
          id,
          college_id,
          year,
          department,
          cgpa,
          skills,
          resume_url,
          profiles!inner(name, email)
        )
      `)
      .eq('job_id', jobId)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(applications);
  } catch (error) {
    console.error('Applications fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update application status
router.put('/applications/:applicationId', verifyAuth, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status, feedback } = req.body;

    const { data, error } = await supabaseAdmin
      .from('applications')
      .update({
        status,
        feedback,
        updated_at: new Date().toISOString()
      })
      .eq('id', applicationId)
      .select()
      .single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Application status updated successfully',
      data
    });
  } catch (error) {
    console.error('Application update error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Approval Routes
// Get pending approvals for mentor
router.get('/approvals', verifyAuth, async (req, res) => {
  try {
    const { data: approvals, error } = await supabaseAdmin
      .from('approvals')
      .select(`
        *,
        students!inner(
          id,
          college_id,
          year,
          department,
          profiles!inner(name, email)
        )
      `)
      .eq('mentor_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(approvals);
  } catch (error) {
    console.error('Approvals fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update approval status
router.put('/approvals/:approvalId', verifyAuth, async (req, res) => {
  try {
    const { approvalId } = req.params;
    const { status, comments } = req.body;

    const { data, error } = await supabaseAdmin
      .from('approvals')
      .update({
        status,
        comments,
        updated_at: new Date().toISOString()
      })
      .eq('id', approvalId)
      .select()
      .single();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Approval status updated successfully',
      data
    });
  } catch (error) {
    console.error('Approval update error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get student profile by ID
router.get('/students/:studentId', verifyAuth, async (req, res) => {
  try {
    const { studentId } = req.params;

    const { data: student, error } = await supabaseAdmin
      .from('students')
      .select(`
        *,
        profiles!inner(name, email),
        applications(
          *,
          jobs!inner(title, company_name, status)
        )
      `)
      .eq('id', studentId)
      .single();

    if (error) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.json(student);
  } catch (error) {
    console.error('Student fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get mentor dashboard statistics
router.get('/dashboard/stats', verifyAuth, async (req, res) => {
  try {
    const mentorId = req.user.id;

    // Get job statistics
    const { data: jobs, error: jobsError } = await supabaseAdmin
      .from('jobs')
      .select('id, status, created_at')
      .eq('mentor_id', mentorId);

    // Get application statistics
    const { data: applications, error: appsError } = await supabaseAdmin
      .from('applications')
      .select('status, job_id')
      .in('job_id', jobs?.map(job => job.id) || []);

    // Get approval statistics
    const { data: approvals, error: approvalsError } = await supabaseAdmin
      .from('approvals')
      .select('status')
      .eq('mentor_id', mentorId);

    // Get student count
    const { data: mentor, error: mentorError } = await supabaseAdmin
      .from('mentors')
      .select('department')
      .eq('id', mentorId)
      .single();

    const { data: students, error: studentsError } = await supabaseAdmin
      .from('students')
      .select('id')
      .eq('department', mentor?.department);

    if (jobsError || appsError || approvalsError || mentorError || studentsError) {
      return res.status(400).json({ error: 'Error fetching dashboard statistics' });
    }

    const stats = {
      totalJobs: jobs.length,
      activeJobs: jobs.filter(job => job.status === 'active').length,
      totalApplications: applications.length,
      acceptedApplications: applications.filter(app => app.status === 'accepted').length,
      rejectedApplications: applications.filter(app => app.status === 'rejected').length,
      pendingApplications: applications.filter(app => app.status === 'pending').length,
      pendingApprovals: approvals.filter(approval => approval.status === 'pending').length,
      totalStudents: students.length
    };

    res.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
