import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;   // "Bearer eyJ..."

    // 1. Sin header → 401
    if (!authHeader) {
        return res.status(401).json({ error: "Token no proporcionado" });
    }

    // 2. Separar "Bearer" del token
    const token = authHeader.split(" ")[1];

    // 3. Verificar el token
    jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
        if (error) {
            return res.status(403).json({ error: "Token inválido o expirado" });
        }
        req.user = decoded;     // guarda los datos del user
        next();               // todo OK → sigue al controller
    });
};