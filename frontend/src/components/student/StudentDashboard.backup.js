import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

// Centralized job data
const allMockJobs = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'TechCorp',
    location: 'Bangalore',
    type: 'Internship',
    salary: '₹25,000/month',
    skills: ['React', 'JavaScript', 'HTML', 'CSS'],
    match: 80,
    description: 'Work on cutting-edge web applications using React and modern JavaScript frameworks.',
    requirements: 'Strong knowledge of React, JavaScript, HTML/CSS. Experience with Git preferred.',
    deadline: '2024-03-15',
    postedDate: '2024-02-01'
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    location: 'Mumbai',
    type: 'Full Time',
    salary: '₹8-12 LPA',
    skills: ['Node.js', 'React', 'MongoDB', 'Express'],
    match: 90,
    description: 'Build scalable web applications from frontend to backend using modern technologies.',
    requirements: 'Experience with Node.js, React, and database technologies. Strong problem-solving skills.',
    deadline: '2024-03-20',
    postedDate: '2024-02-05'
  },
  {
    id: 3,
    title: 'Data Science Intern',
    company: 'DataTech',
    location: 'Remote',
    type: 'Internship',
    salary: '₹30,000/month',
    skills: ['Python', 'SQL', 'Machine Learning', 'Pandas'],
    match: 60,
    description: 'Work on data analysis and machine learning projects using Python and SQL.',
    requirements: 'Python programming, SQL knowledge, interest in data science and ML.',
    deadline: '2024-03-25',
    postedDate: '2024-02-10'
  },
  {
    id: 4,
    title: 'Backend Developer',
    company: 'CloudSoft',
    location: 'Delhi',
    type: 'Full Time',
    salary: '₹6-10 LPA',
    skills: ['Python', 'Django', 'PostgreSQL', 'AWS'],
    match: 70,
    description: 'Develop robust backend systems using Python and Django framework.',
    requirements: 'Python, Django, database knowledge, cloud experience preferred.',
    deadline: '2024-03-30',
    postedDate: '2024-02-12'
  },
  {
    id: 5,
    title: 'Mobile App Developer',
    company: 'AppStudio',
    location: 'Pune',
    type: 'Internship',
    salary: '₹20,000/month',
    skills: ['React Native', 'JavaScript', 'Firebase'],
    match: 40,
    description: 'Develop cross-platform mobile applications using React Native.',
    requirements: 'React Native, JavaScript, mobile development experience.',
    deadline: '2024-04-01',
    postedDate: '2024-02-15'
  }
];

// This function is replaced by the export default below
  const [userApplications, setUserApplications] = useState([
    {
      id: 1,
      jobTitle: 'Frontend Developer Intern',
      company: 'TechCorp',
      appliedDate: '2024-02-15',
      status: 'accepted',
      salary: '₹25,000/month',
      location: 'Bangalore',
      interviewDate: '2024-03-20',
      notes: 'Congratulations! You have been accepted for this position.'
    },
    {
      id: 2,
      jobTitle: 'Full Stack Developer',
      company: 'StartupXYZ',
      appliedDate: '2024-02-10',
      status: 'scheduled',
      salary: '₹8-12 LPA',
      location: 'Mumbai',
      interviewDate: '2024-03-25',
      notes: 'Technical round scheduled'
    }
  ]);

  const handleSignOut = async () => {
    try {
    await signOut();
      navigate('/');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  const handleApplyToJob = (job) => {
    // Add to applications
    const newApplication = {
      id: Date.now(),
      jobTitle: job.title,
      company: job.company,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'pending',
      salary: job.salary,
      location: job.location,
      interviewDate: null,
      notes: 'Application submitted successfully'
    };
    
    setUserApplications(prev => [...prev, newApplication]);
    setShowConfetti(true);
    setSelectedJob(null);
    
    // Hide confetti after 3 seconds
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSection />;
      case 'settings':
        return <SettingsSection />;
      case 'opportunities':
        return <OpportunitiesSection 
          onJobClick={setSelectedJob}
          appliedJobIds={userApplications.map(app => app.jobTitle)}
          allJobs={allMockJobs}
        />;
      case 'applications':
        return <ApplicationsSection applications={userApplications} />;
      default:
        return <OverviewSection setActiveTab={setActiveTab} userApplications={userApplications} allJobs={allMockJobs} />;
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      position: 'relative'
    }}>
      {/* Background Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 25% 25%, rgba(99, 102, 241, 0.05) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.05) 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }} />
      
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.5)',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--primary-gradient)',
                borderRadius: 'var(--radius-xl)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: 'var(--shadow-lg)'
              }}>
                🎓
              </div>
              <div>
            <h1 style={{
                  fontSize: '1.5rem',
                  fontWeight: '800',
                  color: 'var(--gray-900)',
                  margin: 0,
                  fontFamily: 'var(--font-heading)'
              }}>
                Student Portal
            </h1>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--gray-600)',
                  margin: 0,
                  fontWeight: '500'
                }}>
                  Welcome back, {user?.user_metadata?.name || 'Student'}!
                </p>
            </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative' }}>
              {/* Quick Stats */}
              <div style={{
                display: 'flex',
                gap: '1rem',
                padding: '0.5rem 1rem',
                background: 'rgba(99, 102, 241, 0.1)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: 'var(--primary-700)'
              }}>
                <span>📊 {userApplications.length} Applications</span>
                <span>✅ {userApplications.filter(app => app.status === 'accepted').length} Accepted</span>
              </div>
              
              {/* User Menu */}
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  style={{
                    width: '48px',
                    height: '48px',
                    background: 'var(--primary-gradient)',
                    border: 'none',
                    borderRadius: 'var(--radius-full)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    transition: 'all var(--transition)',
                    boxShadow: 'var(--shadow-md)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.boxShadow = 'var(--shadow-lg)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = 'var(--shadow-md)';
                  }}
                >
                  👤
                </button>
                
                {/* Settings Dropdown */}
                {showSettings && (
                  <div className="animate-fade-in" style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '0.5rem',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-xl)',
                    boxShadow: 'var(--shadow-xl)',
                    minWidth: '220px',
                    zIndex: 1000,
                    overflow: 'hidden'
                  }}>
                    <div style={{ padding: '0.5rem 0' }}>
                      <button
                        onClick={() => {
                          setActiveTab('profile');
                          setShowSettings(false);
                        }}
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          border: 'none',
                          background: 'transparent',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          color: 'var(--gray-700)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          fontWeight: '500',
                          transition: 'all var(--transition)'
                        }}
                        onMouseOver={(e) => e.target.style.background = 'var(--gray-50)'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        <span style={{ fontSize: '1.1rem' }}>👤</span>
                        My Profile
                      </button>
                      <button
                        onClick={() => {
                          setActiveTab('settings');
                          setShowSettings(false);
                        }}
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          border: 'none',
                          background: 'transparent',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          color: 'var(--gray-700)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          fontWeight: '500',
                          transition: 'all var(--transition)'
                        }}
                        onMouseOver={(e) => e.target.style.background = 'var(--gray-50)'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        <span style={{ fontSize: '1.1rem' }}>⚙️</span>
                        Settings
                      </button>
                      <hr style={{ 
                        margin: '0.5rem 0', 
                        border: 'none', 
                        borderTop: '1px solid var(--gray-200)' 
                      }} />
                      <button
                        onClick={handleSignOut}
                        style={{
                          width: '100%',
                          padding: '0.75rem 1rem',
                          border: 'none',
                          background: 'transparent',
                          textAlign: 'left',
                          cursor: 'pointer',
                          fontSize: '0.875rem',
                          color: '#ef4444',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          fontWeight: '500',
                          transition: 'all var(--transition)'
                        }}
                        onMouseOver={(e) => e.target.style.background = '#fef2f2'}
                        onMouseOut={(e) => e.target.style.background = 'transparent'}
                      >
                        <span style={{ fontSize: '1.1rem' }}>🚪</span>
                        Sign Out
              </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container" style={{ padding: '2rem 0', position: 'relative', zIndex: 1 }}>
        {/* Modern Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem',
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          padding: '0.75rem',
          borderRadius: 'var(--radius-2xl)',
          border: '1px solid rgba(226, 232, 240, 0.5)',
          boxShadow: 'var(--shadow-lg)',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}>
          {[
            { id: 'overview', label: 'Overview', icon: '📊', color: 'var(--primary-gradient)' },
            { id: 'opportunities', label: 'Jobs', icon: '🔍', color: 'var(--accent-gradient)' },
            { id: 'applications', label: 'Applications', icon: '📋', color: 'var(--success-gradient)' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="animate-fade-in"
              style={{
                padding: '0.75rem 1.5rem',
                border: 'none',
                borderRadius: 'var(--radius-xl)',
                background: activeTab === tab.id ? tab.color : 'transparent',
                color: activeTab === tab.id ? 'white' : 'var(--gray-600)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.875rem',
                fontWeight: activeTab === tab.id ? '700' : '600',
                transition: 'all var(--transition)',
                whiteSpace: 'nowrap',
                minWidth: 'fit-content',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.background = 'var(--gray-100)';
                  e.target.style.color = 'var(--gray-800)';
                  e.target.style.transform = 'translateY(-2px)';
                }
              }}
              onMouseOut={(e) => {
                if (activeTab !== tab.id) {
                  e.target.style.background = 'transparent';
                  e.target.style.color = 'var(--gray-600)';
                  e.target.style.transform = 'translateY(0)';
                }
              }}
            >
              <span style={{ 
                fontSize: '1.1rem',
                filter: activeTab === tab.id ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none'
              }}>
                {tab.icon}
              </span>
              <span style={{ 
                display: window.innerWidth < 768 ? 'none' : 'inline',
                textShadow: activeTab === tab.id ? '0 1px 2px rgba(0,0,0,0.1)' : 'none'
              }}>
                {tab.label}
              </span>
              {activeTab === tab.id && (
                <div style={{
                  position: 'absolute',
                  bottom: '0.25rem',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '20px',
                  height: '3px',
                  background: 'rgba(255, 255, 255, 0.8)',
                  borderRadius: 'var(--radius-full)'
                }} />
              )}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="animate-slide-up">
        {renderContent()}
        </div>
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '2rem',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative'
          }}>
            <button
              onClick={() => setSelectedJob(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: '#64748b'
              }}
            >
              ×
            </button>

          <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#1e293b',
            marginBottom: '0.5rem'
          }}>
              {selectedJob.title}
          </h2>
            
            <p style={{
              color: '#64748b',
              marginBottom: '1.5rem',
              fontSize: '1rem'
            }}>
              {selectedJob.company} • {selectedJob.location} • {selectedJob.type}
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>
                  Salary
                </h4>
                <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1e293b', margin: 0 }}>
                  {selectedJob.salary}
                </p>
              </div>
              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginBottom: '0.25rem' }}>
                  Application Deadline
                </h4>
                <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1e293b', margin: 0 }}>
                  {selectedJob.deadline}
                </p>
              </div>
        </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>
                Job Description
              </h4>
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: '1.6', margin: 0 }}>
                {selectedJob.description}
              </p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>
                Requirements
              </h4>
              <p style={{ fontSize: '0.875rem', color: '#64748b', lineHeight: '1.6', margin: 0 }}>
                {selectedJob.requirements}
              </p>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b', marginBottom: '0.5rem' }}>
                Required Skills
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {selectedJob.skills.map((skill, index) => (
                  <span key={index} style={{
                    padding: '0.25rem 0.5rem',
                    backgroundColor: '#e2e8f0',
                    color: '#64748b',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: '500'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleApplyToJob(selectedJob)}
              style={{
                width: '100%',
                padding: '1rem',
                backgroundColor: 'var(--caramel-yellow)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background-color 0.15s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#d97706'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'var(--caramel-yellow)'}
            >
              Apply for this Position
            </button>
          </div>
        </div>
      )}

      {/* Confetti Animation */}
      {showConfetti && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 2000
        }}>
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: '10px',
                height: '10px',
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'][Math.floor(Math.random() * 6)],
                left: `${Math.random() * 100}%`,
                top: '-10px',
                animation: `confetti-fall ${2 + Math.random() * 3}s linear forwards`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}

function OverviewSection({ setActiveTab, userApplications = [], allJobs = [] }) {
  // Calculate stats from user applications
  const stats = {
    total: userApplications.length,
    accepted: userApplications.filter(app => app.status === 'accepted').length,
    pending: userApplications.filter(app => app.status === 'pending').length,
    scheduled: userApplications.filter(app => app.status === 'scheduled').length,
    rejected: userApplications.filter(app => app.status === 'rejected').length
  };

  // Mock user skills (in real app, this would come from user profile)
  const userSkills = ['React', 'JavaScript', 'Node.js', 'Python', 'SQL'];

  // Filter jobs based on user skills for recommended section
  const recommendedJobs = allJobs
    .filter(job => job.skills.some(skill => userSkills.includes(skill)))
    .slice(0, 3); // Show only top 3 recommended jobs

  return (
    <div>
      {/* Modern Stats Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {[
          { 
            label: 'Applications', 
            value: stats.total.toString(), 
            icon: '📝', 
            gradient: 'var(--primary-gradient)',
            change: '+12%',
            changeType: 'positive'
          },
          { 
            label: 'Accepted', 
            value: stats.accepted.toString(), 
            icon: '✅', 
            gradient: 'var(--success-gradient)',
            change: '+8%',
            changeType: 'positive'
          },
          { 
            label: 'Pending', 
            value: stats.pending.toString(), 
            icon: '⏳', 
            gradient: 'var(--warning-gradient)',
            change: '-3%',
            changeType: 'negative'
          },
          { 
            label: 'Scheduled', 
            value: stats.scheduled.toString(), 
            icon: '🎯', 
            gradient: 'var(--accent-gradient)',
            change: '+5%',
            changeType: 'positive'
          }
        ].map((stat, index) => (
          <div key={index} className="card animate-fade-in" style={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(226, 232, 240, 0.5)',
            padding: '1.5rem',
            position: 'relative',
            overflow: 'hidden',
            animationDelay: `${index * 0.1}s`
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: stat.gradient
            }} />
            
            <div style={{
            display: 'flex',
            alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '1rem'
          }}>
            <div style={{
                width: '48px',
                height: '48px',
                background: stat.gradient,
                borderRadius: 'var(--radius-xl)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: 'var(--shadow-md)'
            }}>
              {stat.icon}
            </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.75rem',
                fontWeight: '600',
                color: stat.changeType === 'positive' ? '#10b981' : '#ef4444'
              }}>
                <span>{stat.changeType === 'positive' ? '↗️' : '↘️'}</span>
                {stat.change}
              </div>
            </div>
            
            <div>
              <div style={{
                fontSize: '2rem',
                fontWeight: '800',
                color: 'var(--gray-900)',
                lineHeight: 1,
                marginBottom: '0.25rem',
                fontFamily: 'var(--font-heading)'
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: 'var(--gray-600)',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
        </div>

      {/* Recommended Opportunities - Ultra Vibrant */}
      <div className="card animate-fade-in" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '2px solid rgba(226, 232, 240, 0.3)',
        padding: '2rem',
        borderRadius: 'var(--radius-2xl)',
        boxShadow: 'var(--shadow-xl)',
        marginBottom: '2rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'var(--primary-gradient)'
        }} />
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              background: 'var(--primary-gradient)',
              borderRadius: 'var(--radius-xl)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.75rem',
              boxShadow: 'var(--shadow-lg)'
            }}>
              💼
            </div>
            <h3 style={{
              fontSize: '1.75rem',
              fontWeight: '800',
              background: 'var(--primary-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              margin: 0,
              fontFamily: 'var(--font-heading)'
          }}>
            Recommended for You
          </h3>
          </div>
          <button
            onClick={() => setActiveTab('opportunities')}
            className="btn btn-primary"
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderRadius: 'var(--radius-full)',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            View All Jobs
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {recommendedJobs.map((job, index) => (
            <div key={index} className="animate-slate-up" style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(15px)',
              border: `2px solid ${job.match >= 80 ? 'rgba(16, 185, 129, 0.3)' : job.match >= 60 ? 'rgba(245, 158, 11, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
              borderRadius: 'var(--radius-xl)',
              padding: '1.75rem',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: 'var(--shadow-md)'
            }}>
              
              {/* Floating Match Badge */}
              <div style={{
                position: 'absolute',
                top: '-10px',
                right: '20px',
                width: '60px',
                height: '60px',
                background: job.match >= 80 ? 'radial-gradient(circle, #10b981, #059669)' : 
                           job.match >= 60 ? 'radial-gradient(circle, #f59e0b, #d97706)' : 
                           'radial-gradient(circle, #ef4444, #dc2626)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: '800',
                color: 'white',
                boxShadow: 'var(--shadow-lg)',
                border: '3px solid rgba(255, 255, 255, 0.9)'
              }}>
                {job.match}%
              </div>
              
              {/* Gradient Accent */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: job.match >= 80 ? 'var(--success-gradient)' : 
                           job.match >= 60 ? 'var(--warning-gradient)' : 
                           'var(--danger-gradient)'
              }} />
              
              <div style={{
                marginTop: '1rem',
                marginBottom: '1.25rem'
              }}>
                <h4 style={{
                  margin: 0,
                  fontWeight: '700',
                  color: 'var(--gray-900)',
                  marginBottom: '0.5rem',
                  fontSize: '1.125rem',
                  fontFamily: 'var(--font-heading)',
                  lineHeight: 1.3
                }}>
                  {job.title}
                </h4>
                <p style={{
                  margin: 0,
                  color: 'var(--gray-600)',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  {job.company}
                </p>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                marginBottom: '1.25rem'
              }}>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: 'rgba(59, 130, 246, 0.1)',
                  border: '2px solid rgba(59, 130, 246, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #3b82f6'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#3b82f6',
                    fontWeight: '700',
                    marginBottom: '0.25rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    💰 Salary
                  </div>
                  <div style={{
                    fontSize: '1rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {job.salary}
                  </div>
                </div>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: 'rgba(16, 185, 129, 0.1)',
                  border: '2px solid rgba(16, 185, 129, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #10b981'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#10b981',
                    fontWeight: '700',
                    marginBottom: '0.25rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    📍 Location
                  </div>
                  <div style={{
                    fontSize: '1rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {job.location}
                  </div>
                </div>
              </div>

              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '1.25rem'
              }}>
                {job.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} style={{
                    padding: '0.375rem 0.75rem',
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(226, 232, 240, 0.5)',
                    color: 'var(--gray-700)',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.75rem',
                  color: 'var(--gray-600)',
                  fontWeight: '600'
                }}>
                  <span>⏰</span>
                  Deadline: {job.deadline}
                </div>
                <span style={{
                  padding: '0.5rem 1rem',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(226, 232, 240, 0.5)',
                  color: 'var(--gray-700)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}>
                  {job.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scheduled Interviews - Ultra Vibrant */}
      <div className="card animate-fade-in" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '2px solid rgba(226, 232, 240, 0.3)',
        padding: '2rem',
        borderRadius: 'var(--radius-2xl)',
        boxShadow: 'var(--shadow-xl)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'var(--accent-gradient)'
        }} />
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '56px',
            height: '56px',
            background: 'var(--success-gradient)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            boxShadow: 'var(--shadow-lg)'
          }}>
            🎯
          </div>
          <h3 style={{
            fontSize: '1.75rem',
            fontWeight: '800',
            background: 'var(--accent-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0,
            fontFamily: 'var(--font-heading)'
          }}>
            Scheduled Interviews
          </h3>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {userApplications.filter(app => app.status === 'scheduled' || app.status === 'accepted').map((application, index) => (
            <div key={index} className="animate-slate-up" style={{
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(15px)',
              border: `2px solid ${application.status === 'accepted' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(59, 130, 246, 0.3)'}`,
              borderRadius: 'var(--radius-xl)',
              padding: '1.75rem',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              boxShadow: 'var(--shadow-md)'
            }}>

              {/* Gradient Accent */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: application.status === 'accepted' ? 'var(--success-gradient)' : 'var(--primary-gradient)'
              }} />

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '1.25rem'
            }}>
                <div>
                    <h4 style={{
                      margin: 0,
                    fontWeight: '700',
                    color: 'var(--gray-900)',
                    marginBottom: '0.5rem',
                    fontSize: '1rem',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {application.jobTitle}
                    </h4>
                    <p style={{
                      margin: 0,
                    color: 'var(--gray-600)',
                      fontSize: '0.875rem',
                    fontWeight: '600'
                    }}>
                    {application.company}
                    </p>
                </div>
                
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: application.status === 'accepted' ? 'radial-gradient(circle, #10b981, #059669)' : 'radial-gradient(circle, #3b82f6, #2563eb)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: 'translateY(-20px)',
                  boxShadow: 'var(--shadow-lg)',
                  border: '3px solid rgba(255, 255, 255, 0.9)'
                }}>
                    <span style={{
                      fontSize: '0.75rem',
                    fontWeight: '800',
                      color: 'white',
                    textAlign: 'center',
                    lineHeight: 1.2
                    }}>
                    {application.status.toUpperCase()}
                    </span>
                </div>
              </div>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
              }}>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: 'rgba(251, 146, 60, 0.1)',
                  border: '2px solid rgba(251, 146, 60, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #fb923c'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#fb923c',
                    fontWeight: '700',
                    marginBottom: '0.25rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    💰 Salary
                  </div>
                  <div style={{
                    fontSize: '1rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {application.salary}
                  </div>
                </div>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: 'rgba(34, 197, 94, 0.1)',
                  border: '2px solid rgba(34, 197, 94, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #22c55e'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#22c55e',
                    fontWeight: '700',
                    marginBottom: '0.25rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    📅 Date
                  </div>
                  <div style={{
                    fontSize: '1rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700',
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {application.interviewDate || 'TBD'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Default export for the main StudentDashboard component
export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  
  // Mock data
  const userApplications = [
    { jobTitle: 'Frontend Developer', company: 'TechCorp', status: 'scheduled', salary: '₹25,000/month', interviewDate: '2024-03-20' },
    { jobTitle: 'Full Stack Developer', company: 'StartupXYZ', status: 'accepted', salary: '₹8-12 LPA', interviewDate: '2024-03-18' },
    { jobTitle: 'React Developer', company: 'WebTech', status: 'pending', salary: '₹6-10 LPA', interviewDate: null },
    { jobTitle: 'JavaScript Developer', company: 'CodeCorp', status: 'rejected', salary: '₹5-8 LPA', interviewDate: null },
    { jobTitle: 'UI Developer', company: 'DesignStudio', status: 'accepted', salary: '₹7-9 LPA', interviewDate: '2024-03-22' }
  ];

  const allMockJobs = [
    { title: 'Frontend Developer Intern', company: 'TechCorp', salary: '₹25,000/month', location: 'Bangalore', skills: ['React', 'JavaScript', 'HTML', 'CSS'], deadline: '2024-03-15', type: 'Internship', match: 80 },
    { title: 'Full Stack Developer', company: 'StartupXYZ', salary: '₹8-12 LPA', location: 'Mumbai', skills: ['Node.js', 'React', 'MongoDB', 'Express'], deadline: '2024-03-20', type: 'Full Time', match: 85 },
    { title: 'Data Science Intern', company: 'DataTech', salary: '₹30,000/month', location: 'Remote', skills: ['Python', 'SQL', 'Machine Learning', 'Pandas'], deadline: '2024-03-25', type: 'Internship', match: 60 },
    { title: 'React Developer', company: 'WebTech', salary: '₹6-10 LPA', location: 'Chennai', skills: ['React', 'Redux', 'TypeScript', 'Jest'], deadline: '2024-03-18', type: 'Full Time', match: 75 },
    { title: 'Mobile Developer', company: 'AppCorp', salary: '₹7-11 LPA', location: 'Delhi', skills: ['React Native', 'JavaScript', 'MongoDB', 'Express'], deadline: '2024-03-22', type: 'Full Time', match: 70 }
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      position: 'relative'
    }}>
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(226, 232, 240, 0.5)',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'var(--primary-gradient)',
                borderRadius: 'var(--radius-xl)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: 'var(--shadow-lg)'
              }}>
                👨‍🎓
              </div>
              <h1 style={{
                margin: 0,
                fontSize: '1.75rem',
                fontWeight: '800',
                color: 'var(--gray-900)',
                fontFamily: 'var(--font-heading)'
              }}>
                Student Portal
              </h1>
            </div>
            
            <div style={{
              display: 'flex',
              gap: '1rem',
              padding: '0.5rem 1rem',
              background: 'rgba(255, 255, 255, 0.8)',
              borderRadius: 'var(--radius-full)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(226, 232, 240, 0.5)'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--primary-600)' }}>5</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>Applied</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--success-600)' }}>2</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-600)' }}>Accepted</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '2rem',
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          padding: '0.5rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid rgba(226, 232, 240, 0.3)',
          boxShadow: 'var(--shadow-lg)'
        }}>
          {[
            { id: 'overview', label: 'Overview', icon: '📊', gradient: 'var(--primary-gradient)', color: '#3b82f6' },
            { id: 'jobs', label: 'Jobs', icon: '💼', gradient: 'var(--accent-gradient)', color: '#8b5cf6' },
            { id: 'applications', label: 'Applications', icon: '📝', gradient: 'var(--warning-gradient)', color: '#f59e0b' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                background: activeTab === tab.id ? tab.gradient : 'transparent',
                color: activeTab === tab.id ? 'white' : 'var(--gray-600)',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                fontSize: '0.875rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                position: 'relative'
              }}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Content */}
        {activeTab === 'overview' ? (
          <OverviewSection setActiveTab={setActiveTab} userApplications={userApplications} allJobs={allMockJobs} />
        ) : (
          <div className="card animate-fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section</h3>
            <p>Coming soon...</p>
          </div>
        )}
      </main>
    </div>
  );
}
