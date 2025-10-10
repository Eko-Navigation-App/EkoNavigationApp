import mongoose from 'mongoose';
// import User from './user';

const navigationRequestSchema = new mongoose.Schema({
    UserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    inputType: { type: String, enum: ['text', 'voice'], required: true },
    inputCommand: { type: String, required: true },
    origin: { type: String, required: true },
    destination: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
},
    {timestamps: true}
);

const NavigationRequest = mongoose.model('NavigationRequest', navigationRequestSchema);
export default NavigationRequest;