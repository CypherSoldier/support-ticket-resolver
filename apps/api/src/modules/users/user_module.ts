import mongoose, { Schema } from 'mongoose';
import type { User } from './user.types.js';

const userSchema = new Schema<User>({
    displayName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, required: true },
});

export const UserModel = mongoose.model<User>('User', userSchema);