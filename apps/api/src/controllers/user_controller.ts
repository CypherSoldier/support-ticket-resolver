import type { Request, Response } from 'express';
import { users } from '../utils/fake_db.js';

const jwt = require('jsonwebtoken');

interface LoginBody {
    email?: string;
    password?: string;
}

export const loginAdmin = async (req: Request<object, object, LoginBody>, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = users.find((u) => u.email === email && u.password === password);

        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const payload = {
            displayName: user.displayName,
            email: user.email,
            role: user.role,
        }

        if (user) {
            const token = jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: '1h' });
            return res.status(200).json({ token });
        } else {
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};