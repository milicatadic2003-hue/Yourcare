import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    suitableFor: [{ type: String }],
ageRange: {
    type: [String],
    validate: {
        validator: function(v: string[]) {
            return v.every(val => val.includes('-') || val.includes('+'));
        },
        message: "Format mora biti 'min-max' ili 'min+'"
    }
},    concern: [{ type: String }], 
    description: String,
    detail: String,
    steps: String,
    imageUrl: String,
    price: Number,
    availableIn: [{ type: String }],
    timeOfDay: { type: String, enum: ['Jutro', 'Veče', 'Oba'] }
});

export const Product = mongoose.model('Product', productSchema); 