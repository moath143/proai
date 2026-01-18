const User = require('../models/User');

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;
        

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required' });
        }

        const user = await User.findOne({ username });

        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        if (user.password !== password) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        res.json({ success: true, message: 'Login successful' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.setup = async (req, res) => {
    try {
        const { username, password } = req.body;
        const existing = await User.findOne({ username });
        if (existing) return res.status(400).json({ message: 'User already exists' });

        const newUser = new User({ username, password });
        await newUser.save();
        res.json(newUser);
        console.log(newUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
