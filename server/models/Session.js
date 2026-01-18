const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    time: {
        type: String, // HH:MM format or string representation
        required: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0
    },
    paid: {
        type: Boolean,
        default: false
    },
    notes: {
        type: String,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Session', sessionSchema);
