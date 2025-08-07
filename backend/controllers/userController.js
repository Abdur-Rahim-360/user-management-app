const User = require('../models/userModel');

exports.getUsers = async (req, res) => {
    const [users] = await User.getAllUsers();
    res.json(users);
};

exports.updateStatus = async (req, res) => {
    const { ids, action } = req.body;
    const status = action === 'block' ? 'blocked' : 'active';
    await User.updateStatus(ids, status);
    res.json({ message: "Updated successfully" });
};

exports.deleteUsers = async (req, res) => {
    const { ids } = req.body;
    await User.deleteUsers(ids);
    res.json({ message: "Deleted successfully" });
};
 
