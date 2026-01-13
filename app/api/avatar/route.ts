import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Avatar from '@/lib/models/Avatar';

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();

        // Create new avatar
        const avatar = await Avatar.create(body);

        return NextResponse.json({ success: true, data: avatar }, { status: 201 });
    } catch (error) {
        console.error('Save error:', error);
        return NextResponse.json({ success: false, error: 'Failed to save avatar' }, { status: 500 });
    }
}

export async function GET() {
    try {
        await dbConnect();
        // Return last created avatar for demo purposes, or list
        const avatars = await Avatar.find({}).sort({ createdAt: -1 }).limit(10);
        return NextResponse.json({ success: true, data: avatars });
    } catch (error) {
        return NextResponse.json({ success: false, error: 'Failed to fetch avatars' }, { status: 500 });
    }
}
