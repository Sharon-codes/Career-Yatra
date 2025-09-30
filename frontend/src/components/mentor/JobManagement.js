import React, { useState } from 'react';

function JobManagement() {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: 'Software Engineer Intern',
      company: 'TechCorp',
      type: 'internship',
      postedDate: '2025-09-10',
      deadline: '2025-10-15',
      status: 'active',
      applicants: 15,
      accepted: 3,
      rejected: 5,
      pending: 7,
      stipend: '₹25,000/month',
      jobDescription: 'Looking for talented interns to join our engineering team...',
      workMode: 'Hybrid',
      duration: '6 Months',
      cgpaRequired: '7.0',
      priorExperience: 'No',
      department: 'CSE',
      year: '3rd Year',
      additionalRequirements: 'Strong problem-solving skills'
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      type: 'full-time',
      postedDate: '2025-09-05',
      deadline: '2025-10-20',
      status: 'active',
      applicants: 5,
      accepted: 1,
      rejected: 2,
      pending: 2,
      stipend: '₹8 LPA',
      jobDescription: 'Join our dynamic team as a Full Stack Developer...',
      workMode: 'Remote',
      duration: 'Permanent',
      cgpaRequired: '7.5',
      priorExperience: 'Yes - 1 Internship',
      department: 'CSE',
      year: '4th Year',
      additionalRequirements: 'Experience with MERN stack'
    },
    {
      id: 3,
      title: 'Data Science Intern',
      company: 'DataTech',
      type: 'internship',
      postedDate: '2025-09-12',
      deadline: '2025-10-25',
      status: 'active',
      applicants: 4,
      accepted: 1,
      rejected: 1,
      pending: 2,
      stipend: '₹30,000/month',
      jobDescription: 'Exciting opportunity for Data Science enthusiasts...',
      workMode: 'Remote',
      duration: '6 Months',
      cgpaRequired: '8.0',
      priorExperience: 'No',
      department: 'AI/ML',
      year: '3rd Year',
      additionalRequirements: 'Knowledge of Python and ML libraries'
    }
  ]);

  // Generate mock applicants for each job
  const generateApplicants = (job) => {
    const allApplicants = [];
    
    // Create applicants based on the job's applicant count
    for (let i = 0; i < job.applicants; i++) {
      const studentNames = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'David Brown', 
                           'Emily Davis', 'Chris Martinez', 'Anna Garcia', 'Tom Rodriguez', 'Lisa Lee',
                           'Kevin White', 'Maria Hernandez', 'James Lopez', 'Jessica Taylor', 'Daniel Anderson'];
      
      let status;
      if (i < job.accepted) status = 'accepted';
      else if (i < job.accepted + job.rejected) status = 'rejected';
      else status = 'pending';
      
      allApplicants.push({
        id: i + 1,
        name: studentNames[i % studentNames.length] + ` ${i + 1}`,
        studentId: `CS202100${i + 1}`,
        email: `student${i + 1}@college.edu`,
        cgpa: (7.0 + Math.random() * 2.5).toFixed(1),
        skills: ['React', 'Node.js', 'Python', 'SQL'].slice(0, 2 + (i % 3)),
        appliedDate: `2025-09-${15 + (i % 15)}`,
        status: status,
        year: '3rd Year',
        department: 'CSE',
        resumeUrl: `/resumes/student${i + 1}_resume.pdf`
      });
    }
    
    return allApplicants;
  };

  const [selectedJob, setSelectedJob] = useState(null);
  const [viewMode, setViewMode] = useState(null); // 'applicants', 'stats', or 'edit'
  const [filter, setFilter] = useState('all');
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    return job.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'closed': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getJobStats = () => {
    const totalJobs = jobs.length;
    const activeJobs = jobs.filter(job => job.status === 'active').length;
    const totalApplicants = jobs.reduce((sum, job) => sum + job.applicants, 0);
    const totalAccepted = jobs.reduce((sum, job) => sum + job.accepted, 0);
    const totalRejected = jobs.reduce((sum, job) => sum + job.rejected, 0);
    const totalPending = jobs.reduce((sum, job) => sum + job.pending, 0);

    return {
      totalJobs,
      activeJobs,
      totalApplicants,
      totalAccepted,
      totalRejected,
      totalPending
    };
  };

  const stats = getJobStats();

  const handleViewApplicants = (job) => {
    setSelectedJob(job);
    setViewMode('applicants');
  };

  const handleViewStats = (job) => {
    setSelectedJob(job);
    setViewMode('stats');
  };

  const handleEditJob = (job) => {
    setSelectedJob(job);
    setViewMode('edit');
  };

  const handleDownloadResume = (applicant) => {
    // Create a mock resume download
    const link = document.createElement('a');
    link.href = applicant.resumeUrl;
    link.download = `${applicant.name}_Resume.pdf`;
    link.click();
    alert(`Downloading resume for ${applicant.name}`);
  };

  const handleSendMessage = (applicant) => {
    // Open email client with student's email
    window.location.href = `mailto:${applicant.email}?subject=Regarding Job Application&body=Dear ${applicant.name},%0D%0A%0D%0A`;
  };

  return (
    <div>
      {/* Header with Orange Theme */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        border: '2px solid rgba(255, 107, 53, 0.1)',
        padding: '1.5rem',
        borderRadius: 'var(--radius-xl)',
        boxShadow: '0 8px 25px rgba(255, 107, 53, 0.15)'
      }}>
        <div>
          <h2 style={{
            fontSize: '1.75rem',
            fontWeight: '800',
            color: '#ff6b35',
            margin: 0,
            marginBottom: '0.25rem',
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
          }}>
            Job Management
          </h2>
          <p style={{
            color: 'var(--gray-600)',
            margin: 0,
            fontSize: '0.875rem'
          }}>
            Manage your job postings and track applications
          </p>
        </div>
        <div style={{
          padding: '0.75rem 1.5rem',
          background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
          borderRadius: 'var(--radius-lg)',
          fontSize: '0.875rem',
          color: 'white',
          fontWeight: '700',
          boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)'
        }}>
          {stats.activeJobs} Active Jobs
        </div>
      </div>

      {/* Stats Grid with Orange Theme */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        {[
          { label: 'Total Jobs', value: stats.totalJobs, icon: '💼', color: '#ff6b35' },
          { label: 'Active Jobs', value: stats.activeJobs, icon: '📊', color: '#f7931e' },
          { label: 'Total Applicants', value: stats.totalApplicants, icon: '👥', color: '#10b981' },
          { label: 'Accepted', value: stats.totalAccepted, icon: '✅', color: '#8b5cf6' }
        ].map((stat, index) => (
          <div key={index} className="card" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            padding: '1.25rem',
            borderRadius: 'var(--radius-lg)',
            border: `2px solid ${stat.color}20`,
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            boxShadow: `0 4px 15px ${stat.color}15`
          }}>
            <div style={{
              width: '44px',
              height: '44px',
              background: `linear-gradient(135deg, ${stat.color}, ${stat.color}dd)`,
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.25rem',
              boxShadow: `0 4px 12px ${stat.color}30`
            }}>
              {stat.icon}
            </div>
            <div>
              <div style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                color: 'var(--gray-900)',
                lineHeight: 1,
                fontFamily: 'var(--font-heading)'
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '0.75rem',
                color: stat.color,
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

      {/* Filter Tabs with Orange Theme */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2rem',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        padding: '0.5rem',
        borderRadius: 'var(--radius-xl)',
        border: '2px solid rgba(255, 107, 53, 0.1)',
        boxShadow: '0 4px 15px rgba(255, 107, 53, 0.1)'
      }}>
        {[
          { key: 'all', label: 'All', count: jobs.length },
          { key: 'active', label: 'Active', count: jobs.filter(j => j.status === 'active').length },
          { key: 'closed', label: 'Closed', count: jobs.filter(j => j.status === 'closed').length }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            style={{
              flex: 1,
              padding: '0.75rem 1rem',
              border: 'none',
              borderRadius: 'var(--radius-lg)',
              background: filter === tab.key ? 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' : 'transparent',
              color: filter === tab.key ? 'white' : '#ff6b35',
              cursor: 'pointer',
              fontWeight: filter === tab.key ? '700' : '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
              transition: 'all 0.2s ease',
              boxShadow: filter === tab.key ? '0 4px 15px rgba(255, 107, 53, 0.3)' : 'none'
            }}
          >
            {tab.label}
            <span style={{
              background: filter === tab.key ? 'rgba(255,255,255,0.3)' : 'rgba(255, 107, 53, 0.1)',
              color: filter === tab.key ? 'white' : '#ff6b35',
              padding: '0.125rem 0.5rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: '700'
            }}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Jobs List with Orange Theme */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredJobs.map(job => (
          <div key={job.id} className="card" style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            padding: '1.5rem',
            borderRadius: 'var(--radius-xl)',
            border: '2px solid rgba(255, 107, 53, 0.1)',
            boxShadow: '0 8px 25px rgba(255, 107, 53, 0.15)',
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
              alignItems: 'flex-start',
              marginBottom: '1rem'
            }}>
              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: 'var(--gray-900)',
                  margin: 0,
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--font-heading)'
                }}>
                  {job.title}
                </h3>
                <p style={{
                  color: 'var(--gray-600)',
                  margin: 0,
                  marginBottom: '0.75rem',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  {job.company} • {job.type} • {job.stipend}
                </p>
                <div style={{
                  display: 'flex',
                  gap: '1.5rem',
                  fontSize: '0.75rem',
                  color: 'var(--gray-600)',
                  fontWeight: '600'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span>📅</span> Posted: {job.postedDate}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span>⏰</span> Deadline: {job.deadline}
                  </span>
                </div>
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                alignItems: 'flex-end'
              }}>
                <span style={{
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '0.75rem',
                  background: job.status === 'active' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
                  color: 'white',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  boxShadow: job.status === 'active' ? '0 4px 12px rgba(16, 185, 129, 0.3)' : '0 4px 12px rgba(107, 114, 128, 0.3)'
                }}>
                  {job.status}
                </span>
                <span style={{
                  fontSize: '0.875rem',
                  color: '#ff6b35',
                  fontWeight: '700',
                  background: 'rgba(255, 107, 53, 0.1)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  {job.applicants} applicants
                </span>
              </div>
            </div>

            {/* Application Stats Bar */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '0.75rem',
              marginBottom: '1rem',
              padding: '1rem',
              background: 'rgba(255, 107, 53, 0.05)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid rgba(255, 107, 53, 0.1)'
            }}>
              {[
                { label: 'Total', value: job.applicants, color: '#ff6b35' },
                { label: 'Accepted', value: job.accepted, color: '#10b981' },
                { label: 'Rejected', value: job.rejected, color: '#ef4444' },
                { label: 'Pending', value: job.pending, color: '#f59e0b' }
              ].map((stat, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <div style={{
                    fontSize: '1.5rem',
                    fontWeight: '800',
                    color: stat.color,
                    lineHeight: 1,
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--gray-600)',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    marginTop: '0.25rem'
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons with Orange Theme */}
            <div style={{
              display: 'flex',
              gap: '0.75rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255, 107, 53, 0.1)'
            }}>
              <button
                onClick={() => handleViewApplicants(job)}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '0.875rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(255, 107, 53, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.3)';
                }}
              >
                <span>📋</span> View Applicants
              </button>
              <button
                onClick={() => handleViewStats(job)}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '0.875rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(139, 92, 246, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(139, 92, 246, 0.3)';
                }}
              >
                <span>📊</span> Stats
              </button>
              <button
                onClick={() => handleEditJob(job)}
                style={{
                  flex: 1,
                  padding: '0.75rem 1rem',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  fontSize: '0.875rem',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
                onMouseOver={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
                }}
              >
                <span>✏️</span> Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Applicants Modal */}
      {selectedJob && viewMode === 'applicants' && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '2rem'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            padding: '2rem',
            borderRadius: 'var(--radius-2xl)',
            maxWidth: '900px',
            width: '100%',
            maxHeight: '85vh',
            overflow: 'auto',
            border: '2px solid rgba(255, 107, 53, 0.1)',
            boxShadow: '0 20px 60px rgba(255, 107, 53, 0.3)',
            position: 'relative'
          }}>
            <button
              onClick={() => {
                setSelectedJob(null);
                setViewMode(null);
              }}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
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
                📋
              </div>
              <div>
              <h3 style={{
                  fontSize: '1.75rem',
                  fontWeight: '800',
                  color: '#ff6b35',
                  margin: 0,
                  fontFamily: 'var(--font-heading)',
                  textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
              }}>
                {selectedJob.title} - Applicants
              </h3>
                <p style={{
                  color: 'var(--gray-600)',
                  margin: 0,
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  Total: {selectedJob.applicants} applicants
                </p>
              </div>
            </div>

            {/* Applicants List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {generateApplicants(selectedJob).map((applicant, index) => (
                <div key={index} style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  border: `2px solid ${applicant.status === 'accepted' ? 'rgba(16, 185, 129, 0.3)' : applicant.status === 'rejected' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)'
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <h5 style={{ 
                        margin: 0, 
                        fontWeight: '700', 
                        color: 'var(--gray-900)',
                        fontSize: '1rem',
                        fontFamily: 'var(--font-heading)'
                      }}>
                        {applicant.name}
                      </h5>
                      <span style={{
                        fontSize: '0.75rem',
                        color: 'var(--gray-600)',
                        background: 'rgba(255, 107, 53, 0.1)',
                        padding: '0.25rem 0.5rem',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: '600'
                      }}>
                        {applicant.studentId}
                      </span>
                    </div>
                    <p style={{ 
                      margin: 0, 
                      fontSize: '0.875rem', 
                      color: 'var(--gray-600)',
                      fontWeight: '600'
                    }}>
                      📧 {applicant.email} • 🎯 CGPA: {applicant.cgpa} • 📅 Applied: {applicant.appliedDate}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                      {applicant.skills.map((skill, idx) => (
                        <span key={idx} style={{
                          padding: '0.25rem 0.75rem',
                          background: 'rgba(255, 107, 53, 0.1)',
                          color: '#ff6b35',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginLeft: '1rem' }}>
                    <span style={{
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-lg)',
                      fontSize: '0.75rem',
                      background: applicant.status === 'accepted' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 
                                 applicant.status === 'rejected' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : 
                                 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                      color: 'white',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                    }}>
                      {applicant.status}
                    </span>
              <button
                      onClick={() => setSelectedApplicant(applicant)}
                      className="btn btn-secondary" 
                style={{
                        padding: '0.5rem 0.75rem', 
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                        color: 'white',
                        boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)'
                      }}
                    >
                      👤 Profile
                    </button>
                    <button 
                      onClick={() => handleDownloadResume(applicant)}
                      className="btn btn-secondary" 
                      style={{ 
                        padding: '0.5rem 0.75rem', 
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        color: 'white',
                        boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                      }}
                    >
                      📄 Resume
                    </button>
                    <button 
                      onClick={() => handleSendMessage(applicant)}
                      className="btn btn-secondary" 
                      style={{ 
                        padding: '0.5rem 0.75rem', 
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                        color: 'white',
                        boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
                      }}
                    >
                      📧 Email
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-end',
              marginTop: '2rem'
            }}>
              <button
                onClick={() => {
                  setSelectedJob(null);
                  setViewMode(null);
                }}
                className="btn btn-secondary"
                style={{
                  padding: '0.75rem 1.5rem',
                  fontWeight: '700'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Applicant Profile Modal */}
      {selectedApplicant && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(5px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1100,
          padding: '2rem'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            padding: '2rem',
            borderRadius: 'var(--radius-2xl)',
            maxWidth: '600px',
            width: '100%',
            maxHeight: '85vh',
            overflow: 'auto',
            border: '2px solid rgba(255, 107, 53, 0.1)',
            boxShadow: '0 20px 60px rgba(255, 107, 53, 0.3)',
            position: 'relative'
          }}>
            <button
              onClick={() => setSelectedApplicant(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: 'white',
                  border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                  cursor: 'pointer',
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
                }}
              >
                ×
              </button>

            <div style={{ marginBottom: '2rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '72px',
                  height: '72px',
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  borderRadius: 'var(--radius-xl)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2rem',
                  boxShadow: '0 8px 25px rgba(255, 107, 53, 0.3)'
                }}>
                  👤
                </div>
                <div>
                  <h3 style={{
                    fontSize: '1.75rem',
                    fontWeight: '800',
                    color: '#ff6b35',
                    margin: 0,
                    fontFamily: 'var(--font-heading)',
                    textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
                  }}>
                    {selectedApplicant.name}
                  </h3>
                  <p style={{
                    color: 'var(--gray-600)',
                    margin: 0,
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    {selectedApplicant.studentId} • {selectedApplicant.department}
                  </p>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  background: 'rgba(255, 107, 53, 0.05)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '2px solid rgba(255, 107, 53, 0.1)'
                }}>
                  <div style={{ fontSize: '0.75rem', color: '#ff6b35', fontWeight: '700', marginBottom: '0.25rem' }}>
                    📧 EMAIL
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--gray-900)', fontWeight: '600' }}>
                    {selectedApplicant.email}
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255, 107, 53, 0.05)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '2px solid rgba(255, 107, 53, 0.1)'
                }}>
                  <div style={{ fontSize: '0.75rem', color: '#ff6b35', fontWeight: '700', marginBottom: '0.25rem' }}>
                    🎯 CGPA
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--gray-900)', fontWeight: '600' }}>
                    {selectedApplicant.cgpa}
                  </div>
                </div>
                <div style={{
                  background: 'rgba(255, 107, 53, 0.05)',
                  padding: '1rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '2px solid rgba(255, 107, 53, 0.1)'
                }}>
                  <div style={{ fontSize: '0.75rem', color: '#ff6b35', fontWeight: '700', marginBottom: '0.25rem' }}>
                    📅 YEAR
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--gray-900)', fontWeight: '600' }}>
                    {selectedApplicant.year}
                  </div>
                </div>
                  </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{
                  fontSize: '1rem',
                  fontWeight: '700',
                  color: '#ff6b35',
                  marginBottom: '0.75rem'
                }}>
                  Skills
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedApplicant.skills.map((skill, idx) => (
                    <span key={idx} style={{
                      padding: '0.5rem 1rem',
                      background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                      color: 'white',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)'
                    }}>
                      {skill}
                    </span>
                  ))}
                  </div>
                </div>

              <div style={{
                display: 'flex',
                gap: '1rem',
                marginTop: '2rem'
              }}>
                <button
                  onClick={() => handleDownloadResume(selectedApplicant)}
                  className="btn btn-primary"
                  style={{
                    flex: 1,
                    padding: '0.75rem 1.5rem',
                    fontWeight: '700',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                  }}
                >
                  📄 Download Resume
                </button>
                <button
                  onClick={() => handleSendMessage(selectedApplicant)}
                  className="btn btn-primary"
                  style={{
                    flex: 1,
                    padding: '0.75rem 1.5rem',
                    fontWeight: '700',
                    background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                    boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)'
                  }}
                >
                  📧 Send Email
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stats Modal */}
      {selectedJob && viewMode === 'stats' && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(5px)',
                    display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '2rem'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            padding: '2rem',
            borderRadius: 'var(--radius-2xl)',
            maxWidth: '700px',
            width: '100%',
            border: '2px solid rgba(255, 107, 53, 0.1)',
            boxShadow: '0 20px 60px rgba(255, 107, 53, 0.3)',
            position: 'relative'
          }}>
            <button
              onClick={() => {
                setSelectedJob(null);
                setViewMode(null);
              }}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                cursor: 'pointer',
                fontSize: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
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
                📊
              </div>
                    <div>
                <h3 style={{
                  fontSize: '1.75rem',
                  fontWeight: '800',
                  color: '#ff6b35',
                  margin: 0,
                  fontFamily: 'var(--font-heading)',
                  textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
                }}>
                  Application Statistics
                </h3>
                <p style={{
                  color: 'var(--gray-600)',
                  margin: 0,
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  {selectedJob.title}
                      </p>
                    </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.5rem',
              marginBottom: '2rem'
            }}>
              {[
                { label: 'Total Applications', value: selectedJob.applicants, icon: '📝', gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' },
                { label: 'Accepted', value: selectedJob.accepted, icon: '✅', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
                { label: 'Rejected', value: selectedJob.rejected, icon: '❌', gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' },
                { label: 'Pending Review', value: selectedJob.pending, icon: '⏳', gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }
              ].map((stat, index) => (
                <div key={index} style={{
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  padding: '1.5rem',
                  borderRadius: 'var(--radius-xl)',
                  textAlign: 'center',
                  border: '2px solid rgba(255, 107, 53, 0.1)',
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    background: stat.gradient
                  }} />
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                    {stat.icon}
                  </div>
                  <div style={{ 
                    fontSize: '2.5rem', 
                    fontWeight: '800', 
                    color: 'var(--gray-900)',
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
              ))}
            </div>

            <button
              onClick={() => {
                setSelectedJob(null);
                setViewMode(null);
              }}
              className="btn btn-secondary"
              style={{
                width: '100%',
                padding: '0.75rem 1.5rem',
                fontWeight: '700'
              }}
            >
              Close
                      </button>
                    </div>
        </div>
      )}

      {/* Edit Job Modal */}
      {selectedJob && viewMode === 'edit' && (
        <EditJobModal 
          job={selectedJob} 
          onClose={() => {
            setSelectedJob(null);
            setViewMode(null);
          }}
          onSave={(updatedJob) => {
            setJobs(jobs.map(j => j.id === updatedJob.id ? updatedJob : j));
            setSelectedJob(null);
            setViewMode(null);
            alert('Job updated successfully!');
          }}
        />
      )}
    </div>
  );
}

// Edit Job Modal Component
function EditJobModal({ job, onClose, onSave }) {
  const [formData, setFormData] = useState({ ...job });

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(5px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '2rem'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.98)',
        backdropFilter: 'blur(20px)',
        padding: '2rem',
        borderRadius: 'var(--radius-2xl)',
        maxWidth: '800px',
        width: '100%',
        maxHeight: '85vh',
        overflow: 'auto',
        border: '2px solid rgba(255, 107, 53, 0.1)',
        boxShadow: '0 20px 60px rgba(255, 107, 53, 0.3)',
        position: 'relative'
      }}>
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            cursor: 'pointer',
            fontSize: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)'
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
            ✏️
          </div>
          <h3 style={{
            fontSize: '1.75rem',
            fontWeight: '800',
            color: '#ff6b35',
            margin: 0,
            fontFamily: 'var(--font-heading)',
            textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
          }}>
            Edit Job Details
          </h3>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2rem'
          }}>
            {[
              { label: 'Job Title', field: 'title', type: 'text' },
              { label: 'Company', field: 'company', type: 'text' },
              { label: 'Stipend/Salary', field: 'stipend', type: 'text' },
              { label: 'Deadline', field: 'deadline', type: 'date' },
              { label: 'CGPA Required', field: 'cgpaRequired', type: 'text' },
              { label: 'Work Mode', field: 'workMode', type: 'text' }
            ].map((field, index) => (
              <div key={index}>
                <label style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)',
                  marginBottom: '0.5rem'
                }}>
                  {field.label}
                </label>
                <input
                  type={field.type}
                  value={formData[field.field]}
                  onChange={(e) => handleChange(field.field, e.target.value)}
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
                ))}
              </div>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '600',
              color: 'var(--gray-700)',
              marginBottom: '0.5rem'
            }}>
              Job Description
            </label>
            <textarea
              value={formData.jobDescription}
              onChange={(e) => handleChange('jobDescription', e.target.value)}
              rows={6}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid rgba(255, 107, 53, 0.2)',
                borderRadius: 'var(--radius-lg)',
                fontSize: '1rem',
                background: 'rgba(255, 255, 255, 0.9)',
                color: 'var(--gray-900)',
                transition: 'all 0.2s ease',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'var(--font-primary)'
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

            <div style={{
              display: 'flex',
              gap: '1rem',
            justifyContent: 'flex-end'
            }}>
              <button
              type="button"
              onClick={onClose}
                className="btn btn-secondary"
              style={{
                padding: '0.75rem 1.5rem',
                fontWeight: '700'
              }}
              >
              Cancel
              </button>
            <button
              type="submit"
              className="btn btn-primary"
              style={{
                padding: '0.75rem 1.5rem',
                fontWeight: '700',
                background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)'
              }}
            >
              💾 Save Changes
              </button>
            </div>
        </form>
          </div>
    </div>
  );
}

export default JobManagement;