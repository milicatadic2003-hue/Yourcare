import type { Request, Response } from 'express';
import { Product } from '../models/Product.js';

const calculateAge = (dobString: string): number => {
    const dob = new Date(dobString);
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }
    return age;
};

export const getSmartRecommendations = async (req: Request, res: Response) => {
    try {
        const { analysisKey, dateOfBirth } = req.query;

        let skinTypeQuery = "Normalna";
        let concernQuery = "Dehidratacija";

        if (analysisKey === 'sensitive') {
            skinTypeQuery = "Osetljiva";
            concernQuery = "Crvenilo";
        } else if (analysisKey === 'oily') {
            skinTypeQuery = "Masna";
            concernQuery = "Akne";
        } else if (analysisKey === 'dry') {
            skinTypeQuery = "Suva";
            concernQuery = "Dehidratacija";
        }

        let ageGroup = "18-25";
        if (dateOfBirth) {
            const age = calculateAge(dateOfBirth as string);
            if (age > 45) ageGroup = "46+";
            else if (age > 35) ageGroup = "36-45";
            else if (age > 25) ageGroup = "26-35";
        }

        let products = await Product.find({
            $and: [
                { 
                    $or: [
                        { suitableFor: skinTypeQuery }, 
                        { suitableFor: "Svi tipovi" },
                        { suitableFor: "Sve tipove" } 
                    ] 
                },
                { concern: { $in: [concernQuery] } },
                { ageRange: ageGroup }
            ]
        });

        if (products.length === 0) {
            products = await Product.find({});
        }

        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Greška na serveru pri pronalaženju proizvoda." });
    }
};

export const getProducts = async (req: Request, res: Response) => {
    try {
        const { category, suitableFor } = req.query;
        let query: any = {};

        if (category) query.category = category;
        if (suitableFor) query.suitableFor = suitableFor;

        const products = await Product.find(query);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: "Greška pri dobavljanju proizvoda" });
    }
};

export const getProductById = async (req: Request, res: Response) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: "Proizvod nije pronađen" });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: "Greška pri dobavljanju detalja proizvoda" });
    }
};