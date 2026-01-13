import mongoose, { Schema, Model, Document } from 'mongoose';

export interface IAvatarAttributes {
    color: string;
    height: number;
    build: number; // thickness/scale
    headSize: number;
    topColor: string;
    bottomColor: string;
}

export interface IAvatar extends Document {
    name: string;
    description: string;
    attributes: IAvatarAttributes;
    createdAt: Date;
}

const AvatarSchema = new Schema<IAvatar>({
    name: { type: String, required: true, default: 'My Avatar' },
    description: { type: String, required: true },
    attributes: {
        color: { type: String, default: '#ffccaa' },
        height: { type: Number, default: 1 },
        build: { type: Number, default: 1 },
        headSize: { type: Number, default: 1 },
        topColor: { type: String, default: '#4444ff' },
        bottomColor: { type: String, default: '#222222' }
    },
    createdAt: { type: Date, default: Date.now },
});

const Avatar: Model<IAvatar> = mongoose.models.Avatar || mongoose.model<IAvatar>('Avatar', AvatarSchema);

export default Avatar;
