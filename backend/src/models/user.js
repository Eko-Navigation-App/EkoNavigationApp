import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    id: mongoose.Schema.Types.ObjectId,
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true, minLength: [6, 'Password must be at least 6 characters long'] },
    phoneNumber: { type: String, default: '' },
    languagePreference: { type: String, enum:['English', 'Yoruba', 'Igbo', 'Hausa', 'Pidgin'], default: 'English' },
    location: { type: String, default: ''},

},

    {timestamps: true}
);

const User = mongoose.model('User', userSchema);
export default User;