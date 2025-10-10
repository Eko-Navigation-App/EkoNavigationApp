import { processNavigationRequest, getUserNavigationHistory } from '../services/navigationService.js';

export const handleNavigation = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { inputCommand, inputType } = req.body;

    const result = await processNavigationRequest(userId, inputCommand, inputType);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getHistory = async (req, res) => {
  try {
    const userId = req.user.userId;
    const history = await getUserNavigationHistory(userId);
    res.status(200).json({ history });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
