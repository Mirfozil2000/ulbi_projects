module.exports = function (roles) {
    return function (req, res, next) {
        if (req.method === 'OPTIONS') {
            next()
        }
        try {
            const token = req.headers.authorization.split('');
            if (!token) {
                return res.status(403).json({ message: 'User not authorized' })
            }
            const { roles: userRoles } = jwt.verify(token, secret)
            let hasRole = false
            userRoles.forEach(role => {
                if (roles.includes(role)) {
                    hasRole = true
                }
            })
            if (!hasRole) {
                return res.status(403).json({ message: 'User not authorized' })
            }
            next()
        } catch (e) {
            console.log(e)
            return res.status(403).json({ message: 'User not authorized' })
        }
    }
}