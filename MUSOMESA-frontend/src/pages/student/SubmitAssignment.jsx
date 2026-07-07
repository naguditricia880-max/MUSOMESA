import { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function SubmitAssignment() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(false);
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="content-panel">
      <h1 className="h3">Submit assignment</h1>
      <p className="text-muted">Assignment submission is no longer available.</p>
    </div>
  );
}
