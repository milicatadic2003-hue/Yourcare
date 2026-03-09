import { Schema, model, Document } from 'mongoose';


export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  dateOfBirth: Date;
  skinType: 'Masna' | 'Suva' | 'Kombinovana' | 'Normalna' | null;
  recommendations: Schema.Types.ObjectId[]; 
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  skinType: { 
    type: String, 
    enum: ['Masna', 'Suva', 'Kombinovana', 'Normalna', null], 
    default: null 
  },
  recommendations: [{ type: Schema.Types.ObjectId, ref: 'Product' }]
}, { timestamps: true });

export const User = model<IUser>('User', userSchema);