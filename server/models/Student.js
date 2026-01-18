const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    level: {
        type: String,
        required: true, // e.g., Grade 10, University, etc.
        trim: true
    },
    courseType: {
        type: String,
        enum: ['Full', 'Partial'], // جزئي / كامل
        default: 'Partial'
    },
    registrationDate: {
        type: Date,
        default: Date.now
    },
    firstExamDate: {
        type: Date
    },
    secondExamDate: {
        type: Date
    },
    finalExamDate: {
        type: Date
    },
    sessions: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Session'
    }],
    isArchived: {
        type: Boolean,
        default: false
    },
    totalDues: {
        type: Number,
        default: 0
    }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
