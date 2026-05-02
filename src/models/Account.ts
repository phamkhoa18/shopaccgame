import mongoose, { Schema, Document } from 'mongoose';

export interface IAccount extends Document {
  msCode: string;
  category: mongoose.Types.ObjectId;
  images: string[];
  tags: { label: string; color: string }[];
  price: number;
  priceATM: number;
  description: string;
  details: Map<string, string>;
  status: 'available' | 'sold' | 'reserved';
  accountData: string; // The credentials (e.g. username/pass) given to the buyer
  createdAt: Date;
  updatedAt: Date;
}

const AccountSchema = new Schema<IAccount>(
  {
    msCode: { type: String, required: true, unique: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    images: [{ type: String }],
    tags: [
      {
        label: { type: String, required: true },
        color: { type: String, required: true },
      },
    ],
    price: { type: Number, required: true },
    priceATM: { type: Number, required: true },
    description: { type: String, default: '' },
    details: { type: Map, of: String, default: {} },
    status: { type: String, enum: ['available', 'sold', 'reserved'], default: 'available' },
    accountData: { type: String, required: true },
  },
  { timestamps: true }
);

export const Account = mongoose.models.Account || mongoose.model<IAccount>('Account', AccountSchema);
