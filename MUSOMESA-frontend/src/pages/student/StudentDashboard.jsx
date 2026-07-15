import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../../components/LoadingSpinner';
import ProfilePictureUpload from '../../components/ProfilePictureUpload';
import TimeBasedGreeting from '../../components/TimeBasedGreeting';
import { getMyCourses } from '../../services/enrollmentService';
import { getMySubmissions } from '../../services/submissionService';

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    Promise.all([getMyCourses(), getMySubmissions()])
      .then(([courseResponse, submissionResponse]) => {
        setCourses(courseResponse.data);
        setSubmissions(submissionResponse.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const averageProgress = courses.length
    ? Math.round(courses.reduce((sum, course) => sum + Number(course.progress_percentage || 0), 0) / courses.length)
    : 0;

  const statCards = [
    { label: 'Enrolled Courses', value: courses.length, icon: '📚', color: '#2457c5' },
    { label: 'Average Progress', value: `${averageProgress}%`, icon: '📈', color: '#1b8a5a' },
    { label: 'Assignments', value: submissions.length, icon: '📝', color: '#ffa500' }
  ];

  return (
    <>
      <TimeBasedGreeting />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 className="h2" style={{ marginBottom: 8, fontWeight: 800 }}>🎓 Student Dashboard</h1>
          <p style={{ color: '#666', marginBottom: 0 }}>Keep learning and track your progress.</p>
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
          <h2 className="h4 mb-0" style={{ fontWeight: 700 }}>📖 Continue Learning</h2>
          <Link className="btn btn-primary" to="/courses" style={{ borderRadius: 8 }}>
            🔍 Browse Courses
          </Link>
        </div>
        <hr style={{ color: '#e6e9f0', margin: '0 0 16px 0' }} />
        {courses.length === 0 ? (
          <p style={{ color: '#999', textAlign: 'center', padding: '20px 0' }}>
            You haven't enrolled in any courses yet. <Link to="/courses">Browse available courses</Link>
          </p>
        ) : (
          <div>
            {courses.slice(0, 5).map((course) => (
              <div key={course.enrollment_id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 0',
                borderBottom: '1px solid #eee'
              }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, marginBottom: 8 }}>{course.title}</p>
                  <div style={{
                    background: '#f0f0f0',
                    borderRadius: 6,
                    height: 6,
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      background: '#2457c5',
                      height: '100%',
                      width: `${course.progress_percentage || 0}%`,
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  <small style={{ color: '#999', marginTop: 4, display: 'block' }}>
                    {Math.round(course.progress_percentage || 0)}% complete
                  </small>
                </div>
                <Link 
                  className="btn btn-outline-primary btn-sm" 
                  to={`/student/courses/${course.id}/learn`}
                  style={{ marginLeft: 16, borderRadius: 6 }}
                >
                  Continue
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
