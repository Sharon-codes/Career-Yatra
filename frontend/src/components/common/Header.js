import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header style={{
      background: 'rgba(255, 255, 255, 0.98)',
      backdropFilter: 'blur(20px)',
      boxShadow: '0 4px 20px rgba(255, 107, 53, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      borderBottom: '2px solid rgba(255, 107, 53, 0.1)'
    }}>
      <div className="container">
        <nav style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem 0'
        }}>
          <Link to="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            textDecoration: 'none'
          }}>
            <img 
              src="/image.png" 
              alt="Career Yatra Logo" 
              style={{
                width: '50px',
                height: '50px',
                objectFit: 'contain',
                borderRadius: 'var(--radius-lg)',
                boxShadow: '0 4px 15px rgba(255, 107, 53, 0.2)'
              }}
            />
            <span style={{
              fontSize: '1.75rem',
              fontWeight: '800',
              color: '#ff6b35',
              fontFamily: 'var(--font-heading)',
              textShadow: '0 2px 4px rgba(255, 107, 53, 0.2)'
            }}>
              Career Yatra
            </span>
          </Link>
          
          <div style={{
            display: isMenuOpen ? 'flex' : 'none',
            flexDirection: 'column',
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 8px 25px rgba(255, 107, 53, 0.15)',
            padding: '1rem'
          }}>
            <Link to="/login" className="btn btn-secondary" style={{ 
              marginBottom: '0.5rem',
              background: 'transparent',
              color: '#ff6b35',
              border: '2px solid #ff6b35'
            }}>
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary" style={{
              background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
              boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)'
            }}>
              Sign Up
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{
              display: 'none',
              backgroundColor: 'transparent',
              border: 'none',
              fontSize: '1.5rem',
              cursor: 'pointer',
              color: '#ff6b35'
            }}
          >
            ☰
          </button>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" className="btn btn-secondary" style={{
              padding: '0.75rem 1.5rem',
              background: 'transparent',
              color: '#ff6b35',
              border: '2px solid #ff6b35',
              fontWeight: '600',
              borderRadius: 'var(--radius-lg)',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
            onMouseOver={(e) => {
              e.target.style.background = 'rgba(255, 107, 53, 0.1)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseOut={(e) => {
              e.target.style.background = 'transparent';
              e.target.style.transform = 'translateY(0)';
            }}
            >
              🔑 Login
            </Link>
            <Link to="/signup" className="btn btn-primary" style={{
              padding: '0.75rem 1.5rem',
              background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
              color: 'white',
              border: 'none',
              fontWeight: '700',
              borderRadius: 'var(--radius-lg)',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 15px rgba(255, 107, 53, 0.3)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 8px 25px rgba(255, 107, 53, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(255, 107, 53, 0.3)';
            }}
            >
              🚀 Sign Up
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;