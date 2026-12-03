import jwt from "jsonwebtoken";

export const login = async (email, password) => {
    if (email !== process.env.AUTH_EMAIL || password !== process.env.AUTH_PASSWORD) {
        return null;
    }

    const payload = { email };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    return token;
}
