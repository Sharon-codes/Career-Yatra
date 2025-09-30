import React, { useState } from 'react';

function MyStudents() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'John Doe',
      studentId: 'CS2021001',
      email: 'john.doe@college.edu',
      year: '3rd Year',
      department: 'CSE',
      cgpa: '8.5',
      skills: ['React', 'Node.js', 'Python', 'SQL'],
      status: 'active',
      lastActive: '2025-09-15',
      applications: 5,
      accepted: 2,
      rejected: 1,
      pending: 2
    },
    {
      id: 2,
      name: 'Jane Smith',
      studentId: 'CS2021002',
      email: 'jane.smith@college.edu',
      year: '4th Year',
      department: 'CSE',
      cgpa: '9.1',
      skills: ['Python', 'Machine Learning', 'Data Science', 'TensorFlow'],
      status: 'active',
      lastActive: '2025-09-14',
      applications: 8,
      accepted: 3,
      rejected: 2,
      pending: 3
    },
    {
      id: 3,
      name: 'Mike Johnson',
      studentId: 'CS2021003',
      email: 'mike.johnson@college.edu',
      year: '3rd Year',
      department: 'CSE',
      cgpa: '7.8',
      skills: ['Java', 'Spring Boot', 'MySQL', 'AWS'],
      status: 'active',
      lastActive: '2025-09-13',
      applications: 3,
      accepted: 1,
      rejected: 1,
      pending: 1
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      studentId: 'CS2021004',
      email: 'sarah.wilson@college.edu',
      year: '4th Year',
      department: 'CSE',
      cgpa: '8.9',
      skills: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
      status: 'active',
      lastActive: '2025-09-12',
      applications: 6,
      accepted: 2,
      rejected: 2,
      pending: 2
    },
    {
      id: 5,
      name: 'David Brown',
      studentId: 'CS2021005',
      email: 'david.brown@college.edu',
      year: '2nd Year',
      department: 'CSE',
      cgpa: '8.2',
      skills: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
      status: 'active',
      lastActive: '2025-09-11',
      applications: 2,
      accepted: 0,
      rejected: 1,
      pending: 1
    }
  ]);

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(student => {
    const matchesFilter = filter === 'all' || student.status === filter;
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.department.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'inactive': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getTotalStats = () => {
    return {
      totalStudents: students.length,
      totalApplications: students.reduce((sum, student) => sum + student.applications, 0),
      totalAccepted: students.reduce((sum, student) => sum + student.accepted, 0),
      totalPending: students.reduce((sum, student) => sum + student.pending, 0)
    };
  };

  const stats = getTotalStats();

  const handleDownloadResume = (student) => {
    const link = document.createElement('a');
    link.href = `/resumes/${student.studentId}_resume.pdf`;
    link.download = `${student.name}_Resume.pdf`;
    link.click();
    alert(`Downloading resume for ${student.name}`);
  };

  const handleSendMessage = (student) => {
    window.location.href = `mailto:${student.email}?subject=Regarding Your Application&body=Dear ${student.name},%0D%0A%0D%0A`;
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
            My Students
          </h2>
          <p style={{
            color: 'var(--gray-600)',
            margin: 0,
            fontSize: '0.875rem'
          }}>
            Manage and track your students' progress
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
          {stats.totalStudents} Students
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
          { label: 'Total Students', value: stats.totalStudents, icon: '👥', color: '#ff6b35' },
          { label: 'Total Applications', value: stats.totalApplications, icon: '📝', color: '#f7931e' },
          { label: 'Accepted', value: stats.totalAccepted, icon: '✅', color: '#10b981' },
          { label: 'Pending', value: stats.totalPending, icon: '⏳', color: '#f59e0b' }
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

      {/* Search and Filter with Orange Theme */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        marginBottom: '2rem',
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(20px)',
        padding: '1rem',
        borderRadius: 'var(--radius-xl)',
        border: '2px solid rgba(255, 107, 53, 0.1)',
        boxShadow: '0 4px 15px rgba(255, 107, 53, 0.1)'
      }}>
        <div style={{ flex: 1 }}>
          <input
            type="text"
            placeholder="🔍 Search students by name, ID, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 1rem',
              border: '2px solid rgba(255, 107, 53, 0.2)',
              borderRadius: 'var(--radius-lg)',
              fontSize: '0.875rem',
              background: 'rgba(255, 255, 255, 0.9)',
              outline: 'none',
              transition: 'all 0.2s ease'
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
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[
            { key: 'all', label: 'All' },
            { key: 'active', label: 'Active' },
            { key: 'inactive', label: 'Inactive' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              style={{
                padding: '0.75rem 1.5rem',
                border: 'none',
                borderRadius: 'var(--radius-lg)',
                background: filter === tab.key ? 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' : 'transparent',
                color: filter === tab.key ? 'white' : '#ff6b35',
                cursor: 'pointer',
                fontWeight: filter === tab.key ? '700' : '600',
                fontSize: '0.875rem',
                transition: 'all 0.2s ease',
                boxShadow: filter === tab.key ? '0 4px 15px rgba(255, 107, 53, 0.3)' : 'none'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Students List with Orange Theme */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredStudents.map(student => (
          <div key={student.id} className="card" style={{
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
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '0.5rem'
                }}>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    color: 'var(--gray-900)',
                    margin: 0,
                    fontFamily: 'var(--font-heading)'
                  }}>
                    {student.name}
                  </h3>
                  <span style={{
                    fontSize: '0.75rem',
                    color: '#ff6b35',
                    background: 'rgba(255, 107, 53, 0.1)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: '700',
                    border: '1px solid rgba(255, 107, 53, 0.2)'
                  }}>
                    {student.studentId}
                  </span>
                </div>
                <p style={{
                  color: 'var(--gray-600)',
                  margin: 0,
                  marginBottom: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}>
                  {student.year} • {student.department} • CGPA: {student.cgpa}
                </p>
                <p style={{
                  color: 'var(--gray-600)',
                  margin: 0,
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span>📧</span> {student.email}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <span>📅</span> Last Active: {student.lastActive}
                  </span>
                </p>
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
                  background: student.status === 'active' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
                  color: 'white',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  boxShadow: student.status === 'active' ? '0 4px 12px rgba(16, 185, 129, 0.3)' : '0 4px 12px rgba(107, 114, 128, 0.3)'
                }}>
                  {student.status}
                </span>
                <span style={{
                  fontSize: '0.875rem',
                  color: '#ff6b35',
                  fontWeight: '700',
                  background: 'rgba(255, 107, 53, 0.1)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: 'var(--radius-full)'
                }}>
                  {student.applications} applications
                </span>
              </div>
            </div>

            {/* Skills */}
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {student.skills.map((skill, index) => (
                  <span key={index} style={{
                    padding: '0.5rem 1rem',
                    background: 'rgba(255, 107, 53, 0.1)',
                    color: '#ff6b35',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    border: '1px solid rgba(255, 107, 53, 0.2)'
                  }}>
                    {skill}
                  </span>
                ))}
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
                { label: 'Total', value: student.applications, color: '#ff6b35' },
                { label: 'Accepted', value: student.accepted, color: '#10b981' },
                { label: 'Rejected', value: student.rejected, color: '#ef4444' },
                { label: 'Pending', value: student.pending, color: '#f59e0b' }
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
                onClick={() => setSelectedStudent(student)}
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
                <span>👤</span> Profile
              </button>
              <button
                onClick={() => handleDownloadResume(student)}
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
                <span>📄</span> Resume
              </button>
              <button
                onClick={() => handleSendMessage(student)}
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
                <span>📧</span> Email
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Student Profile Modal */}
      {selectedStudent && (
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
                onClick={() => setSelectedStudent(null)}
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
                    {selectedStudent.name}
                  </h3>
                  <p style={{
                    color: 'var(--gray-600)',
                    margin: 0,
                    fontSize: '0.875rem',
                    fontWeight: '600'
                  }}>
                    {selectedStudent.studentId} • {selectedStudent.department}
                  </p>
                </div>
              </div>

              {/* Basic Information */}
              <h4 style={{
                fontSize: '1.125rem',
                fontWeight: '700',
                color: '#ff6b35',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                Basic Information
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                {[
                  { label: '📧 EMAIL', value: selectedStudent.email },
                  { label: '🎯 CGPA', value: selectedStudent.cgpa },
                  { label: '📅 YEAR', value: selectedStudent.year },
                  { label: '🏢 DEPARTMENT', value: selectedStudent.department },
                  { label: '📊 STATUS', value: selectedStudent.status.toUpperCase() },
                  { label: '🕒 LAST ACTIVE', value: selectedStudent.lastActive }
                ].map((info, index) => (
                  <div key={index} style={{
                    background: 'rgba(255, 107, 53, 0.05)',
                    padding: '1rem',
                    borderRadius: 'var(--radius-lg)',
                    border: '2px solid rgba(255, 107, 53, 0.1)'
                  }}>
                    <div style={{ 
                      fontSize: '0.75rem', 
                      color: '#ff6b35', 
                      fontWeight: '700', 
                      marginBottom: '0.25rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {info.label}
                    </div>
                    <div style={{ 
                      fontSize: '0.875rem', 
                      color: 'var(--gray-900)', 
                      fontWeight: '600' 
                    }}>
                      {info.value}
                    </div>
                </div>
                ))}
            </div>

            {/* Skills */}
              <h4 style={{
                fontSize: '1.125rem',
                fontWeight: '700',
                color: '#ff6b35',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                Skills & Expertise
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {selectedStudent.skills.map((skill, index) => (
                  <span key={index} style={{
                    padding: '0.75rem 1.25rem',
                    background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                    color: 'white',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.875rem',
                    fontWeight: '700',
                    boxShadow: '0 4px 12px rgba(255, 107, 53, 0.3)'
                  }}>
                    {skill}
                  </span>
                ))}
            </div>

            {/* Application History */}
              <h4 style={{
                fontSize: '1.125rem',
                fontWeight: '700',
                color: '#ff6b35',
                marginBottom: '1rem',
                fontFamily: 'var(--font-heading)'
              }}>
                Application Statistics
              </h4>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1.5rem',
                marginBottom: '1.5rem'
              }}>
                {[
                  { label: 'Total Applications', value: selectedStudent.applications, icon: '📝', gradient: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)' },
                  { label: 'Accepted', value: selectedStudent.accepted, icon: '✅', gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
                  { label: 'Rejected', value: selectedStudent.rejected, icon: '❌', gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' },
                  { label: 'Pending', value: selectedStudent.pending, icon: '⏳', gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }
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
            </div>

            <div style={{
              display: 'flex',
              gap: '1rem',
              marginTop: '2rem'
            }}>
              <button
                onClick={() => setSelectedStudent(null)}
                className="btn btn-secondary"
                style={{
                  flex: 1,
                  padding: '0.75rem 1.5rem',
                  fontWeight: '700'
                }}
              >
                Close
              </button>
              <button 
                onClick={() => handleDownloadResume(selectedStudent)}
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
                onClick={() => handleSendMessage(selectedStudent)}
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
      )}
    </div>
  );
}

export default MyStudents;