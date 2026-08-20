const checkRole = (allwedRoles) => (req, res, next) => {
    if (!req.user || !allwedRoles.includes(req.user.rol)) {
        return req.status(403).json({ error: 'no tienes permiso para realizar esta accion'})
    }
    next();
};

module.exports = checkRole; 