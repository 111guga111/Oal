const jwt = require('jsonwebtoken');


// Middleware to protect routes and check for valid JWT token
const authMiddleware = (req, res, next) => {
    const token = req.cookies.token;

    try{
        // Verify token and extract user info
        const user = jwt.verify(token, process.env.JWT_SECRET);


        if (!user) {
            res.clearCookie("token");
            return res.status(401).json({ message: "User no longer exists" });
        }

        // Attach user info to request object for later use
        req.user = user;

        next();

    } catch (error) {
        
        // Clear the token cookie if it's invalid or expired
        res.clearCookie('token');

        res.status(401).json({
            message: "Invalid or expired token"
            
        });
    }
}

module.exports = authMiddleware;