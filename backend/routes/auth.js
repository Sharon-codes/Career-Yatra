const express = require('express');
const { supabase, supabaseAdmin } = require('../config/supabase');
const router = express.Router();

// User registration
router.post('/register', async (req, res) => {
  try {
    const { email, password, userData } = req.body;

    // Register user with Supabase Auth
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: userData,
      email_confirm: true // Auto-confirm email for development
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    // Create profile record
    const { error: profileError } = await supabaseAdmin
      .from('profiles')
      .insert({
        id: data.user.id,
        name: userData.name,
        email: email,
        user_type: userData.user_type
      });

    if (profileError) {
      console.error('Profile creation error:', profileError);
      // Don't fail the registration if profile creation fails
    }

    // Create department-specific record
    if (userData.user_type === 'student') {
      const { error: studentError } = await supabaseAdmin
        .from('students')
        .insert({
          id: data.user.id,
          mentor_name: userData.mentor_name,
          college_id: userData.college_id,
          year: userData.year,
          department: userData.department
        });

      if (studentError) {
        console.error('Student record creation error:', studentError);
      }
    } else if (userData.user_type === 'mentor') {
      const { error: mentorError } = await supabaseAdmin
        .from('mentors')
        .insert({
          id: data.user.id,
          employee_id: userData.employee_id,
          department: userData.department,
          designation: userData.designation
        });

      if (mentorError) {
        console.error('Mentor record creation error:', mentorError);
      }
    }

    res.status(201).json({
      message: 'User registered successfully',
      user: data.user
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// User login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({
      message: 'Login successful',
      user: data.user,
      session: data.session
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user profile
router.get('/profile/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    // Get basic profile
    const { data: profile, error: profileError } = await supabaseAdmin
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (profileError) {
      return res.status(404).json({ error: 'Profile not found' });
    }

    // Get department-specific data
    let departmentData = null;
    if (profile.user_type === 'student') {
      const { data: studentData, error: studentError } = await supabaseAdmin
        .from('students')
        .select('*')
        .eq('id', userId)
        .single();

      if (!studentError) {
        departmentData = studentData;
      }
    } else if (profile.user_type === 'mentor') {
      const { data: mentorData, error: mentorError } = await supabaseAdmin
        .from('mentors')
        .select('*')
        .eq('id', userId)
        .single();

      if (!mentorError) {
        departmentData = mentorData;
      }
    }

    res.json({
      profile,
      departmentData
    });

  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Logout
router.post('/logout', async (req, res) => {
  try {
    const { error } = await supabase.auth.signOut();
    
    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: 'Logout successful' });

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
