import { NextResponse } from 'next/server';
import { packages } from '@/mock-data/packages';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));

    if (id) {
        const pkg = packages.find(p => p.id === id);
        if (!pkg) {
            return NextResponse.json({ error: 'Package not found' }, { status: 404 });
        }
        return NextResponse.json(pkg);
    }

    return NextResponse.json(packages);
}
