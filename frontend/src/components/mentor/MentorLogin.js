import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function MentorLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setError('');
      setLoading(true);
      const { data, error } = await signIn(email, password);
      
      if (error) {
        setError(error.message);
      } else {
        // Check if user is a mentor
        if (data.user.user_type === 'mentor') {
          navigate('/mentor/dashboard');
        } else {
          setError('This account is not authorized for mentor access');
        }
      }
    } catch (err) {
      setError('Failed to log in');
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
          maxWidth: '480px', 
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
                Mentor Portal
              </h1>
              <p style={{ 
                color: 'var(--gray-600)',
                fontSize: '1.15rem',
                fontWeight: '500',
                lineHeight: '1.5'
              }}>
                Sign in to access your mentor dashboard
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
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                  fontSize: '0.95rem',
                  fontWeight: '600',
                  color: 'var(--gray-700)'
                }}>
                  <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>📧</span>
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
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
                    e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--gray-200)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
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
                  <span style={{ marginRight: '0.5rem', fontSize: '1.1rem' }}>🔒</span>
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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
                    e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.2)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'var(--gray-200)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '1.25rem 2rem',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                  border: 'none',
                  borderRadius: 'var(--radius-lg)',
                  color: 'white',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all var(--transition)',
                  boxShadow: '0 8px 25px rgba(255, 107, 53, 0.3)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 12px 35px rgba(255, 107, 53, 0.4)';
                  }
                }}
                onMouseOut={(e) => {
                  if (!loading) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.3)';
                  }
                }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <span style={{ 
                      display: 'inline-block',
                      width: '16px',
                      height: '16px',
                      border: '2px solid rgba(255, 255, 255, 0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite'
                    }} />
                    Signing In...
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            <div style={{
              textAlign: 'center',
              padding: '1.75rem 0',
              borderTop: '1px solid var(--gray-200)',
              marginBottom: '1.75rem'
            }}>
              <p style={{ 
                color: 'var(--gray-600)',
                fontSize: '1rem',
                marginBottom: '0.5rem'
              }}>
                Don't have an account?{' '}
                <Link 
                  to="/signup" 
                  style={{ 
                    color: '#ff6b35',
                    fontWeight: '600',
                    textDecoration: 'none',
                    fontSize: '1.05rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all var(--transition)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.color = '#f7931e';
                    e.target.style.textShadow = '0 2px 8px rgba(255, 107, 53, 0.3)';
                    e.target.style.transform = 'translateX(2px)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.color = '#ff6b35';
                    e.target.style.textShadow = 'none';
                    e.target.style.transform = 'translateX(0)';
                  }}
                >
                  Sign up →
                </Link>
              </p>
            </div>

            <div style={{ textAlign: 'center' }}>
              <Link 
                to="/login" 
                style={{ 
                  color: '#ff6b35',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  fontWeight: '600',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all var(--transition)'
                }}
                onMouseOver={(e) => {
                  e.target.style.color = '#f7931e';
                  e.target.style.textShadow = '0 2px 8px rgba(255, 107, 53, 0.3)';
                  e.target.style.transform = 'translateX(-2px)';
                }}
                onMouseOut={(e) => {
                  e.target.style.color = '#ff6b35';
                  e.target.style.textShadow = 'none';
                  e.target.style.transform = 'translateX(0)';
                }}
              >
                ← Student Portal
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes float {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            33% { transform: translate(30px, -30px) rotate(5deg); }
            66% { transform: translate(-20px, 20px) rotate(-5deg); }
          }
          
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `
      }} />
    </div>
  );
}

export default MentorLogin;