import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function MyGrades() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <h1 className="h3 mb-3">Grades</h1>
      <p className="text-muted">Grade functionality has been removed.</p>
    </>
  );
}
