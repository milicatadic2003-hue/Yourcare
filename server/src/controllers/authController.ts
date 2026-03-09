import type { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Product } from '../models/Product.js';
import type { AuthRequest } from '../middleware/authMiddleware.js';

export const register = async (req: Request, res: Response) => {
    try {
        const { name, email, password, skinType, dateOfBirth } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: "Korisnik sa ovom email adresom već postoji" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashPassword,
            dateOfBirth,
            skinType: skinType || 'Normalna'
        });

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET || 'tajna_sifra',
            { expiresIn: '1d' }
        );

        res.status(201).json({
            token,
            user: { 
                name: user.name, 
                email: user.email, 
                skinType: user.skinType,
                dateOfBirth: user.dateOfBirth
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Greška na serveru pri registraciji" });
    }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Korisnik ne postoji" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Pogrešna lozinka" });

    const token = jwt.sign(
      { id: user._id }, 
      process.env.JWT_SECRET || 'tajna_sifra', 
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: { 
        name: user.name, 
        skinType: user.skinType,
        dateOfBirth: user.dateOfBirth 
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Greška pri logovanju" });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
    try {
        if (!req.user?.id) {
            return res.status(401).json({ message: "Niste autorizovani" });
        }

        const user = await User.findById(req.user.id).select('-password');
        if (!user) return res.status(404).json({ message: "Korisnik nije pronađen" });

        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: "Greška na serveru" });
    }
};

export const updateSkinType = async (req: AuthRequest, res: Response) => {
    try {
        const { skinType } = req.body;
        const user = await User.findByIdAndUpdate(
            req.user?.id, 
            { skinType }, 
            { new: true }
        ).select('-password');

        if (!user) return res.status(404).json({ message: "Korisnik nije pronađen" });

        res.json({ message: "Tip kože uspešno ažuriran", user });
    } catch (error) {
        res.status(500).json({ message: "Greška pri ažuriranju tipa kože" });
    }
};

export const getRecommendations = async (req: AuthRequest, res: Response) => {
    try {
        const user = await User.findById(req.user?.id);
        
        if (!user) {
            return res.status(404).json({ message: "Korisnik nije pronađen" });
        }

        const recommendations = await Product.find({ 
            suitableFor: user.skinType 
        }).sort({ timeOfDay: 1 });

        res.json({
            userName: user.name,
            skinType: user.skinType,
            count: recommendations.length,
            recommendations: recommendations
        });

    } catch (error) {
        console.error("Greska u getRecommendations:", error);
        res.status(500).json({ message: "Greška pri generisanju preporuka." });
    }
};