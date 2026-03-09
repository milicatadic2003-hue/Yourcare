import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';

export interface AuthRequest extends Request {
    user?: {
        id: string;
    };
}

interface DecodedToken {
    id: string;
    iat: number;
    exp: number;
}

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
    let token: string | undefined;

    if (req.headers.authorization?.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ message: 'Niste autorizovani, nedostaje token' });
    }

    try {
        const secret: string = process.env.JWT_SECRET || 'tajna_sifra';
        const decoded = jwt.verify(token, secret) as DecodedToken;

        req.user = { id: decoded.id };
        
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Niste autorizovani, token nije ispravan' });
    }
};