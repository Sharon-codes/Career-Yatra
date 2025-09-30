import React, { useState } from 'react';

function Approvals() {
  const [approvals, setApprovals] = useState([
    {
      id: 1,
      studentName: 'John Doe',
      studentId: 'CS2021001',
      requestType: 'NOC',
      requestDate: '2024-01-15',
      status: 'pending',
      description: 'Request for No Objection Certificate for summer internship at TechCorp',
      companyName: 'TechCorp',
      duration: '2 months',
      priority: 'high'
    },
    {
      id: 2,
      studentName: 'Jane Smith',
      studentId: 'CS2021002',
      requestType: 'Leave',
      requestDate: '2024-01-14',
      status: 'pending',
      description: 'Request for academic leave for personal reasons',
      companyName: null,
      duration: '1 week',
      priority: 'medium'
    },
    {
      id: 3,
      studentName: 'Mike Johnson',
      studentId: 'CS2021003',
      requestType: 'NOC',
      requestDate: '2024-01-13',
      status: 'approved',
      description: 'Request for No Objection Certificate for internship at StartupXYZ',
      companyName: 'StartupXYZ',
      duration: '3 months',
      priority: 'high'
    },
    {
      id: 4,
      studentName: 'Sarah Wilson',
      studentId: 'CS2021004',
      requestType: 'Extension',
      requestDate: '2024-01-12',
      status: 'rejected',
      description: 'Request for extension of project deadline',
      companyName: null,
      duration: '2 weeks',
      priority: 'low'
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [selectedApproval, setSelectedApproval] = useState(null);

  const handleStatusChange = (id, newStatus) => {
    setApprovals(prev => prev.map(approval => 
      approval.id === id ? { ...approval, status: newStatus } : approval
    ));
  };

  const filteredApprovals = approvals.filter(approval => {
    if (filter === 'all') return true;
    return approval.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#f59e0b';
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div>
      {/* Compact Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem'
      }}>
        <div>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#1e293b',
            margin: 0,
            marginBottom: '0.25rem'
          }}>
            Student Approvals
          </h2>
          <p style={{
            color: '#64748b',
            margin: 0,
            fontSize: '0.875rem'
          }}>
            Review and manage student requests
          </p>
        </div>
        <div style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#f1f5f9',
          borderRadius: '6px',
          fontSize: '0.875rem',
          color: '#64748b',
          fontWeight: '500'
        }}>
          {approvals.filter(a => a.status === 'pending').length} Pending
        </div>
      </div>

      {/* Compact Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: '0.25rem',
        marginBottom: '1.5rem',
        backgroundColor: 'white',
        padding: '0.5rem',
        borderRadius: '8px',
        border: '1px solid #e2e8f0'
      }}>
        {[
          { key: 'all', label: 'All', count: approvals.length },
          { key: 'pending', label: 'Pending', count: approvals.filter(a => a.status === 'pending').length },
          { key: 'approved', label: 'Approved', count: approvals.filter(a => a.status === 'approved').length },
          { key: 'rejected', label: 'Rejected', count: approvals.filter(a => a.status === 'rejected').length }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            style={{
              padding: '0.5rem 0.75rem',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: filter === tab.key ? 'var(--caramel-yellow)' : 'transparent',
              color: filter === tab.key ? 'white' : '#64748b',
              cursor: 'pointer',
              fontWeight: filter === tab.key ? '600' : '500',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
              transition: 'all 0.15s ease'
            }}
          >
            {tab.label}
            <span style={{
              backgroundColor: filter === tab.key ? 'rgba(255,255,255,0.3)' : '#e2e8f0',
              color: filter === tab.key ? 'white' : '#64748b',
              padding: '0.125rem 0.375rem',
              borderRadius: '4px',
              fontSize: '0.75rem',
              fontWeight: '600'
            }}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Compact Approvals List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {filteredApprovals.map(approval => (
          <div key={approval.id} style={{
            backgroundColor: 'white',
            padding: '1rem',
            borderRadius: '8px',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.75rem'
            }}>
              <div style={{ flex: 1 }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '0.5rem'
                }}>
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#1e293b',
                    margin: 0
                  }}>
                    {approval.studentName}
                  </h3>
                  <span style={{
                    fontSize: '0.75rem',
                    color: '#64748b',
                    backgroundColor: '#f1f5f9',
                    padding: '0.125rem 0.375rem',
                    borderRadius: '4px'
                  }}>
                    {approval.studentId}
                  </span>
                </div>
                <p style={{
                  color: '#64748b',
                  margin: 0,
                  marginBottom: '0.5rem',
                  fontSize: '0.875rem',
                  lineHeight: 1.4
                }}>
                  {approval.description}
                </p>
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  fontSize: '0.75rem',
                  color: '#64748b'
                }}>
                  <span>{approval.requestDate}</span>
                  {approval.companyName && <span>• {approval.companyName}</span>}
                  <span>• {approval.duration}</span>
                </div>
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
                alignItems: 'flex-end'
              }}>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  backgroundColor: getStatusColor(approval.status) + '15',
                  color: getStatusColor(approval.status),
                  fontWeight: '600'
                }}>
                  {approval.status.toUpperCase()}
                </span>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  backgroundColor: getPriorityColor(approval.priority) + '15',
                  color: getPriorityColor(approval.priority),
                  fontWeight: '600'
                }}>
                  {approval.priority.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Compact Action Buttons */}
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid #f1f5f9'
            }}>
              {approval.status === 'pending' ? (
                <>
                  <button
                    onClick={() => handleStatusChange(approval.id, 'approved')}
                    style={{
                      padding: '0.5rem 0.75rem',
                      backgroundColor: '#10b981',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#059669'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#10b981'}
                  >
                    ✅ Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(approval.id, 'rejected')}
                    style={{
                      padding: '0.5rem 0.75rem',
                      backgroundColor: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#dc2626'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#ef4444'}
                  >
                    ❌ Reject
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleStatusChange(approval.id, 'pending')}
                  style={{
                    padding: '0.5rem 0.75rem',
                    backgroundColor: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'background-color 0.15s'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#4b5563'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#6b7280'}
                >
                  🔄 Reopen
                </button>
              )}
              <button
                onClick={() => setSelectedApproval(approval)}
                style={{
                  padding: '0.5rem 0.75rem',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'background-color 0.15s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#2563eb'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#3b82f6'}
              >
                📋 Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Approval Details Modal */}
      {selectedApproval && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '2rem',
            borderRadius: '0.75rem',
            maxWidth: '500px',
            width: '90%',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: 'var(--dark-gray)'
              }}>
                Request Details
              </h3>
              <button
                onClick={() => setSelectedApproval(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1.5rem',
                  cursor: 'pointer',
                  color: 'var(--secondary-gray)'
                }}
              >
                ×
              </button>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ fontWeight: 'bold', color: 'var(--dark-gray)', marginBottom: '0.5rem' }}>
                Student Information
              </h4>
              <p><strong>Name:</strong> {selectedApproval.studentName}</p>
              <p><strong>Student ID:</strong> {selectedApproval.studentId}</p>
              <p><strong>Request Type:</strong> {selectedApproval.requestType}</p>
              <p><strong>Request Date:</strong> {selectedApproval.requestDate}</p>
              <p><strong>Status:</strong> 
                <span style={{
                  marginLeft: '0.5rem',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  fontSize: '0.8rem',
                  backgroundColor: getStatusColor(selectedApproval.status) + '20',
                  color: getStatusColor(selectedApproval.status),
                  fontWeight: '600'
                }}>
                  {selectedApproval.status.toUpperCase()}
                </span>
              </p>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <h4 style={{ fontWeight: 'bold', color: 'var(--dark-gray)', marginBottom: '0.5rem' }}>
                Request Description
              </h4>
              <p>{selectedApproval.description}</p>
            </div>

            {selectedApproval.companyName && (
              <div style={{ marginBottom: '1rem' }}>
                <h4 style={{ fontWeight: 'bold', color: 'var(--dark-gray)', marginBottom: '0.5rem' }}>
                  Company Details
                </h4>
                <p><strong>Company:</strong> {selectedApproval.companyName}</p>
                <p><strong>Duration:</strong> {selectedApproval.duration}</p>
              </div>
            )}

            <div style={{
              display: 'flex',
              gap: '1rem',
              justifyContent: 'flex-end',
              marginTop: '2rem'
            }}>
              <button
                onClick={() => setSelectedApproval(null)}
                className="btn btn-secondary"
              >
                Close
              </button>
              {selectedApproval.status === 'pending' && (
                <>
                  <button
                    onClick={() => {
                      handleStatusChange(selectedApproval.id, 'approved');
                      setSelectedApproval(null);
                    }}
                    className="btn btn-primary"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => {
                      handleStatusChange(selectedApproval.id, 'rejected');
                      setSelectedApproval(null);
                    }}
                    className="btn btn-secondary"
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Approvals;

