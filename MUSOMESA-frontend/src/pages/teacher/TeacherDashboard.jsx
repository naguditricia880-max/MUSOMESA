import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';
import ProfilePictureUpload from '../../components/ProfilePictureUpload';
import TimeBasedGreeting from '../../components/TimeBasedGreeting';
import { getTeacherCourses } from '../../services/courseService';

export default function TeacherDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    getTeacherCourses()
      .then((response) => setCourses(response.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const totalStudents = courses.reduce((sum, course) => sum + Number(course.enrolled_students || 0), 0);
  const activeCourses = courses.filter((course) => course.status === 'active').length;

  const statCards = [
    { label: 'Total Courses', value: courses.length, icon: '📚', color: '#2457c5' },
    { label: 'Active Courses', value: activeCourses, icon: '✨', color: '#1b8a5a' },
    { label: 'Students Enrolled', value: totalStudents, icon: '👨‍🎓', color: '#ff6b6b' }
  ];

  return (
    <>
      <TimeBasedGreeting />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 className="h2" style={{ marginBottom: 8, fontWeight: 800 }}>🎓 Teacher Dashboard</h1>
          <p style={{ color: '#666', marginBottom: 0 }}>Manage your courses and track student progress.</p>
        </div>
        <div style={{ maxWidth: 250 }}>
          <ProfilePictureUpload key={refreshKey} onSuccess={() => setRefreshKey(refreshKey + 1)} />
        </div>
      </div>

      <div className="row g-4" style={{ marginBottom: 40 }}>
        {statCards.map((card, idx) => (
          <div className="col-lg-4 col-md-6" key={idx}>
            <div style={{
              background: `linear-gradient(135deg, ${card.color}15 0%, ${card.color}05 100%)`,
              border: `2px solid ${card.color}30`,
              borderRadius: 12,
              padding: 24,
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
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

      <div className="content-panel" style={{ borderRadius: 12 }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h4 mb-0" style={{ fontWeight: 700 }}>📖 Your Courses</h2>
          <Link className="btn btn-primary" to="/teacher/courses/create" style={{ borderRadius: 8 }}>
            ➕ Create Course
          </Link>
        </div>
        <hr style={{ color: '#e6e9f0', margin: '0 0 16px 0' }} />
        {courses.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '20px 0' }}>No courses yet. Create your first course!</p>
        ) : (
          <div>
            {courses.slice(0, 5).map((course) => (
              <div key={course.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 0',
                borderBottom: '1px solid #eee'
              }}>
                <div>
                  <p style={{ fontWeight: 600, marginBottom: 4 }}>{course.title}</p>
                  <small style={{ color: '#999' }}>
                    {course.enrolled_students || 0} students enrolled
                  </small>
                </div>
                <span style={{
                  background: course.status === 'active' ? '#d4edda' : '#f8f9fa',
                  color: course.status === 'active' ? '#1b8a5a' : '#999',
                  padding: '6px 12px',
                  borderRadius: 6,
                  fontSize: 12,
                  fontWeight: 600
                }}>
                  {course.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
