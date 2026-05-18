const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        console.log("authheader.....", authHeader);

        if (!authHeader) {
            return res.status(401).json({
                message: "Token missing"
            });
        }

        const token = authHeader.includes(" ") ? authHeader.split(" ")[1] : authHeader;
        console.log("token.....", token);

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        console.log("decoded.....", decoded);
        req.user = decoded;

        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid token"
        });
    }
};