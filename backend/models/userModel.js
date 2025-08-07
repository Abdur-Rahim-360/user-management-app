const db = require('../config/db');

exports.findByEmail = (email) => db.execute('SELECT * FROM users WHERE email = ?', [email]);
exports.createUser = (name, email, password) =>
    db.execute('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', [name, email, password]);
exports.getAllUsers = () => db.execute('SELECT * FROM users ORDER BY last_login DESC');
exports.updateStatus = (ids, status) =>
    db.execute(`UPDATE users SET status = ? WHERE id IN (${ids.join(',')})`, [status]);
exports.deleteUsers = (ids) =>
    db.execute(`DELETE FROM users WHERE id IN (${ids.join(',')})`);
 
