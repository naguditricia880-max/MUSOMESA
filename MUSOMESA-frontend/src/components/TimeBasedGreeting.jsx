import { useAuth } from '../context/AuthContext';

function getGreeting(hour, role) {
  let timeGreeting = '';
  let timeEmoji = '';
  let motivationalMessage = '';

  if (hour < 12) {
    timeGreeting = 'Good Morning';
    timeEmoji = '🌅';
    if (role === 'teacher') {
      motivationalMessage = 'Ready to inspire students today?';
    } else if (role === 'student') {
      motivationalMessage = 'Let\'s make today a productive learning day!';
    } else {
      motivationalMessage = 'Time to keep the platform running smoothly!';
    }
  } else if (hour < 18) {
    timeGreeting = 'Good Afternoon';
    timeEmoji = '☀️';
    if (role === 'teacher') {
      motivationalMessage = 'Keep up the great teaching momentum!';
    } else if (role === 'student') {
      motivationalMessage = 'You\'re doing great! Keep learning!';
    } else {
      motivationalMessage = 'Everything running well? Great work!';
    }
  } else {
    timeGreeting = 'Good Evening';
    timeEmoji = '🌙';
    if (role === 'teacher') {
      motivationalMessage = 'Wrap up your day with pride in your work!';
    } else if (role === 'student') {
      motivationalMessage = 'Great learning session today!';
    } else {
      motivationalMessage = 'Good job keeping things secure!';
    }
  }

  return { timeGreeting, timeEmoji, motivationalMessage };
}

export default function TimeBasedGreeting() {
  const { user } = useAuth();

  if (!user) return null;

  const hour = new Date().getHours();
  const { timeGreeting, timeEmoji, motivationalMessage } = getGreeting(hour, user.role);
  const firstName = user.full_name ? user.full_name.split(' ')[0] : 'User';

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #2457c5 0%, #1b8a5a 100%)',
        borderRadius: 12,
        padding: '24px 32px',
        marginBottom: 32,
        color: '#fff',
        boxShadow: '0 4px 15px rgba(36, 87, 197, 0.2)',
        transition: 'all 0.3s ease'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ fontSize: 48 }}>
          {timeEmoji}
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{
            margin: '0 0 8px 0',
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: '-0.5px'
          }}>
            {timeGreeting}, {firstName}! 👋
          </h2>
          <p style={{
            margin: 0,
            fontSize: 16,
            opacity: 0.95,
            fontWeight: 500
          }}>
            {motivationalMessage}
          </p>
        </div>
      </div>
    </div>
  );
}
