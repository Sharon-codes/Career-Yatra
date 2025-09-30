import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../common/LanguageSwitcher';

function OverviewSection({ setActiveTab, userApplications = [], allJobs = [] }) {
  const { t } = useTranslation();
  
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
            labelKey: 'applicationsCount', 
            value: stats.total.toString(), 
            icon: '📝', 
            gradient: 'var(--primary-gradient)',
            change: '+12%',
            changeType: 'positive'
          },
          { 
            labelKey: 'accepted', 
            value: stats.accepted.toString(), 
            icon: '✅', 
            gradient: 'var(--success-gradient)',
            change: '+8%',
            changeType: 'positive'
          },
          { 
            labelKey: 'pending', 
            value: stats.pending.toString(), 
            icon: '⏳', 
            gradient: 'var(--warning-gradient)',
            change: '-3%',
            changeType: 'negative'
          },
          { 
            labelKey: 'scheduled', 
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
                {t(stat.labelKey)}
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
              color: '#ff6b35',
              margin: 0,
              fontFamily: 'var(--font-heading)',
              textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
            }}>
              {t('recommendedForYou')}
            </h3>
          </div>
          <button
            onClick={() => setActiveTab('jobs')}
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
            {t('viewAllJobs')}
          </button>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {recommendedJobs.map((job, index) => (
            <div key={index} className="animate-slide-up" style={{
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
                top: '10px',
                right: '10px',
                width: '50px',
                height: '50px',
                background: job.match >= 80 ? 'radial-gradient(circle, #10b981, #059669)' : 
                           job.match >= 60 ? 'radial-gradient(circle, #f59e0b, #d97706)' : 
                           'radial-gradient(circle, #ef4444, #dc2626)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: '800',
                color: 'white',
                boxShadow: 'var(--shadow-lg)',
                border: '2px solid rgba(255, 255, 255, 0.9)',
                zIndex: 10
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
                  {t(job.title)}
                </h4>
                <p style={{
                  margin: 0,
                  color: 'var(--gray-600)',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  {t(job.company)}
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
                    💰 {t('salary')}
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
                    📍 {t('location')}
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
                    {t(skill)}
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
                  {t('deadline')}: {job.deadline}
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
                  {job.type === 'INTERNSHIP' ? t('internship') : job.type === 'FULL TIME' ? t('fullTime') : job.type}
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
            color: '#ff6b35',
            margin: 0,
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
          }}>
            {t('scheduledInterviews')}
          </h3>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem'
        }}>
          {userApplications.filter(app => app.status === 'scheduled' || app.status === 'accepted').map((application, index) => (
            <div key={index} className="animate-slide-up" style={{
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
                  {t(application.jobTitle)}
                </h4>
                  <p style={{
                    margin: 0,
                    color: 'var(--gray-600)',
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    {t(application.company)}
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
                    {t(`${application.status}Status`).toUpperCase()}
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
                    💰 {t('salary')}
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
                    📅 {t('date')}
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

// Jobs Section Component
function JobsSection({ allJobs, userApplications, onJobClick, onApplyToJob }) {
  const { t } = useTranslation();
  const appliedJobTitles = userApplications.map(app => app.jobTitle);
  const availableJobs = allJobs.filter(job => !appliedJobTitles.includes(job.title));
  
  return (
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
          background: 'var(--accent-gradient)',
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
          color: '#ff6b35',
          margin: 0,
          fontFamily: 'var(--font-heading)',
          textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
        }}>
          {t('availableJobs')}
        </h3>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '1.5rem'
      }}>
        {availableJobs.map((job, index) => {
          const isApplied = appliedJobTitles.includes(job.title);
          
          return (
            <div 
              key={index} 
              className="animate-slide-up" 
              style={{
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(15px)',
                border: `2px solid ${job.match >= 80 ? 'rgba(16, 185, 129, 0.3)' : job.match >= 60 ? 'rgba(245, 158, 11, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
                borderRadius: 'var(--radius-xl)',
                padding: '1.75rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                boxShadow: 'var(--shadow-md)',
                animationDelay: `${index * 0.1}s`,
                cursor: 'pointer'
              }}
              onClick={() => onJobClick(job)}
            >
              
              {/* Floating Match Badge */}
              <div style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                width: '50px',
                height: '50px',
                background: job.match >= 80 ? 'radial-gradient(circle, #10b981, #059669)' : 
                           job.match >= 60 ? 'radial-gradient(circle, #f59e0b, #d97706)' : 
                           'radial-gradient(circle, #ef4444, #dc2626)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: '800',
                color: 'white',
                boxShadow: 'var(--shadow-lg)',
                border: '2px solid rgba(255, 255, 255, 0.9)',
                zIndex: 10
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
                  {t(job.title)}
                </h4>
                <p style={{
                  margin: 0,
                  color: 'var(--gray-600)',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  {t(job.company)}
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
                    💰 {t('salary')}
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
                    📍 {t('location')}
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
                    {t(skill)}
                  </span>
                ))}
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem'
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
                  {t('deadline')}: {job.deadline}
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
                  {job.type === 'INTERNSHIP' ? t('internship') : job.type === 'FULL TIME' ? t('fullTime') : job.type}
                </span>
              </div>

              <button
                className={isApplied ? "btn btn-success" : "btn btn-primary"}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  fontSize: '0.875rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  borderRadius: 'var(--radius-lg)',
                  border: 'none',
                  cursor: isApplied ? 'default' : 'pointer',
                  opacity: isApplied ? 0.7 : 1
                }}
                disabled={isApplied}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!isApplied) {
                    onApplyToJob(job);
                  }
                }}
              >
                {isApplied ? '✅ Applied' : `📝 ${t('applyNow')}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Applications Section Component
function ApplicationsSection({ applications }) {
  const { t } = useTranslation();
  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return '#10b981';
      case 'scheduled': return '#3b82f6';
      case 'pending': return '#f59e0b';
      case 'rejected': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusGradient = (status) => {
    switch (status) {
      case 'accepted': return 'var(--success-gradient)';
      case 'scheduled': return 'var(--primary-gradient)';
      case 'pending': return 'var(--warning-gradient)';
      case 'rejected': return 'var(--danger-gradient)';
      default: return 'var(--gray-gradient)';
    }
  };

  return (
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
        background: 'var(--warning-gradient)'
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
          background: 'var(--warning-gradient)',
          borderRadius: 'var(--radius-xl)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.75rem',
          boxShadow: 'var(--shadow-lg)'
        }}>
          📝
        </div>
        <h3 style={{
          fontSize: '1.75rem',
          fontWeight: '800',
          color: '#ff6b35',
          margin: 0,
          fontFamily: 'var(--font-heading)',
          textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
        }}>
          {t('myApplications')}
        </h3>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: '1.5rem'
      }}>
        {applications.map((application, index) => (
          <div key={index} className="animate-slide-up" style={{
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(15px)',
            border: `2px solid ${getStatusColor(application.status)}30`,
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            position: 'relative',
            overflow: 'hidden',
            transition: 'all 0.3s ease',
            boxShadow: 'var(--shadow-md)',
            animationDelay: `${index * 0.1}s`
          }}>
            
            {/* Gradient Accent */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: getStatusGradient(application.status)
            }} />
            
            {/* Floating Status Badge */}
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              width: '60px',
              height: '60px',
              background: `radial-gradient(circle, ${getStatusColor(application.status)}, ${getStatusColor(application.status)}dd)`,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.65rem',
              fontWeight: '800',
              color: 'white',
              boxShadow: 'var(--shadow-lg)',
              border: '2px solid rgba(255, 255, 255, 0.9)',
              zIndex: 10
            }}>
              {application.status.toUpperCase()}
            </div>
            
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
                  {application.salary}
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
                  📅 Interview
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
                <span>📊</span>
                {t('status')}: {application.status}
              </div>
              <button
                style={{
                  padding: '0.5rem 1rem',
                  background: getStatusGradient(application.status),
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  cursor: 'pointer'
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Profile Section Component
function ProfileSection() {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [profileData, setProfileData] = useState({
    // Basic Info
    name: '',
    email: '',
    mentorName: '',
    collegeId: '',
    year: '',
    department: '',
    
    // Department Specific (AI/ML, CSE, ECE)
    linkedinLink: '',
    githubLink: '',
    hackerrankLink: '',
    hackerrankAchievements: '',
    leetcodeLink: '',
    leetcodeAchievements: '',
    internships: '',
    projects: '',
    openSourceContributions: '',
    certifications: '',
    research: '',
    publications: '',
    bookChapters: '',
    hackathonWins: '',
    capstoneProject: '',
    keyAchievements: '',
    
    // BioTech Specific
    researchBioTech: '',
    conferences: '',
    competitionsWon: '',
    publishedResearch: '',
    internshipBioTech: '',
    
    // Skills
    skills: [],
    
    // Additional Info
    phone: '',
    location: '',
    bio: '',
    experience: ''
  });

  const [isEditing, setIsEditing] = useState(false);

  // Load profile data from localStorage and user metadata
  useEffect(() => {
    if (user?.user_metadata) {
      // Load basic info from user metadata
      const basicData = {
        name: user.user_metadata.name || '',
        email: user.email || '',
        mentorName: user.user_metadata.mentor_name || '',
        collegeId: user.user_metadata.college_id || '',
        year: user.user_metadata.year || '',
        department: user.user_metadata.department || ''
      };

      // Load detailed profile from localStorage
      const collegeId = user.user_metadata.college_id;
      if (collegeId) {
        const savedProfile = localStorage.getItem(`student_profile_${collegeId}`);
        if (savedProfile) {
          try {
            const parsedProfile = JSON.parse(savedProfile);
            setProfileData(prev => ({ ...prev, ...basicData, ...parsedProfile }));
          } catch (error) {
            console.error('Error parsing saved profile:', error);
            setProfileData(prev => ({ ...prev, ...basicData }));
          }
        } else {
          setProfileData(prev => ({ ...prev, ...basicData }));
        }
      } else {
        setProfileData(prev => ({ ...prev, ...basicData }));
      }
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Save to localStorage
    if (profileData.collegeId) {
      localStorage.setItem(`student_profile_${profileData.collegeId}`, JSON.stringify(profileData));
    }
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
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
            👤
          </div>
          <h3 style={{
            fontSize: '1.75rem',
            fontWeight: '800',
            color: '#ff6b35',
            margin: 0,
            fontFamily: 'var(--font-heading)',
          textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
        }}>
          {t('editProfile')}
        </h3>
      </div>
      <button
          onClick={() => setIsEditing(!isEditing)}
          className={isEditing ? "btn btn-success" : "btn btn-primary"}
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
          {isEditing ? `💾 ${t('save')}` : `✏️ ${t('edit')}`}
        </button>
      </div>

      {/* Basic Information Section */}
      <div style={{ marginBottom: '2rem' }}>
        <h4 style={{
          fontSize: '1.25rem',
          fontWeight: '700',
          color: 'var(--gray-800)',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span>👤</span> {t('basicInformation')}
        </h4>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem'
            }}>
              {t('fullName')}
            </label>
            <input
              type="text"
              value={profileData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              disabled={!isEditing}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(226, 232, 240, 0.5)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem'
            }}>
              {t('email')}
            </label>
            <input
              type="email"
              value={profileData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              disabled={!isEditing}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(226, 232, 240, 0.5)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem'
            }}>
              {t('collegeId')}
            </label>
            <input
              type="text"
              value={profileData.collegeId}
              onChange={(e) => handleInputChange('collegeId', e.target.value)}
              disabled={!isEditing}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(226, 232, 240, 0.5)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem'
            }}>
              {t('academicYear')}
            </label>
            <input
              type="text"
              value={profileData.year}
              onChange={(e) => handleInputChange('year', e.target.value)}
              disabled={!isEditing}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(226, 232, 240, 0.5)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem'
            }}>
              {t('department')}
            </label>
            <input
              type="text"
              value={profileData.department}
              onChange={(e) => handleInputChange('department', e.target.value)}
              disabled={!isEditing}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(226, 232, 240, 0.5)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem'
            }}>
              {t('mentorName')}
            </label>
            <input
              type="text"
              value={profileData.mentorName}
              onChange={(e) => handleInputChange('mentorName', e.target.value)}
              disabled={!isEditing}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(226, 232, 240, 0.5)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease'
              }}
            />
          </div>
        </div>
      </div>

      {/* Skills Section */}
      {profileData.skills && profileData.skills.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--gray-800)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>🛠️</span> Skills
          </h4>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}>
            {profileData.skills.map((skill, index) => (
              <span
                key={index}
                style={{
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  color: 'white',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}
              >
                <span>{typeof skill === 'object' ? skill.skill : skill}</span>
                {typeof skill === 'object' && skill.experience && (
                  <span style={{ fontSize: '0.75rem', opacity: 0.9 }}>
                    {skill.experience}
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Professional Links Section */}
      {(profileData.linkedinLink || profileData.githubLink || profileData.hackerrankLink || profileData.leetcodeLink) && (
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--gray-800)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>🔗</span> Professional Links
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {profileData.linkedinLink && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  LinkedIn
                </label>
                <input
                  type="url"
                  value={profileData.linkedinLink}
                  onChange={(e) => handleInputChange('linkedinLink', e.target.value)}
                  disabled={!isEditing}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                    color: 'var(--gray-900)',
                    transition: 'all 0.2s ease'
                  }}
                />
              </div>
            )}

            {profileData.githubLink && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  GitHub
                </label>
                <input
                  type="url"
                  value={profileData.githubLink}
                  onChange={(e) => handleInputChange('githubLink', e.target.value)}
                  disabled={!isEditing}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                    color: 'var(--gray-900)',
                    transition: 'all 0.2s ease'
                  }}
                />
              </div>
            )}

            {profileData.hackerrankLink && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  HackerRank
                </label>
                <input
                  type="url"
                  value={profileData.hackerrankLink}
                  onChange={(e) => handleInputChange('hackerrankLink', e.target.value)}
                  disabled={!isEditing}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                    color: 'var(--gray-900)',
                    transition: 'all 0.2s ease'
                  }}
                />
              </div>
            )}

            {profileData.leetcodeLink && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  LeetCode
                </label>
                <input
                  type="url"
                  value={profileData.leetcodeLink}
                  onChange={(e) => handleInputChange('leetcodeLink', e.target.value)}
                  disabled={!isEditing}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                    color: 'var(--gray-900)',
                    transition: 'all 0.2s ease'
                  }}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Projects and Experience Section */}
      {(profileData.projects || profileData.internships || profileData.certifications) && (
        <div style={{ marginBottom: '2rem' }}>
          <h4 style={{
            fontSize: '1.25rem',
            fontWeight: '700',
            color: 'var(--gray-800)',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>💼</span> Projects & Experience
          </h4>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {profileData.projects && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  Projects
                </label>
                <textarea
                  value={profileData.projects}
                  onChange={(e) => handleInputChange('projects', e.target.value)}
                  disabled={!isEditing}
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                    color: 'var(--gray-900)',
                    transition: 'all 0.2s ease',
                    resize: 'vertical'
                  }}
                />
              </div>
            )}

            {profileData.internships && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  Internships
                </label>
                <textarea
                  value={profileData.internships}
                  onChange={(e) => handleInputChange('internships', e.target.value)}
                  disabled={!isEditing}
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                    color: 'var(--gray-900)',
                    transition: 'all 0.2s ease',
                    resize: 'vertical'
                  }}
                />
              </div>
            )}

            {profileData.certifications && (
              <div>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  Certifications
                </label>
                <textarea
                  value={profileData.certifications}
                  onChange={(e) => handleInputChange('certifications', e.target.value)}
                  disabled={!isEditing}
                  rows={4}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '2px solid rgba(226, 232, 240, 0.5)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: '1rem',
                    background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
                    color: 'var(--gray-900)',
                    transition: 'all 0.2s ease',
                    resize: 'vertical'
                  }}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bio Section */}
      <div style={{ marginTop: '1.5rem' }}>
        <label style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: '600',
          color: 'var(--gray-700)',
          marginBottom: '0.5rem'
        }}>
          {t('bio')}
        </label>
        <textarea
          value={profileData.bio}
          onChange={(e) => handleInputChange('bio', e.target.value)}
          disabled={!isEditing}
          rows={4}
          style={{
            width: '100%',
            padding: '0.75rem',
            border: '2px solid rgba(226, 232, 240, 0.5)',
            borderRadius: 'var(--radius-lg)',
            fontSize: '1rem',
            background: isEditing ? 'rgba(255, 255, 255, 0.9)' : 'rgba(248, 250, 252, 0.8)',
            color: 'var(--gray-900)',
            transition: 'all 0.2s ease',
            resize: 'vertical'
          }}
        />
      </div>

      {isEditing && (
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
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderRadius: 'var(--radius-full)'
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
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderRadius: 'var(--radius-full)'
            }}
          >
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}

// Chatbot Section Component
function ChatbotSection({ userApplications }) {
  const [chatMessages, setChatMessages] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [trainingType, setTrainingType] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);

  const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
  const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

  const skills = [
    'React', 'JavaScript', 'Node.js', 'Python', 'Java', 'C++', 'SQL', 
    'Machine Learning', 'Data Structures', 'Algorithms', 'System Design',
    'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL'
  ];

  const sendToGemini = async (prompt) => {
    if (!GEMINI_API_KEY) {
      return 'Error: Gemini API key not found. Please check your .env file and ensure REACT_APP_GEMINI_API_KEY is set.';
    }

    try {
      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed with status: ${response.status}`);
      }

      const data = await response.json();
      
      if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
        throw new Error('Invalid response format from Gemini API');
      }
      
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      return `Sorry, I encountered an error: ${error.message}. Please check your API key and try again.`;
    }
  };

  const addMessage = (text, isUser = false) => {
    setChatMessages(prev => [...prev, { text, isUser, timestamp: new Date() }]);
  };

  const handleTrainingTypeSelect = (type) => {
    setTrainingType(type);
    if (type === 'general') {
      addMessage('Great! Which skill would you like to train for?', false);
    } else if (type === 'interview') {
      const scheduledInterviews = userApplications.filter(app => app.status === 'scheduled');
      if (scheduledInterviews.length === 0) {
        addMessage('You don\'t have any scheduled interviews. Please schedule an interview first to use this training mode.', false);
        return;
      }
      addMessage('Here are your scheduled interviews. Which one would you like to train for?', false);
    }
  };

  const handleSkillSelect = async (skill) => {
    setSelectedSkill(skill);
    addMessage(`Perfect! I'll prepare ${skill} questions for you. Let me generate some medium and hard level questions...`, false);
    
    setIsLoading(true);
    const prompt = `Generate 10 coding and technical questions for ${skill} at medium and hard difficulty levels. 
    Format each question as: "Question X: [question text]" followed by a new line.
    Make sure to include a mix of coding problems, conceptual questions, and practical scenarios.`;
    
    const questions = await sendToGemini(prompt);
    setIsLoading(false);
    
    addMessage(questions, false);
    addMessage('Please answer each question. Type your answer and press Enter to submit.', false);
  };

  const handleInterviewSelect = async (interview) => {
    setSelectedInterview(interview);
    addMessage(`Great! I'll prepare interview questions for ${interview.jobTitle} at ${interview.company}. Let me analyze the job requirements...`, false);
    
    setIsLoading(true);
    const prompt = `Based on the job title "${interview.jobTitle}" at "${interview.company}", 
    generate 10 comprehensive interview questions that would be asked for this position.
    Include technical questions, behavioral questions, and scenario-based questions.
    Format each question as: "Question X: [question text]" followed by a new line.`;
    
    const questions = await sendToGemini(prompt);
    setIsLoading(false);
    
    addMessage(questions, false);
    addMessage('Please answer each question. Type your answer and press Enter to submit.', false);
  };

  const handleAnswerSubmit = async (answer) => {
    const newAnswers = [...userAnswers, answer];
    setUserAnswers(newAnswers);
    
    addMessage(`Answer ${newAnswers.length}: ${answer}`, true);
    
    if (newAnswers.length >= 10) {
      addMessage('Excellent! I\'ve received all your answers. Let me analyze them and provide personalized feedback...', false);
      await generateReview(newAnswers);
    } else {
      addMessage(`Question ${newAnswers.length + 1}: Please continue with your next answer.`, false);
    }
  };

  const generateReview = async (answers) => {
    setIsLoading(true);
    
    const prompt = `Please provide a comprehensive review of these ${trainingType === 'general' ? selectedSkill : 'interview'} answers:
    
    ${answers.map((answer, index) => `Answer ${index + 1}: ${answer}`).join('\n\n')}
    
    For each answer, provide:
    1. What was good about the answer
    2. Areas for improvement
    3. Specific suggestions
    
    Then provide overall improvement suggestions and a final assessment.`;
    
    const review = await sendToGemini(prompt);
    setIsLoading(false);
    
    setResults(review);
    setShowResults(true);
    addMessage(review, false);
  };

  const resetChatbot = () => {
    setChatMessages([]);
    setCurrentQuestion(0);
    setTrainingType(null);
    setSelectedSkill(null);
    setSelectedInterview(null);
    setUserAnswers([]);
    setShowResults(false);
    setResults(null);
  };

  return (
    <div className="card animate-fade-in" style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(20px)',
      border: '2px solid rgba(226, 232, 240, 0.3)',
      padding: '2rem',
      borderRadius: 'var(--radius-2xl)',
      boxShadow: 'var(--shadow-xl)',
      position: 'relative',
      overflow: 'hidden',
      height: '80vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: 'var(--secondary-gradient)'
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
            background: 'var(--secondary-gradient)',
            borderRadius: 'var(--radius-xl)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            boxShadow: 'var(--shadow-lg)'
          }}>
            🤖
          </div>
          <h3 style={{
            fontSize: '1.75rem',
            fontWeight: '800',
            color: '#ff6b35',
            margin: 0,
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
          }}>
            AI Training Assistant
          </h3>
        </div>
        <button
          onClick={resetChatbot}
          className="btn btn-secondary"
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '0.875rem',
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            borderRadius: 'var(--radius-full)'
          }}
        >
          🔄 Reset
        </button>
      </div>

      {/* Chat Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        marginBottom: '1rem',
        padding: '1rem',
        background: 'rgba(248, 250, 252, 0.5)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid rgba(226, 232, 240, 0.3)'
      }}>
        {chatMessages.length === 0 && (
          <div style={{
            textAlign: 'center',
            color: 'var(--gray-600)',
            fontSize: '1rem',
            marginTop: '2rem'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🤖</div>
            <p>Hi! I'm your AI Training Assistant. What would you like to train for?</p>
          </div>
        )}
        
        {chatMessages.map((message, index) => (
          <div key={index} style={{
            marginBottom: '1rem',
            display: 'flex',
            justifyContent: message.isUser ? 'flex-end' : 'flex-start'
          }}>
            <div style={{
              maxWidth: '80%',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-lg)',
              background: message.isUser ? 'var(--primary-gradient)' : 'rgba(255, 255, 255, 0.9)',
              color: message.isUser ? 'white' : 'var(--gray-900)',
              boxShadow: 'var(--shadow-md)',
              whiteSpace: 'pre-wrap'
            }}>
              {message.text}
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div style={{
            display: 'flex',
            justifyContent: 'flex-start',
            marginBottom: '1rem'
          }}>
            <div style={{
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-lg)',
              background: 'rgba(255, 255, 255, 0.9)',
              color: 'var(--gray-900)',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <div style={{
                width: '20px',
                height: '20px',
                border: '2px solid var(--primary-600)',
                borderTop: '2px solid transparent',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }} />
              Progress...
            </div>
          </div>
        )}
      </div>

      {/* Training Type Selection */}
      {!trainingType && (
        <div style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '1rem'
        }}>
          <button
            onClick={() => handleTrainingTypeSelect('general')}
            className="btn btn-primary"
            style={{
              flex: 1,
              padding: '1rem',
              fontSize: '1rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            🎯 General Skill Training
          </button>
          <button
            onClick={() => handleTrainingTypeSelect('interview')}
            className="btn btn-warning"
            style={{
              flex: 1,
              padding: '1rem',
              fontSize: '1rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            🎤 Interview Preparation
          </button>
        </div>
      )}

      {/* Skill Selection */}
      {trainingType === 'general' && !selectedSkill && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
          gap: '0.5rem',
          marginBottom: '1rem',
          maxHeight: '200px',
          overflowY: 'auto'
        }}>
          {skills.map((skill) => (
            <button
              key={skill}
              onClick={() => handleSkillSelect(skill)}
              className="btn btn-secondary"
              style={{
                padding: '0.75rem',
                fontSize: '0.875rem',
                fontWeight: '600',
                borderRadius: 'var(--radius-lg)',
                border: '2px solid rgba(226, 232, 240, 0.5)'
              }}
            >
              {skill}
            </button>
          ))}
        </div>
      )}

      {/* Interview Selection */}
      {trainingType === 'interview' && !selectedInterview && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          marginBottom: '1rem',
          maxHeight: '200px',
          overflowY: 'auto'
        }}>
          {userApplications
            .filter(app => app.status === 'scheduled')
            .map((interview, index) => (
              <button
                key={index}
                onClick={() => handleInterviewSelect(interview)}
                className="btn btn-secondary"
                style={{
                  padding: '1rem',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  borderRadius: 'var(--radius-lg)',
                  border: '2px solid rgba(226, 232, 240, 0.5)',
                  textAlign: 'left'
                }}
              >
                <div style={{ fontWeight: '700' }}>{interview.jobTitle}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>{interview.company}</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Interview: {interview.interviewDate}</div>
              </button>
            ))}
        </div>
      )}

      {/* Answer Input */}
      {(selectedSkill || selectedInterview) && userAnswers.length < 10 && (
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          marginBottom: '1rem'
        }}>
          <input
            type="text"
            placeholder={`Send ${userAnswers.length + 1}/10`}
            style={{
              flex: 1,
              padding: '0.75rem',
              border: '2px solid rgba(226, 232, 240, 0.5)',
              borderRadius: 'var(--radius-lg)',
              fontSize: '1rem',
              background: 'rgba(255, 255, 255, 0.9)',
              color: 'var(--gray-900)'
            }}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                handleAnswerSubmit(e.target.value.trim());
                e.target.value = '';
              }
            }}
          />
          <button
            onClick={(e) => {
              const input = e.target.previousElementSibling;
              if (input.value.trim()) {
                handleAnswerSubmit(input.value.trim());
                input.value = '';
              }
            }}
            className="btn btn-primary"
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              borderRadius: 'var(--radius-lg)'
            }}
          >
            Send
          </button>
        </div>
      )}

      {/* Progress Bar */}
      {userAnswers.length > 0 && userAnswers.length < 10 && (
        <div style={{
          marginBottom: '1rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '0.5rem',
            fontSize: '0.875rem',
            fontWeight: '600',
            color: 'var(--gray-700)'
          }}>
            <span>Progress</span>
            <span>{userAnswers.length}/10</span>
          </div>
          <div style={{
            width: '100%',
            height: '8px',
            background: 'rgba(226, 232, 240, 0.5)',
            borderRadius: 'var(--radius-full)',
            overflow: 'hidden'
          }}>
            <div style={{
              width: `${(userAnswers.length / 10) * 100}%`,
              height: '100%',
              background: 'var(--primary-gradient)',
              transition: 'width 0.3s ease'
            }} />
          </div>
        </div>
      )}
    </div>
  );
}



// Default export for the main StudentDashboard component
export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [showSettings, setShowSettings] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  // Authentication check
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // Check if user has completed profile setup
    const collegeId = user.user_metadata?.college_id;
    if (collegeId) {
      const savedProfile = localStorage.getItem(`student_profile_${collegeId}`);
      if (!savedProfile) {
        // Redirect to profile setup if not completed
        navigate('/student/profile');
        return;
      }
    }
  }, [user, navigate]);
  
  const [userApplications, setUserApplications] = useState([
    { jobTitle: 'Frontend Developer', company: 'TechCorp', status: 'scheduled', salary: '₹25,000/month', interviewDate: '2025-10-20' },
    { jobTitle: 'Full Stack Developer', company: 'StartupXYZ', status: 'accepted', salary: '₹8-12 LPA', interviewDate: '2025-10-18' },
    { jobTitle: 'React Developer', company: 'WebTech', status: 'pending', salary: '₹6-10 LPA', interviewDate: null },
    { jobTitle: 'JavaScript Developer', company: 'CodeCorp', status: 'rejected', salary: '₹5-8 LPA', interviewDate: null },
    { jobTitle: 'UI Developer', company: 'DesignStudio', status: 'accepted', salary: '₹7-9 LPA', interviewDate: '2025-10-25' }
  ]);

  const handleApplyToJob = (job) => {
    // Add to applications
    const newApplication = {
      jobTitle: job.title,
      company: job.company,
      status: 'pending',
      salary: job.salary,
      interviewDate: null
    };
    
    setUserApplications(prev => [...prev, newApplication]);
    
    // Show confetti
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
    
    // Close job details if open
    setSelectedJob(null);
  };

  const allMockJobs = [
    { 
      title: 'Frontend Developer Intern', 
      company: 'TechCorp', 
      salary: '₹25,000/month', 
      location: 'Bangalore', 
      skills: ['React', 'JavaScript', 'HTML', 'CSS'], 
      deadline: '2025-10-15', 
      type: 'Internship', 
      match: 80,
      jobDescription: 'We are looking for a passionate Frontend Developer Intern to join our team. You will work on building responsive web applications using React and modern JavaScript frameworks. This is a great opportunity to gain hands-on experience in a fast-paced startup environment.',
      workMode: 'Hybrid',
      duration: '3 Months',
      cgpaRequired: '7.0',
      priorExperience: 'No Experience Required',
      department: 'CSE',
      year: '3rd Year',
      additionalRequirements: 'Strong problem-solving skills, good communication, and willingness to learn new technologies. We provide mentorship and career guidance.',
      postedDate: '2025-09-05'
    },
    { 
      title: 'Full Stack Developer', 
      company: 'StartupXYZ', 
      salary: '₹8-12 LPA', 
      location: 'Mumbai', 
      skills: ['Node.js', 'React', 'MongoDB', 'Express'], 
      deadline: '2025-10-20', 
      type: 'Full Time', 
      match: 85,
      jobDescription: 'Join our dynamic team as a Full Stack Developer. You will be responsible for developing and maintaining web applications from frontend to backend. Work with cutting-edge technologies and contribute to innovative projects.',
      workMode: 'Remote',
      duration: 'Permanent',
      cgpaRequired: '7.5',
      priorExperience: '1 Internship',
      department: 'CSE',
      year: '4th Year',
      additionalRequirements: 'Experience with cloud platforms (AWS/Azure), knowledge of DevOps practices, and strong analytical skills.',
      postedDate: '2025-09-08'
    },
    { 
      title: 'Data Science Intern', 
      company: 'DataTech', 
      salary: '₹30,000/month', 
      location: 'Remote', 
      skills: ['Python', 'SQL', 'Machine Learning', 'Pandas'], 
      deadline: '2025-10-25', 
      type: 'Internship', 
      match: 60,
      jobDescription: 'Exciting opportunity for Data Science enthusiasts! Work on real-world data analysis projects, build machine learning models, and contribute to data-driven decision making. Perfect for students passionate about AI/ML.',
      workMode: 'Remote',
      duration: '6 Months',
      cgpaRequired: '8.0',
      priorExperience: 'No Experience Required',
      department: 'AI/ML',
      year: '3rd Year',
      additionalRequirements: 'Basic understanding of statistics, familiarity with Jupyter notebooks, and interest in data visualization.',
      postedDate: '2025-09-12'
    },
    { 
      title: 'React Developer', 
      company: 'WebTech', 
      salary: '₹6-10 LPA', 
      location: 'Chennai', 
      skills: ['React', 'Redux', 'TypeScript', 'Jest'], 
      deadline: '2025-10-30', 
      type: 'Full Time', 
      match: 75,
      jobDescription: 'We are seeking a skilled React Developer to join our frontend team. You will be responsible for building user interfaces and ensuring optimal user experience across different devices and browsers.',
      workMode: 'On-site',
      duration: 'Permanent',
      cgpaRequired: '7.0',
      priorExperience: '1 Internship',
      department: 'CSE',
      year: '4th Year',
      additionalRequirements: 'Experience with state management libraries, knowledge of testing frameworks, and understanding of responsive design principles.',
      postedDate: '2025-09-15'
    },
    { 
      title: 'Mobile Developer', 
      company: 'AppCorp', 
      salary: '₹7-11 LPA', 
      location: 'Delhi', 
      skills: ['React Native', 'JavaScript', 'MongoDB', 'Express'], 
      deadline: '2025-11-01', 
      type: 'Full Time', 
      match: 70,
      jobDescription: 'Join our mobile development team to create innovative mobile applications. You will work with React Native to build cross-platform mobile apps and contribute to the full development lifecycle.',
      workMode: 'Hybrid',
      duration: 'Permanent',
      cgpaRequired: '6.5',
      priorExperience: 'No Experience Required',
      department: 'CSE',
      year: '3rd Year',
      additionalRequirements: 'Understanding of mobile app development lifecycle, knowledge of app store guidelines, and experience with version control systems.',
      postedDate: '2025-09-18'
    }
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
              <img 
                src="/image.png" 
                alt="Career Yatra Logo" 
                style={{
                  width: '60px',
                  height: '60px',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-md)'
                }}
              />
              <h1 style={{
                margin: 0,
                fontSize: '1.75rem',
                fontWeight: '800',
                color: 'var(--gray-900)',
                fontFamily: 'var(--font-heading)'
              }}>
                Career Yatra
              </h1>
            </div>
            
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                onClick={() => setShowSettings(!showSettings)}
                style={{
                  width: '44px',
                  height: '44px',
                  background: 'var(--primary-gradient)',
                  border: 'none',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                  boxShadow: 'var(--shadow-md)',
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
          position: 'absolute',
          top: '80px',
          right: '20px',
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(226, 232, 240, 0.2)',
          borderRadius: 'var(--radius-xl)',
          padding: '1rem',
          boxShadow: 'var(--shadow-xl)',
          zIndex: 200,
          animation: 'fadeIn 0.2s ease-out'
        }}>
          <button 
            className="btn btn-danger" 
            style={{ width: '100%' }}
            onClick={() => {
              // Clear any stored auth data
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              // Redirect to landing page
              window.location.href = '/';
            }}
          >
            🚪 {t('signOut')}
          </button>
        </div>
      )}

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
            { id: 'overview', labelKey: 'overview', icon: '📊', gradient: 'var(--primary-gradient)', color: '#3b82f6' },
            { id: 'jobs', labelKey: 'jobs', icon: '💼', gradient: 'var(--accent-gradient)', color: '#8b5cf6' },
            { id: 'applications', labelKey: 'applications', icon: '📝', gradient: 'var(--warning-gradient)', color: '#f59e0b' },
            { id: 'profile', labelKey: 'profile', icon: '👤', gradient: 'var(--success-gradient)', color: '#10b981' },
            { id: 'chatbot', labelKey: 'aiTrainer', icon: '🤖', gradient: 'var(--secondary-gradient)', color: '#ec4899' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                background: activeTab === tab.id ? 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' : 'rgba(255, 255, 255, 0.9)',
                color: activeTab === tab.id ? 'white' : tab.color,
                border: activeTab === tab.id ? 'none' : `2px solid ${tab.color}30`,
                borderRadius: 'var(--radius-xl)',
                fontSize: '0.875rem',
                fontWeight: activeTab === tab.id ? '700' : '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                position: 'relative',
                transform: activeTab === tab.id ? 'translateY(-3px) scale(1.05)' : 'translateY(0) scale(1)',
                boxShadow: activeTab === tab.id ? '0 8px 25px rgba(255, 107, 53, 0.4)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
                backdropFilter: 'blur(10px)',
                overflow: 'visible'
              }}
            >
              {/* Bubble effect for active tab */}
              {activeTab === tab.id && (
                <div style={{
                  position: 'absolute',
                  top: '-4px',
                  left: '-4px',
                  right: '-4px',
                  bottom: '-4px',
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  borderRadius: 'var(--radius-xl)',
                  zIndex: -1,
                  opacity: 0.3,
                  filter: 'blur(8px)'
                }} />
              )}
              
              <span style={{
                fontSize: '1.1rem',
                filter: activeTab === tab.id ? 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))' : 'none',
                zIndex: 1
              }}>
                {tab.icon}
              </span>
              <span style={{
                textShadow: activeTab === tab.id ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none',
                fontWeight: activeTab === tab.id ? '700' : '600',
                zIndex: 1,
                color: activeTab === tab.id ? 'white' : tab.color
              }}>
                {t(tab.labelKey)}
              </span>
            </button>
          ))}
        </div>

        {/* Main Content */}
        {activeTab === 'overview' ? (
          <OverviewSection setActiveTab={setActiveTab} userApplications={userApplications} allJobs={allMockJobs} />
        ) : activeTab === 'jobs' ? (
          <JobsSection 
            allJobs={allMockJobs} 
            userApplications={userApplications} 
            onJobClick={setSelectedJob}
            onApplyToJob={handleApplyToJob}
          />
        ) : activeTab === 'applications' ? (
          <ApplicationsSection applications={userApplications} />
        ) : activeTab === 'profile' ? (
          <ProfileSection />
        ) : activeTab === 'chatbot' ? (
          <ChatbotSection userApplications={userApplications} />
        ) : (
          <div className="card animate-fade-in" style={{ padding: '2rem', textAlign: 'center' }}>
            <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Section</h3>
            <p>Coming soon...</p>
          </div>
        )}
      </main>

      {/* Job Details Modal */}
      {selectedJob && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '2rem'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(226, 232, 240, 0.3)',
            borderRadius: 'var(--radius-2xl)',
            padding: '2rem',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '80vh',
            overflow: 'auto',
            position: 'relative',
            boxShadow: 'var(--shadow-2xl)'
          }}>
            <button
              onClick={() => setSelectedJob(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'var(--danger-gradient)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                fontSize: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ×
            </button>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'var(--primary-gradient)',
                borderRadius: 'var(--radius-xl)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                boxShadow: 'var(--shadow-lg)'
              }}>
                💼
              </div>
              <div>
                <h2 style={{
                  margin: 0,
                  fontSize: '1.5rem',
                  fontWeight: '800',
                  color: 'var(--gray-900)',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {selectedJob.title}
                </h2>
                <p style={{
                  margin: 0,
                  color: 'var(--gray-600)',
                  fontSize: '1rem',
                  fontWeight: '600'
                }}>
                  {selectedJob.company}
                </p>
              </div>
            </div>

            {/* Job Description */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: 'var(--gray-900)',
                marginBottom: '1rem'
              }}>
                Job Description
              </h3>
              <div style={{
                padding: '1.5rem',
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(226, 232, 240, 0.5)',
                lineHeight: '1.6',
                color: 'var(--gray-700)'
              }}>
                {selectedJob.jobDescription}
              </div>
            </div>

            {/* Job Details Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                padding: '1rem',
                background: 'rgba(59, 130, 246, 0.1)',
                border: '2px solid rgba(59, 130, 246, 0.2)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '4px solid #3b82f6'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#3b82f6',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase'
                }}>
                  💰 Salary
                </div>
                <div style={{
                  fontSize: '1.25rem',
                  color: 'var(--gray-900)',
                  fontWeight: '700'
                }}>
                  {selectedJob.salary}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '2px solid rgba(16, 185, 129, 0.2)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '4px solid #10b981'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#10b981',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase'
                }}>
                  📍 Location
                </div>
                <div style={{
                  fontSize: '1.25rem',
                  color: 'var(--gray-900)',
                  fontWeight: '700'
                }}>
                  {selectedJob.location}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                background: 'rgba(245, 158, 11, 0.1)',
                border: '2px solid rgba(245, 158, 11, 0.2)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '4px solid #f59e0b'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#f59e0b',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase'
                }}>
                  ⏰ Deadline
                </div>
                <div style={{
                  fontSize: '1.25rem',
                  color: 'var(--gray-900)',
                  fontWeight: '700'
                }}>
                  {selectedJob.deadline}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                background: 'rgba(139, 92, 246, 0.1)',
                border: '2px solid rgba(139, 92, 246, 0.2)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '4px solid #8b5cf6'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#8b5cf6',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase'
                }}>
                  📋 Type
                </div>
                <div style={{
                  fontSize: '1.25rem',
                  color: 'var(--gray-900)',
                  fontWeight: '700'
                }}>
                  {selectedJob.type}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                background: 'rgba(236, 72, 153, 0.1)',
                border: '2px solid rgba(236, 72, 153, 0.2)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '4px solid #ec4899'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#ec4899',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase'
                }}>
                  🏢 Work Mode
                </div>
                <div style={{
                  fontSize: '1.25rem',
                  color: 'var(--gray-900)',
                  fontWeight: '700'
                }}>
                  {selectedJob.workMode}
                </div>
              </div>

              <div style={{
                padding: '1rem',
                background: 'rgba(34, 197, 94, 0.1)',
                border: '2px solid rgba(34, 197, 94, 0.2)',
                borderRadius: 'var(--radius-lg)',
                borderLeft: '4px solid #22c55e'
              }}>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#22c55e',
                  fontWeight: '700',
                  marginBottom: '0.5rem',
                  textTransform: 'uppercase'
                }}>
                  ⏱️ Duration
                </div>
                <div style={{
                  fontSize: '1.25rem',
                  color: 'var(--gray-900)',
                  fontWeight: '700'
                }}>
                  {selectedJob.duration}
                </div>
              </div>
            </div>

            {/* Requirements Section */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: 'var(--gray-900)',
                marginBottom: '1rem'
              }}>
                Requirements
              </h3>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginBottom: '1rem'
              }}>
                <div style={{
                  padding: '1rem',
                  background: 'rgba(99, 102, 241, 0.1)',
                  border: '2px solid rgba(99, 102, 241, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #6366f1'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#6366f1',
                    fontWeight: '700',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase'
                  }}>
                    📊 CGPA Required
                  </div>
                  <div style={{
                    fontSize: '1.25rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700'
                  }}>
                    {selectedJob.cgpaRequired}
                  </div>
                </div>

                <div style={{
                  padding: '1rem',
                  background: 'rgba(168, 85, 247, 0.1)',
                  border: '2px solid rgba(168, 85, 247, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #a855f7'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#a855f7',
                    fontWeight: '700',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase'
                  }}>
                    💼 Experience
                  </div>
                  <div style={{
                    fontSize: '1.25rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700'
                  }}>
                    {selectedJob.priorExperience}
                  </div>
                </div>

                <div style={{
                  padding: '1rem',
                  background: 'rgba(14, 165, 233, 0.1)',
                  border: '2px solid rgba(14, 165, 233, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #0ea5e9'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#0ea5e9',
                    fontWeight: '700',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase'
                  }}>
                    🎓 Department
                  </div>
                  <div style={{
                    fontSize: '1.25rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700'
                  }}>
                    {selectedJob.department}
                  </div>
                </div>

                <div style={{
                  padding: '1rem',
                  background: 'rgba(251, 146, 60, 0.1)',
                  border: '2px solid rgba(251, 146, 60, 0.2)',
                  borderRadius: 'var(--radius-lg)',
                  borderLeft: '4px solid #fb923c'
                }}>
                  <div style={{
                    fontSize: '0.75rem',
                    color: '#fb923c',
                    fontWeight: '700',
                    marginBottom: '0.5rem',
                    textTransform: 'uppercase'
                  }}>
                    📅 Academic Year
                  </div>
                  <div style={{
                    fontSize: '1.25rem',
                    color: 'var(--gray-900)',
                    fontWeight: '700'
                  }}>
                    {selectedJob.year}
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Requirements */}
            {selectedJob.additionalRequirements && (
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: 'var(--gray-900)',
                  marginBottom: '1rem'
                }}>
                  Additional Requirements
                </h3>
                <div style={{
                  padding: '1.5rem',
                  background: 'rgba(248, 250, 252, 0.8)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(226, 232, 240, 0.5)',
                  lineHeight: '1.6',
                  color: 'var(--gray-700)'
                }}>
                  {selectedJob.additionalRequirements}
                </div>
              </div>
            )}

            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: 'var(--gray-900)',
                marginBottom: '1rem'
              }}>
                Required Skills
              </h3>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}>
                {selectedJob.skills.map((skill, index) => (
                  <span key={index} style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--primary-gradient)',
                    color: 'white',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    boxShadow: 'var(--shadow-md)'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-end'
            }}>
              <button
                onClick={() => setSelectedJob(null)}
                className="btn btn-secondary"
                style={{
                  padding: '0.75rem 1.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  borderRadius: 'var(--radius-full)'
                }}
              >
                Close
              </button>
              <button
                onClick={() => handleApplyToJob(selectedJob)}
                className="btn btn-primary"
                style={{
                  padding: '0.75rem 1.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  borderRadius: 'var(--radius-full)'
                }}
              >
                📝 {t('applyNow')}
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Language Switcher - English, Hindi, Marwari */}
      <LanguageSwitcher />

      {/* Confetti Effect */}
      {showConfetti && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          pointerEvents: 'none',
          zIndex: 2000,
          overflow: 'hidden'
        }}>
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: '-20px',
                left: `${Math.random() * 100}%`,
                fontSize: `${Math.random() * 2 + 1}rem`,
                animation: `confettiFall ${Math.random() * 3 + 2}s linear forwards`,
                animationDelay: `${Math.random() * 0.5}s`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            >
              {['🎉', '🎊', '✨', '🌟', '⭐', '💫'][Math.floor(Math.random() * 6)]}
            </div>
          ))}
          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes confettiFall {
                0% {
                  transform: translateY(0) rotate(0deg);
                  opacity: 1;
                }
                100% {
                  transform: translateY(100vh) rotate(720deg);
                  opacity: 0;
                }
              }
            `
          }} />
        </div>
      )}
    </div>
  );
}