import api from './api';

export function getProfile() {
  return api.get('/users/profile');
}

export function uploadProfilePicture(file) {
  const formData = new FormData();
  formData.append('profilePicture', file);
  return api.post('/users/profile/picture', formData);
}

export function updateProfile(data) {
  return api.put('/users/profile', data);
}

export function getProfilePicture() {
  return api.get('/files/profile', { responseType: 'blob' });
}
