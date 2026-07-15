import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import ProfilePictureUpload from '../../components/ProfilePictureUpload';
import TimeBasedGreeting from '../../components/TimeBasedGreeting';
import { getStats } from '../../services/adminService';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    getStats().then((response) => setStats(response.data));
  }, []);

  if (!stats) return <LoadingSpinner />;

  const statCards = [
    { label: 'Total Users', value: stats.users, icon: '👥', color: '#2457c5' },
    { label: 'Active Courses', value: stats.courses, icon: '📚', color: '#1b8a5a' },
    { label: 'Enrollments', value: stats.enrollments, icon: '📝', color: '#ff6b6b' },
    { label: 'Submissions', value: stats.submissions, icon: '📤', color: '#ffa500' }
  ];

  return (
    <>
      <TimeBasedGreeting />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 className="h2" style={{ marginBottom: 8, fontWeight: 800 }}>🎓 Admin Dashboard</h1>
          <p style={{ color: '#666', marginBottom: 0 }}>Welcome back! Here's your system overview.</p>
        </div>
        <div style={{ maxWidth: 250 }}>
          <ProfilePictureUpload key={refreshKey} onSuccess={() => setRefreshKey(refreshKey + 1)} />
        </div>
      </div>

      <div className="row g-4" style={{ marginBottom: 40 }}>
        {statCards.map((card, idx) => (
          <div className="col-lg-3 col-md-6" key={idx}>
            <div style={{
              background: `linear-gradient(135deg, ${card.color}15 0%, ${card.color}05 100%)`,
              border: `2px solid ${card.color}30`,
              borderRadius: 12,
              padding: 24,
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              ':hover': { transform: 'translateY(-4px)' }
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.borderColor = card.color;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.borderColor = `${card.color}30`;
            }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{card.icon}</div>
              <div style={{ color: card.color, fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
                {card.value}
              </div>
              <p style={{ color: '#666', marginBottom: 0, fontSize: 14 }}>{card.label}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
