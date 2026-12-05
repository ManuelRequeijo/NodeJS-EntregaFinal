import { authService } from '../services/auth.service.js';

export const authController = {
  login(req, res) {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'username y password son requeridos' });
    }

    const token = authService.login(username, password);
    if (!token) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    return res.status(200).json({ token, type: 'Bearer' });
  },
};
