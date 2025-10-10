import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, AuthToken } from '../models/index.js';

// =================== REGISTER ===================
export const registerUser = async (userData) => {
  const { fullName, email, password, phoneNumber } = userData;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new Error('User already exists');
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  // Create new user
  const newUser = new User({
    fullName,
    email,
    passwordHash,
    phoneNumber,
  });

  await newUser.save();

  return {
    message: 'User registered successfully',
    user: {
      id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
    },
  };
};

// =================== LOGIN ===================
export const loginUser = async (email, password) => {
  // Find user by email
  const user = await User.findOne({ email });
  if (!user) throw new Error('Invalid credentials');

  // Compare passwords
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) throw new Error('Invalid credentials');

  // Generate JWT
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });

  // Store token in DB for session management
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days
  const authToken = new AuthToken({
    userId: user._id,
    token,
    expiresAt,
  });

  await authToken.save();

  return {
    message: 'Login successful',
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      languagePreference: user.languagePreference,
    },
  };
};

// =================== VERIFY TOKEN ===================
export const verifyToken = async (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const existingToken = await AuthToken.findOne({ token });

    if (!existingToken) throw new Error('Token not found or expired');
    return decoded;
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
};

// =================== LOGOUT ===================
export const logoutUser = async (token) => {
  await AuthToken.deleteOne({ token });
  return { message: 'User logged out successfully' };
};
