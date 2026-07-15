import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle({ style = {} }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn"
      style={{
        background: isDark ? '#2457c5' : '#fff',
        border: `2px solid ${isDark ? '#2457c5' : '#2457c5'}`,
        color: isDark ? '#fff' : '#2457c5',
        padding: '8px 16px',
        borderRadius: 8,
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: '14px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        transition: 'all 0.3s ease',
        ...style
      }}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'scale(1.05)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(36, 87, 197, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'scale(1)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <span style={{ fontSize: '16px' }}>
        {isDark ? '☀️' : '🌙'}
      </span>
      <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
    </button>
  );
}
