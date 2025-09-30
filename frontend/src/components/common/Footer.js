import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
      color: 'white',
      padding: '3rem 0 2rem',
      marginTop: '4rem',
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
      
      <div className="container">
        <div style={{
          textAlign: 'center',
          marginBottom: '2rem'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <img 
              src="/image.png" 
              alt="Career Yatra Logo" 
              style={{
                width: '60px',
                height: '60px',
                objectFit: 'contain',
                borderRadius: 'var(--radius-lg)'
              }}
            />
            <h3 style={{
              fontSize: '2.2rem',
              fontWeight: '800',
              color: '#ff6b35',
              margin: 0,
              fontFamily: 'var(--font-heading)',
              textShadow: '0 2px 4px rgba(255, 107, 53, 0.3)'
            }}>
              Career Yatra
            </h3>
          </div>
          <p style={{
            color: '#cbd5e1',
            lineHeight: '1.8',
            fontSize: '1.1rem',
            marginBottom: '2rem',
            fontWeight: '500',
            maxWidth: '600px',
            margin: '0 auto 2rem'
          }}>
            Smart campus placement platform connecting students with mentors and streamlining the entire placement journey.
          </p>
        </div>
        
        <div style={{
          borderTop: '2px solid rgba(255, 107, 53, 0.2)',
          paddingTop: '2rem',
          textAlign: 'center'
        }}>
          <p style={{ 
            margin: 0, 
            fontSize: '1rem',
            color: '#94a3b8',
            fontWeight: '500'
          }}>
            &copy; 2025 Career Yatra. All rights reserved. Built for technical education excellence.
          </p>
          <p style={{
            margin: '0.5rem 0 0',
            fontSize: '0.875rem',
            color: '#64748b',
            fontWeight: '500'
          }}>
            Empowering students, mentors, and institutions to achieve placement success.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;