import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import AlertMessage from './AlertMessage';
import { getProfilePicture, uploadProfilePicture } from '../services/userService';

export default function ProfilePictureUpload({ onSuccess }) {
  const { user } = useAuth();
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [profilePictureUrl, setProfilePictureUrl] = useState(null);

  useEffect(() => {
    let objectUrl;
    let cancelled = false;

    if (user?.profile_picture) {
      getProfilePicture()
        .then((response) => {
          if (!cancelled) {
            objectUrl = URL.createObjectURL(response.data);
            setProfilePictureUrl(objectUrl);
          }
        })
        .catch(() => {
          if (!cancelled) setProfilePictureUrl(null);
        });
    } else {
      setProfilePictureUrl(null);
    }

    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [user?.profile_picture]);

  async function handleFileSelect(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB.');
      return;
    }

    try {
      setUploading(true);
      setError('');
      setMessage('');

      await uploadProfilePicture(file);
      setMessage('Profile picture uploaded successfully!');
      if (onSuccess) onSuccess();
    } catch (apiError) {
      setError(apiError.response?.data?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="profile-picture-upload mb-4">
      <div className="text-center">
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            backgroundColor: '#eaf1ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            overflow: 'hidden',
            border: '2px solid #2457c5'
          }}
        >
          {profilePictureUrl ? (
            <img src={profilePictureUrl} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span style={{ fontSize: 40 }}>📷</span>
          )}
        </div>
        <button
          className="btn btn-outline-primary btn-sm"
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? 'Uploading...' : 'Upload picture'}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleFileSelect}
          disabled={uploading}
        />
        <AlertMessage type="danger" message={error} />
        <AlertMessage type="success" message={message} />
        <p style={{ fontSize: 12, color: '#999', marginTop: 8, marginBottom: 0 }}>JPG, PNG, or GIF. Max 5MB.</p>
      </div>
    </div>
  );
}
