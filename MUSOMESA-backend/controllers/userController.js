const db = require('../config/db');
const { getStoredPath } = require('../utils/storageHelper');

async function getProfile(req, res) {
  try {
    // Try to select with profile_picture first, fallback if column doesn't exist
    let users;
    try {
      users = await db.query(
        'SELECT id, full_name, email, phone, role, status, profile_picture, created_at, updated_at FROM users WHERE id = ?',
        [req.user.id]
      );
    } catch (columnError) {
      // Fallback if profile_picture column doesn't exist yet
      users = await db.query(
        'SELECT id, full_name, email, phone, role, status, created_at, updated_at FROM users WHERE id = ?',
        [req.user.id]
      );
      if (users.length > 0) {
        users[0].profile_picture = null;
      }
    }

    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json(users[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Could not load profile.', error: error.message });
  }
}

async function updateProfile(req, res) {
  try {
    const { full_name, phone } = req.body;

    if (!full_name) {
      return res.status(400).json({ message: 'Full name is required.' });
    }

    await db.query('UPDATE users SET full_name = ?, phone = ? WHERE id = ?', [full_name, phone || null, req.user.id]);
    return getProfile(req, res);
  } catch (error) {
    return res.status(500).json({ message: 'Could not update profile.', error: error.message });
  }
}

async function uploadProfilePicture(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded.' });
    }

    const profilePicturePath = getStoredPath(req.file);
    
    try {
      await db.query('UPDATE users SET profile_picture = ? WHERE id = ?', [profilePicturePath, req.user.id]);
    } catch (columnError) {
      // If column doesn't exist, silently fail for now (feature not available)
      return res.status(400).json({ message: 'Profile picture feature not yet available.' });
    }
    
    return getProfile(req, res);
  } catch (error) {
    return res.status(500).json({ message: 'Could not upload profile picture.', error: error.message });
  }
}

module.exports = {
  getProfile,
  updateProfile,
  uploadProfilePicture
};
