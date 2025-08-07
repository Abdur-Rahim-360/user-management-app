const db = require("../config/db");
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');

exports.register = async (req, res) => {
    const { name, email, password } = req.body;
    const [rows] = await User.findByEmail(email);
    if (rows.length) return res.status(400).json({ message: "Email already exists" });

    const hash = await bcrypt.hash(password, 10);
    await User.createUser(name, email, hash);
    res.json({ message: "User registered" });
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    const [rows] = await User.findByEmail(email);
    if (!rows.length) return res.status(401).json({ message: "Invalid credentials" });

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    if (user.status === 'blocked') return res.status(403).json({ message: "User blocked" });

    req.session.user = user;
    await db.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [user.id]);
    res.json({ message: "Login successful", user });
};

exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.json({ message: "Logged out" });
    });
};
 
