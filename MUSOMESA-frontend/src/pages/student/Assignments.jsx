import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getMyCourses } from '../../services/enrollmentService';

export default function Assignments() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      await getMyCourses();
      setLoading(false);
    }

    loadData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <h1 className="h3 mb-3">Assignments</h1>
      <p className="text-muted">This section has been removed.</p>
    </>
  );
}
