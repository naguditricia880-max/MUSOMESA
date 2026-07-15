import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

function dashboardPath(role) {
  if (role === 'admin') return '/admin';
  if (role === 'teacher') return '/teacher';
  return '/student';
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    navigate('/login');
    setMenuOpen(false);
  }

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary sticky-top" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
        <div className="container">
          <Link className="navbar-brand" to="/" style={{ fontSize: 20, fontWeight: 800 }}>
            🎓 Musomesa
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ border: 'none', padding: '8px 12px' }}
          >
            <span className="navbar-toggler-icon" />
          </button>
        </div>
      </nav>

      {/* Desktop Menu */}
      <div style={{ display: 'none' }} className="d-lg-flex">
        <nav className="navbar navbar-expand-lg navbar-light" style={{ background: '#fff', borderBottom: '1px solid #e6e9f0' }}>
          <div className="container">
            <div className="navbar-nav w-100">
              <NavLink className="nav-link" to="/courses" style={{ fontWeight: 500 }}>📚 Courses</NavLink>
              <NavLink className="nav-link" to="/about" style={{ fontWeight: 500 }}>ℹ️ About</NavLink>
              {user && <NavLink className="nav-link" to={dashboardPath(user.role)} style={{ fontWeight: 500 }}>📊 Dashboard</NavLink>}
              
              <div className="ms-auto d-flex align-items-center gap-3">
                <ThemeToggle />
                {user ? (
                  <>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ color: '#333', fontWeight: 500 }}>{user.full_name}</span>
                      <button 
                        className="btn btn-outline-primary btn-sm" 
                        onClick={handleLogout}
                        style={{ borderRadius: 6, fontWeight: 600 }}
                      >
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <NavLink to="/login" style={{ textDecoration: 'none', color: '#333', fontWeight: 500 }}>Login</NavLink>
                    <Link 
                      to="/register" 
                      className="btn btn-primary" 
                      style={{ borderRadius: 6, fontWeight: 600 }}
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <>
          {/* Overlay */}
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 999,
              animation: 'fadeIn 0.2s ease'
            }}
            onClick={() => setMenuOpen(false)}
          />

          {/* Mobile Menu Drawer */}
          <div 
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: '#fff',
              zIndex: 1000,
              display: 'flex',
              flexDirection: 'column',
              animation: 'slideUp 0.3s ease',
              overflowY: 'auto'
            }}
          >
            {/* Close Button */}
            <div style={{ padding: '16px', borderBottom: '1px solid #e6e9f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontWeight: 800 }}>🎓 Menu</h3>
              <button 
                onClick={() => setMenuOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 24,
                  cursor: 'pointer',
                  color: '#333'
                }}
              >
                ✕
              </button>
            </div>

            {/* Menu Items */}
            <div style={{ flex: 1, padding: '0' }}>
              <Link 
                to="/courses"
                onClick={handleNavClick}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '16px 20px',
                  borderBottom: '1px solid #f0f0f0',
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: 16,
                  fontWeight: 500,
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                📚 Courses
              </Link>

              <Link 
                to="/about"
                onClick={handleNavClick}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '16px 20px',
                  borderBottom: '1px solid #f0f0f0',
                  textDecoration: 'none',
                  color: '#333',
                  fontSize: 16,
                  fontWeight: 500,
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
              >
                ℹ️ About
              </Link>

              {user && (
                <Link 
                  to={dashboardPath(user.role)}
                  onClick={handleNavClick}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '16px 20px',
                    borderBottom: '1px solid #f0f0f0',
                    textDecoration: 'none',
                    color: '#333',
                    fontSize: 16,
                    fontWeight: 500,
                    transition: 'background 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = '#f5f5f5'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  📊 Dashboard
                </Link>
              )}
            </div>

            {/* Bottom Section */}
            <div style={{ padding: '20px', borderTop: '1px solid #e6e9f0', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ThemeToggle style={{ width: '100%', justifyContent: 'center' }} />
              {user ? (
                <>
                  <div style={{ padding: '12px 16px', background: '#f5f7fb', borderRadius: 8, marginBottom: 8 }}>
                    <p style={{ margin: 0, fontSize: 14, color: '#666' }}>Logged in as</p>
                    <p style={{ margin: 0, fontSize: 16, fontWeight: 600, color: '#333' }}>{user.full_name}</p>
                    <p style={{ margin: '4px 0 0 0', fontSize: 12, color: '#999', textTransform: 'capitalize' }}>({user.role})</p>
                  </div>
                  <button 
                    className="btn btn-outline-danger w-100"
                    onClick={handleLogout}
                    style={{ borderRadius: 8, fontWeight: 600, padding: '12px' }}
                  >
                    🚪 Logout
                  </button>
                </>
              ) : (
                <>
                  <Link 
                    to="/login"
                    onClick={handleNavClick}
                    className="btn btn-primary w-100"
                    style={{ borderRadius: 8, fontWeight: 600, padding: '12px', textDecoration: 'none' }}
                  >
                    🔑 Login
                  </Link>
                  <Link 
                    to="/register"
                    onClick={handleNavClick}
                    className="btn btn-outline-primary w-100"
                    style={{ borderRadius: 8, fontWeight: 600, padding: '12px', textDecoration: 'none' }}
                  >
                    ✍️ Register
                  </Link>
                </>
              )}
            </div>
          </div>

          <style>{`
            @keyframes slideUp {
              from {
                transform: translateY(100%);
              }
              to {
                transform: translateY(0);
              }
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
              }
              to {
                opacity: 1;
              }
            }
            @media (min-width: 992px) {
              .d-lg-flex {
                display: flex !important;
              }
            }
          `}</style>
        </>
      )}
    </>
  );
}
