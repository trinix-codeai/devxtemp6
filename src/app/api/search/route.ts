import { NextResponse } from 'next/server';
import { buses } from '@/mock-data/buses';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const date = searchParams.get('date'); // Mocking date filter for now

    let results = [...buses];

    // Simple mock filtering
    if (from) {
        results = results.filter(bus => bus.fromLocationId === from);
    }
    if (to) {
        results = results.filter(bus => bus.toLocationId === to);
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json(results);
}
