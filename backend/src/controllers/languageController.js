import { updateLanguagePreference } from '../services/languagePreference.js';

export const setLanguagePreference = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { languagePreference } = req.body;
    const result = await updateLanguagePreference(userId, languagePreference);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
