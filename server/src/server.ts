import express from 'express';
import type { Application } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js'; 
import { seedProducts } from './seed.js';
import productRoutes from './routes/productRoutes.js'
import basketRoutes from './routes/basketRoute.js';
dotenv.config();

const startServer = async () => {
    try {
        await connectDB(); // Povezivanje baze 
        
        await seedProducts(); 

        const app: Application = express();

        app.use(cors({
            origin: 'http://localhost:3000',
            credentials: true,               
            methods: ['GET', 'POST', 'PUT', 'DELETE']
        }));

        app.use(express.json());
        app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/basket', basketRoutes);
        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`
  ******************************************
     Server je pokrenut na portu: ${PORT}
     Lokalni link: http://localhost:${PORT}
     Frontend pristup: http://localhost:3000
  ******************************************
            `);
        });
    } catch (error) {
        console.error(" Greška pri pokretanju servera:", error);
    }
};

startServer();