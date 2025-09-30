import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import PostJob from './PostJob';
import Approvals from './Approvals';
import JobManagement from './JobManagement';
import MyStudents from './MyStudents';

function MentorDashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [showSettings, setShowSettings] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);

  const handleSignOut = async () => {
    try {
    await signOut();
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const renderContent = () => {
    if (showEditProfile) {
      return <EditProfileSection user={user} onClose={() => setShowEditProfile(false)} />;
    }
    
    switch (activeSection) {
      case 'post-job':
        return <PostJob />;
      case 'approvals':
        return <Approvals />;
      case 'job-management':
        return <JobManagement />;
      case 'my-students':
        return <MyStudents />;
      default:
        return <Overview setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #fff5f0 0%, #ffe8dc 100%)',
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
          radial-gradient(circle at 25% 25%, rgba(255, 107, 53, 0.08) 0%, transparent 50%),
          radial-gradient(circle at 75% 75%, rgba(247, 147, 30, 0.08) 0%, transparent 50%)
        `,
        pointerEvents: 'none'
      }} />
      
      <header style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '2px solid rgba(255, 107, 53, 0.1)',
        padding: '1rem 0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 4px 20px rgba(255, 107, 53, 0.1)'
      }}>
        <div className="container">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img 
                src="/image.png" 
                alt="Career Yatra Logo" 
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: '0 4px 15px rgba(255, 107, 53, 0.2)'
                }}
              />
              <div>
              <h1 style={{
                  fontSize: '1.75rem',
                  fontWeight: '800',
                  color: '#ff6b35',
                  margin: 0,
                  fontFamily: 'var(--font-heading)',
                  textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
              }}>
                Mentor Portal
              </h1>
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--gray-600)',
                  margin: 0,
                  fontWeight: '500'
                }}>
                  Welcome back, {user?.user_metadata?.name || 'Mentor'}!
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                onClick={() => setShowSettings(!showSettings)}
                style={{
                  width: '44px',
                  height: '44px',
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  border: 'none',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                  boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)',
                  transition: 'all 0.2s ease'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                ⚙️
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Settings Dropdown */}
      {showSettings && (
        <div style={{
          position: 'fixed',
          top: '80px',
          right: '20px',
          background: 'rgba(255, 255, 255, 0.98)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(255, 107, 53, 0.1)',
          borderRadius: 'var(--radius-xl)',
          padding: '1rem',
          boxShadow: '0 10px 40px rgba(255, 107, 53, 0.2)',
          zIndex: 200,
          minWidth: '200px'
        }}>
          <button 
            className="btn btn-secondary" 
            style={{ 
              width: '100%', 
              marginBottom: '0.5rem',
              background: 'rgba(255, 107, 53, 0.1)',
              color: '#ff6b35',
              border: '1px solid rgba(255, 107, 53, 0.2)'
            }}
            onClick={() => {
              setShowEditProfile(true);
              setShowSettings(false);
            }}
          >
            👤 Edit Profile
          </button>
          <button 
            className="btn btn-danger" 
            style={{ 
              width: '100%',
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
            }}
            onClick={handleSignOut}
          >
            🚪 Sign Out
          </button>
        </div>
      )}

      <div className="container" style={{ padding: '2rem 0', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', gap: '2rem' }}>
          {/* Modern Sidebar with Orange Theme */}
          <div style={{
            width: '240px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: 'var(--radius-2xl)',
            padding: '1.5rem',
            height: 'fit-content',
            border: '2px solid rgba(255, 107, 53, 0.1)',
            boxShadow: '0 10px 30px rgba(255, 107, 53, 0.15)',
            position: 'sticky',
            top: '2rem'
          }}>
            <div style={{
              marginBottom: '1.5rem',
              paddingBottom: '1rem',
              borderBottom: '2px solid rgba(255, 107, 53, 0.1)'
            }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '700',
                color: '#ff6b35',
                margin: 0,
                fontFamily: 'var(--font-heading)'
              }}>
                Navigation
              </h3>
            </div>
            
            <nav>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  { id: 'overview', label: 'Overview', icon: '📊' },
                  { id: 'post-job', label: 'Post Job', icon: '💼' },
                  { id: 'approvals', label: 'Approvals', icon: '✅' },
                  { id: 'job-management', label: 'Jobs', icon: '📋' },
                  { id: 'my-students', label: 'Students', icon: '👥' }
                ].map((item) => (
                  <li key={item.id} style={{ marginBottom: '0.5rem' }}>
                    <button
                      onClick={() => setActiveSection(item.id)}
                      className="animate-fade-in"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        border: 'none',
                        borderRadius: 'var(--radius-lg)',
                        background: activeSection === item.id ? 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' : 'transparent',
                        color: activeSection === item.id ? 'white' : '#ff6b35',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        fontSize: '0.875rem',
                        fontWeight: activeSection === item.id ? '700' : '600',
                        transition: 'all var(--transition)',
                        position: 'relative',
                        boxShadow: activeSection === item.id ? '0 4px 15px rgba(255, 107, 53, 0.3)' : 'none'
                      }}
                      onMouseOver={(e) => {
                        if (activeSection !== item.id) {
                          e.target.style.background = 'rgba(255, 107, 53, 0.1)';
                          e.target.style.transform = 'translateX(4px)';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (activeSection !== item.id) {
                          e.target.style.background = 'transparent';
                          e.target.style.transform = 'translateX(0)';
                        }
                      }}
                    >
                      <span style={{ 
                        fontSize: '1.1rem',
                        filter: activeSection === item.id ? 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' : 'none'
                      }}>
                        {item.icon}
                      </span>
                      <span style={{
                        textShadow: activeSection === item.id ? '0 1px 2px rgba(0,0,0,0.1)' : 'none'
                      }}>
                      {item.label}
                      </span>
                      {activeSection === item.id && (
                        <div style={{
                          position: 'absolute',
                          right: '0.75rem',
                          width: '6px',
                          height: '6px',
                          background: 'rgba(255, 255, 255, 0.9)',
                          borderRadius: 'var(--radius-full)',
                          boxShadow: '0 0 8px rgba(255, 255, 255, 0.5)'
                        }} />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Main Content */}
          <div style={{ flex: 1 }}>
            <div className="animate-slide-up">
            {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Overview({ setActiveSection }) {
  // Calculate actual stats
  const stats = {
    activeJobs: 5,
    totalStudents: 5, // Matching the 5 students in MyStudents
    pendingApprovals: 3,
    totalApplications: 24 // Matching sum of all student applications (5+8+3+6+2)
  };

  return (
    <div>
      {/* Modern Stats Grid with Orange Theme */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.5rem',
        marginBottom: '0'
      }}>
        {[
          { 
            label: 'Active Jobs', 
            value: stats.activeJobs.toString(), 
            icon: '💼', 
            gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
            change: '+2 this week',
            changeType: 'positive'
          },
          { 
            label: 'My Students', 
            value: stats.totalStudents.toString(), 
            icon: '👥', 
            gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            change: '+3 new',
            changeType: 'positive'
          },
          { 
            label: 'Pending Approvals', 
            value: stats.pendingApprovals.toString(), 
            icon: '📝', 
            gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
            change: '2 urgent',
            changeType: 'warning'
          },
          { 
            label: 'Applications', 
            value: stats.totalApplications.toString(), 
            icon: '✅', 
            gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
            change: '+12 today',
            changeType: 'positive'
          }
        ].map((stat, index) => (
          <div key={index} className="card animate-fade-in" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(255, 107, 53, 0.1)',
            padding: '1.75rem',
            position: 'relative',
            overflow: 'hidden',
            animationDelay: `${index * 0.1}s`,
            borderRadius: 'var(--radius-xl)',
            boxShadow: '0 8px 25px rgba(255, 107, 53, 0.15)'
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
                width: '52px',
                height: '52px',
                background: stat.gradient,
                borderRadius: 'var(--radius-xl)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
                fontSize: '1.5rem',
                boxShadow: '0 6px 20px rgba(255, 107, 53, 0.25)'
            }}>
              {stat.icon}
              </div>
              <div style={{
                fontSize: '0.75rem',
                fontWeight: '700',
                color: stat.changeType === 'positive' ? '#10b981' : 
                       stat.changeType === 'warning' ? '#f59e0b' : '#ef4444',
                textAlign: 'right',
                background: stat.changeType === 'positive' ? 'rgba(16, 185, 129, 0.1)' : 
                           stat.changeType === 'warning' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                padding: '0.25rem 0.75rem',
                borderRadius: 'var(--radius-full)'
              }}>
                {stat.change}
              </div>
            </div>
            
            <div>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: 'var(--gray-900)',
                lineHeight: 1,
                marginBottom: '0.5rem',
                fontFamily: 'var(--font-heading)'
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '0.875rem',
                color: '#ff6b35',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Edit Profile Section Component
function EditProfileSection({ user, onClose }) {
  const [profileData, setProfileData] = useState({
    name: user?.user_metadata?.name || '',
    email: user?.email || '',
    employeeId: user?.user_metadata?.employee_id || '',
    department: user?.user_metadata?.department || '',
    designation: user?.user_metadata?.designation || '',
    password: '',
    confirmPassword: ''
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Save profile data (would typically make API call here)
    if (profileData.password && profileData.password !== profileData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  return (
    <div className="card animate-fade-in" style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      border: '2px solid rgba(255, 107, 53, 0.1)',
      padding: '2rem',
      borderRadius: 'var(--radius-2xl)',
      boxShadow: '0 10px 30px rgba(255, 107, 53, 0.15)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)'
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
            background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            boxShadow: '0 6px 20px rgba(255, 107, 53, 0.3)'
          }}>
            👨‍🏫
          </div>
          <h3 style={{
            fontSize: '1.75rem',
            fontWeight: '800',
            color: '#ff6b35',
            margin: 0,
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
          }}>
            Edit Profile
          </h3>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: '700'
            }}
          >
            ← Back
          </button>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={isEditing ? "btn btn-success" : "btn btn-primary"}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: '700',
              background: isEditing ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)'
            }}
          >
            {isEditing ? `💾 Save` : `✏️ Edit`}
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        {[
          { label: 'Full Name', field: 'name', type: 'text', icon: '👤' },
          { label: 'Email', field: 'email', type: 'email', icon: '📧' },
          { label: 'Employee ID', field: 'employeeId', type: 'text', icon: '🆔' },
          { label: 'Department', field: 'department', type: 'text', icon: '🏢' },
          { label: 'Designation', field: 'designation', type: 'text', icon: '🎓' }
        ].map((field, index) => (
          <div key={index}>
            <label style={{
                display: 'flex',
              alignItems: 'center',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem',
              gap: '0.5rem'
            }}>
              <span>{field.icon}</span>
              {field.label}
            </label>
            <input
              type={field.type}
              value={profileData[field.field]}
              onChange={(e) => handleInputChange(field.field, e.target.value)}
              disabled={!isEditing}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(255, 107, 53, 0.2)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease',
                outline: 'none'
              }}
              onFocus={(e) => {
                if (isEditing) {
                  e.target.style.borderColor = '#ff6b35';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.2)';
                }
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255, 107, 53, 0.2)';
                e.target.style.boxShadow = 'none';
              }}
            />
              </div>
            ))}
        </div>

      {isEditing && (
        <div style={{ marginTop: '2rem' }}>
          <h4 style={{
            fontSize: '1.125rem',
            fontWeight: '700',
            color: '#ff6b35',
            marginBottom: '1rem',
            fontFamily: 'var(--font-heading)'
          }}>
            Change Password
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            <div>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.875rem',
                fontWeight: '600',
                color: 'var(--gray-700)',
                marginBottom: '0.5rem',
                gap: '0.5rem'
              }}>
                <span>🔒</span>
                New Password
              </label>
              <input
                type="password"
                value={profileData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="Leave blank to keep current password"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid rgba(255, 107, 53, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '1rem',
                  background: 'rgba(255, 255, 255, 0.9)',
                  color: 'var(--gray-900)',
                  transition: 'all 0.2s ease',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#ff6b35';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 107, 53, 0.2)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
            <div>
              <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '0.875rem',
                fontWeight: '600',
                color: 'var(--gray-700)',
                marginBottom: '0.5rem',
                gap: '0.5rem'
              }}>
                <span>🔒</span>
                Confirm Password
              </label>
              <input
                type="password"
                value={profileData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                placeholder="Confirm new password"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  border: '2px solid rgba(255, 107, 53, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '1rem',
                  background: 'rgba(255, 255, 255, 0.9)',
                  color: 'var(--gray-900)',
                  transition: 'all 0.2s ease',
                  outline: 'none'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#ff6b35';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.2)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 107, 53, 0.2)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>
          </div>

          <div style={{
            display: 'flex',
            gap: '1rem',
            marginTop: '2rem',
            justifyContent: 'flex-end'
          }}>
            <button
              onClick={() => setIsEditing(false)}
              className="btn btn-secondary"
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '0.875rem',
                fontWeight: '700'
              }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="btn btn-success"
              style={{
                padding: '0.75rem 1.5rem',
                fontSize: '0.875rem',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
              }}
            >
              Save Changes
              </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MentorDashboard;