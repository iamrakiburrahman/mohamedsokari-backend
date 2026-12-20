import { Schema, model } from 'mongoose';
import { ISupport } from './support.interface';

const settingsSchema = new Schema<ISupport>(
     {
          email: {
               type: String,
               default: '',
          },
          phone: {
               type: String,
               default: '',
          },
     },
     { timestamps: true },
);

// Create the model
const Support = model<ISupport>('Support', settingsSchema);

export default Support;
