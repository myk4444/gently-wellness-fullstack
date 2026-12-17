/* ============================================================
   GENTLY WELLNESS APP
   Authentication Middleware
   ============================================================ */

import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication required."
        });
    }

    const token = authHeader.slice(7).trim();

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        if (
            typeof decoded.userId !== "string" ||
            !/^[a-f0-9]{24}$/i.test(decoded.userId)
        ) {
            return res.status(401).json({
                message: "Invalid token."
            });
        }

        req.userId = decoded.userId;

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

export default authMiddleware;