const Session = require('../models/Session');
const Student = require('../models/Student');

// Add session to student
exports.createSession = async (req, res) => {
    try {
        const { date, time, amount, notes } = req.body;
        const studentId = req.params.studentId;

        const newSession = new Session({
            student: studentId,
            date,
            time,
            amount,
            notes
        });

        const savedSession = await newSession.save();

        // Update student's sessions array and total dues
        const student = await Student.findById(studentId);
        student.sessions.push(savedSession._id);
        student.totalDues += Number(amount);
        await student.save();

        res.status(201).json(savedSession);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Get sessions for a student
exports.getStudentSessions = async (req, res) => {
    try {
        const sessions = await Session.find({ student: req.params.studentId }).sort({ date: -1 });
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
