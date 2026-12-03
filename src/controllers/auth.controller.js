import * as authService from "../services/auth.service.js";

export const login = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "Email y contraseña son requeridos" });
    }

    try {
        const token = await authService.login(email, password);

        if (!token) {
            return res.status(401).json({ error: "Credenciales inválidas" });
        }

        res.json({ token: `Bearer ${token}` });
    }
    catch (error) {
        res.status(500).json({ error: "Error al iniciar sesión" });
    }
}

