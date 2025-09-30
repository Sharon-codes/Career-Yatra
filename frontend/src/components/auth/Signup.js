import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function Signup() {
  const [userType, setUserType] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleUserTypeSelect = (type) => {
    setUserType(type);
  };

  if (!userType) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff8c42 100%)',
        padding: '2rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Animation */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 20% 80%, rgba(255, 107, 53, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(247, 147, 30, 0.2) 0%, transparent 50%)
          `,
          animation: 'float 6s ease-in-out infinite'
        }} />
        
        <div className="container">
          <div style={{ 
            maxWidth: '600px', 
            width: '90%',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1
          }}>
            <div className="card animate-slide-up" style={{
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
              padding: '3rem 2.5rem',
              borderRadius: 'var(--radius-2xl)'
            }}>
              {/* Logo/Brand */}
              <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                <img 
                  src="/image.png" 
                  alt="Career Yatra Logo" 
                  style={{
                    width: '150px',
                    height: '150px',
                    objectFit: 'contain',
                    margin: '0 auto 1.5rem',
                    borderRadius: 'var(--radius-xl)',
                    boxShadow: '0 10px 30px rgba(255, 107, 53, 0.3)'
                  }}
                />
                <h1 style={{
                  fontSize: '2.8rem',
                  fontWeight: '800',
                  color: '#ff6b35',
                  marginBottom: '0.75rem',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '-0.02em',
                  textShadow: '0 2px 4px rgba(255, 107, 53, 0.3)'
                }}>
                  Career Yatra
                </h1>
                <p style={{ 
                  color: 'var(--gray-600)',
                  fontSize: '1.15rem',
                  fontWeight: '500',
                  lineHeight: '1.5'
                }}>
                  Choose your role to get started
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
                marginBottom: '2rem'
              }}>
                <button
                  onClick={() => handleUserTypeSelect('student')}
                  style={{
                    padding: '2.5rem 1.5rem',
                    textAlign: 'center',
                    border: '2px solid rgba(255, 107, 53, 0.2)',
                    borderRadius: 'var(--radius-xl)',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    color: 'var(--gray-800)',
                    cursor: 'pointer',
                    transition: 'all var(--transition)',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-5px) scale(1.02)';
                    e.target.style.boxShadow = '0 15px 35px rgba(255, 107, 53, 0.2)';
                    e.target.style.borderColor = '#ff6b35';
                    e.target.style.background = 'rgba(255, 107, 53, 0.05)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0) scale(1)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
                    e.target.style.borderColor = 'rgba(255, 107, 53, 0.2)';
                    e.target.style.background = 'rgba(255, 255, 255, 0.8)';
                  }}
                >
                  <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎓</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>I'm a Student</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '500', color: 'var(--gray-600)', lineHeight: '1.4' }}>
                    Looking for internships and placements
                  </div>
                </button>

                <button
                  onClick={() => handleUserTypeSelect('mentor')}
                  style={{
                    padding: '2.5rem 1.5rem',
                    textAlign: 'center',
                    border: '2px solid rgba(255, 107, 53, 0.2)',
                    borderRadius: 'var(--radius-xl)',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    color: 'var(--gray-800)',
                    cursor: 'pointer',
                    transition: 'all var(--transition)',
                    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'translateY(-5px) scale(1.02)';
                    e.target.style.boxShadow = '0 15px 35px rgba(255, 107, 53, 0.2)';
                    e.target.style.borderColor = '#ff6b35';
                    e.target.style.background = 'rgba(255, 107, 53, 0.05)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'translateY(0) scale(1)';
                    e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.1)';
                    e.target.style.borderColor = 'rgba(255, 107, 53, 0.2)';
                    e.target.style.background = 'rgba(255, 255, 255, 0.8)';
                  }}
                >
                  <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>👨‍🏫</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>I'm a Mentor</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '500', color: 'var(--gray-600)', lineHeight: '1.4' }}>
                    Faculty member guiding students
                  </div>
                </button>
              </div>

              <div style={{ textAlign: 'center' }}>
                <p style={{ 
                  color: 'var(--gray-600)',
                  fontSize: '1rem',
                  fontWeight: '500'
                }}>
                  Already have an account?{' '}
                  <Link 
                    to="/login" 
                    style={{ 
                      color: '#ff6b35', 
                      fontWeight: '700',
                      textDecoration: 'none',
                      transition: 'all var(--transition)'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.color = '#e55a2b';
                      e.target.style.textShadow = '0 0 8px rgba(255, 107, 53, 0.3)';
                    }}
                    onMouseOut={(e) => {
                      e.target.style.color = '#ff6b35';
                      e.target.style.textShadow = 'none';
                    }}
                  >
                    Sign in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-20px);
            }
          }
        `}</style>
      </div>
    );
  }

  if (userType === 'student') {
    return <StudentSignupForm />;
  }

  if (userType === 'mentor') {
    return <MentorSignupForm />;
  }

  return null;
}

function StudentSignupForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    mentorName: '',
    collegeId: '',
    year: '',
    department: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setError('');
      setLoading(true);
      const { data, error } = await signUp(formData.email, formData.password, {
        name: formData.name,
        mentor_name: formData.mentorName,
        college_id: formData.collegeId,
        year: formData.year,
        department: formData.department,
        user_type: 'student'
      });
      
      if (error) {
        setError(error.message);
      } else {
        navigate('/student/profile');
      }
    } catch (err) {
      setError('Failed to create account');
    }
    
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff8c42 100%)',
      padding: '2rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Animation */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 80%, rgba(255, 107, 53, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(247, 147, 30, 0.2) 0%, transparent 50%)
        `,
        animation: 'float 6s ease-in-out infinite'
      }} />
      
      <div className="container">
        <div style={{ 
          maxWidth: '600px', 
          width: '90%',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          <div className="card animate-slide-up" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            padding: '3rem 2.5rem',
            borderRadius: 'var(--radius-2xl)'
          }}>
            {/* Logo/Brand */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <img 
                src="/image.png" 
                alt="Career Yatra Logo" 
                style={{
                  width: '130px',
                  height: '130px',
                  objectFit: 'contain',
                  margin: '0 auto 1.5rem',
                  borderRadius: 'var(--radius-xl)',
                  boxShadow: '0 10px 30px rgba(255, 107, 53, 0.3)'
                }}
              />
              <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: '#ff6b35',
                marginBottom: '0.75rem',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 4px rgba(255, 107, 53, 0.3)'
              }}>
                Student Registration
              </h1>
              <p style={{ 
                color: 'var(--gray-600)',
                fontSize: '1.1rem',
                fontWeight: '500',
                lineHeight: '1.5'
              }}>
                Let's get your profile started
              </p>
            </div>

            {error && (
              <div className="animate-bounce-in" style={{
                background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
                color: '#dc2626',
                padding: '1rem',
                borderRadius: 'var(--radius-lg)',
                marginBottom: '1.5rem',
                border: '1px solid #fecaca',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>👤</span>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>📧</span>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🔒</span>
                    Password *
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🔒</span>
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>👨‍🏫</span>
                    Mentor Name *
                  </label>
                  <input
                    type="text"
                    name="mentorName"
                    value={formData.mentorName}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🆔</span>
                    College ID *
                  </label>
                  <input
                    type="text"
                    name="collegeId"
                    value={formData.collegeId}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>📅</span>
                    Academic Year *
                  </label>
                  <select
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="5th Year">5th Year</option>
                  </select>
                </div>

                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🏛️</span>
                    Department *
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">Select Department</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="CSE">Computer Science Engineering</option>
                    <option value="ECE">Electronics & Communication Engineering</option>
                    <option value="BioTech">BioTechnology</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{ 
                  width: '100%', 
                  padding: '1.25rem 2rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                  transition: 'all var(--transition)',
                  boxShadow: '0 8px 25px rgba(255, 107, 53, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.5rem'
                }}
                onMouseOver={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.4)';
                  }
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.3)';
                }}
              >
                {loading ? (
                  <>
                    <span style={{
                      width: '20px',
                      height: '20px',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }} />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: '1.2rem' }}>🚀</span>
                    Create Account
                  </>
                )}
              </button>
            </form>

            <div style={{ textAlign: 'center' }}>
              <p style={{ 
                color: 'var(--gray-600)',
                fontSize: '1rem',
                fontWeight: '500'
              }}>
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  style={{ 
                    color: '#ff6b35', 
                    fontWeight: '700',
                    textDecoration: 'none',
                    transition: 'all var(--transition)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.color = '#e55a2b';
                    e.target.style.textShadow = '0 0 8px rgba(255, 107, 53, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.color = '#ff6b35';
                    e.target.style.textShadow = 'none';
                  }}
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

function MentorSignupForm() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    employeeId: '',
    department: '',
    designation: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      setError('');
      setLoading(true);
      const { data, error } = await signUp(formData.email, formData.password, {
        name: formData.name,
        employee_id: formData.employeeId,
        department: formData.department,
        designation: formData.designation,
        user_type: 'mentor'
      });
      
      if (error) {
        setError(error.message);
      } else {
        navigate('/mentor/dashboard');
      }
    } catch (err) {
      setError('Failed to create account');
    }
    
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff8c42 100%)',
      padding: '2rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Animation */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 80%, rgba(255, 107, 53, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 40% 40%, rgba(247, 147, 30, 0.2) 0%, transparent 50%)
        `,
        animation: 'float 6s ease-in-out infinite'
      }} />
      
      <div className="container">
        <div style={{ 
          maxWidth: '600px', 
          width: '90%',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          <div className="card animate-slide-up" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            padding: '3rem 2.5rem',
            borderRadius: 'var(--radius-2xl)'
          }}>
            {/* Logo/Brand */}
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <img 
                src="/image.png" 
                alt="Career Yatra Logo" 
                style={{
                  width: '130px',
                  height: '130px',
                  objectFit: 'contain',
                  margin: '0 auto 1.5rem',
                  borderRadius: 'var(--radius-xl)',
                  boxShadow: '0 10px 30px rgba(255, 107, 53, 0.3)'
                }}
              />
              <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: '#ff6b35',
                marginBottom: '0.75rem',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '-0.02em',
                textShadow: '0 2px 4px rgba(255, 107, 53, 0.3)'
              }}>
                Mentor Registration
              </h1>
              <p style={{ 
                color: 'var(--gray-600)',
                fontSize: '1.1rem',
                fontWeight: '500',
                lineHeight: '1.5'
              }}>
                Join as a faculty mentor
              </p>
            </div>

            {error && (
              <div className="animate-bounce-in" style={{
                background: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)',
                color: '#dc2626',
                padding: '1rem',
                borderRadius: 'var(--radius-lg)',
                marginBottom: '1.5rem',
                border: '1px solid #fecaca',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.875rem',
                fontWeight: '500'
              }}>
                <span style={{ fontSize: '1.2rem' }}>⚠️</span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>👤</span>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>📧</span>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🔒</span>
                    Password *
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🔒</span>
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🆔</span>
                    Employee ID *
                  </label>
                  <input
                    type="text"
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '0.75rem',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    color: 'var(--gray-700)'
                  }}>
                    <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🏛️</span>
                    Department *
                  </label>
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    required
                    style={{
                      width: '100%',
                      padding: '1rem 1.25rem',
                      border: '2px solid var(--gray-200)',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-primary)',
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      transition: 'all var(--transition)',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#ff6b35';
                      e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--gray-200)';
                      e.target.style.boxShadow = 'none';
                    }}
                  >
                    <option value="">Select Department</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="CSE">Computer Science Engineering</option>
                    <option value="ECE">Electronics & Communication Engineering</option>
                    <option value="BioTech">BioTechnology</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: '2rem' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)'
                }}>
                  <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🎓</span>
                  Designation *
                </label>
                <select
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '1rem 1.25rem',
                    border: '2px solid var(--gray-200)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-primary)',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    transition: 'all var(--transition)',
                    outline: 'none',
                    cursor: 'pointer'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#ff6b35';
                    e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--gray-200)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <option value="">Select Designation</option>
                  <option value="Professor">Professor</option>
                  <option value="Associate Professor">Associate Professor</option>
                  <option value="Assistant Professor">Assistant Professor</option>
                  <option value="Lecturer">Lecturer</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{ 
                  width: '100%', 
                  padding: '1.25rem 2rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  cursor: 'pointer',
                  transition: 'all var(--transition)',
                  boxShadow: '0 8px 25px rgba(255, 107, 53, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  marginBottom: '1.5rem'
                }}
                onMouseOver={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.4)';
                  }
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.3)';
                }}
              >
                {loading ? (
                  <>
                    <span style={{
                      width: '20px',
                      height: '20px',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }} />
                    Creating Account...
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: '1.2rem' }}>🚀</span>
                    Create Account
                  </>
                )}
              </button>
            </form>

            <div style={{ textAlign: 'center' }}>
              <p style={{ 
                color: 'var(--gray-600)',
                fontSize: '1rem',
                fontWeight: '500'
              }}>
                Already have an account?{' '}
                <Link 
                  to="/login" 
                  style={{ 
                    color: '#ff6b35', 
                    fontWeight: '700',
                    textDecoration: 'none',
                    transition: 'all var(--transition)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.color = '#e55a2b';
                    e.target.style.textShadow = '0 0 8px rgba(255, 107, 53, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.color = '#ff6b35';
                    e.target.style.textShadow = 'none';
                  }}
                >
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Signup;
