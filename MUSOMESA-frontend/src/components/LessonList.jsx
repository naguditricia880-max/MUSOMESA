import { useState } from 'react';
import api from '../services/api';

export default function LessonList({ lessons }) {
  const [downloadError, setDownloadError] = useState('');

  async function downloadMaterial(material) {
    try {
      setDownloadError('');
      const response = await api.get(`/files/materials/${material.id}`, { responseType: 'blob' });
      const objectUrl = URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = material.file_name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch {
      setDownloadError('Could not download this file.');
    }
  }

  if (!lessons.length) {
    return <p className="text-muted mb-0">No lessons have been added yet.</p>;
  }

  return (
    <div className="list-group">
      {lessons.map((lesson) => (
        <div className="list-group-item" key={lesson.id}>
          <div className="d-flex justify-content-between">
            <h6 className="mb-1">{lesson.lesson_order}. {lesson.title}</h6>
            <span className="badge text-bg-light">{lesson.status}</span>
          </div>
          <p className="mb-2 text-muted">{lesson.content}</p>
          {downloadError && <p className="text-danger mb-2">{downloadError}</p>}
          {lesson.materials?.length > 0 && (
            <div className="d-flex flex-wrap gap-2">
              {lesson.materials.map((material) => (
                <button className="btn btn-outline-secondary btn-sm" type="button" onClick={() => downloadMaterial(material)} key={material.id}>
                  Download {material.file_name}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
