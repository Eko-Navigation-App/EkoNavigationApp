import mongoose from 'mongoose';

const navigationRequestSchema = new mongoose.Schema({
    requestId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'NavigationRequest',
        required: true
    },
    directions: { type: String, required: true },

    estimatedFare: { type: String, required: true },
    nearybyBusStops:{type: [String], default: []},
    travelTime: { type: String, required: true },
},
    {timestamps: true}
);

const NavigationResponse = mongoose.model('NavigationResponse', navigationRequestSchema);
export default NavigationResponse;
