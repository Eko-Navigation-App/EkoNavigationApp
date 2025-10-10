import { User } from '../models/index.js';

export const updateLanguagePreference = async (userId, languagePreference) => {
  const allowedLanguages = ['english', 'yoruba', 'igbo', 'hausa', 'pidgin'];

  if (!allowedLanguages.includes(languagePreference.toLowerCase())) {
    throw new Error('Invalid language selected');
  }

  const user = await User.findByIdAndUpdate(
    userId,
    { languagePreference },
    { new: true }
  ).select('-passwordHash');

  if (!user) {
    throw new Error('User not found');
  }

  return {
    message: 'Language preference updated successfully',
    user,
  };
};
