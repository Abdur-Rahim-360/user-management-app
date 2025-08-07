module.exports = (req, res, next) => {
    if (!req.session.user) return res.status(401).json({ message: "Unauthorized" });

    const user = req.session.user;
    if (user.status === 'blocked') {
        req.session.destroy(() => {
            res.status(403).json({ message: "Blocked user" });
        });
    } else {
        next();
    }
};
 
