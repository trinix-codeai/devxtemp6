export interface BusSeat {
    id: string;
    number: string;
    isBooked: boolean;
    type: 'sleeper' | 'seater';
    price: number;
    isLadies: boolean;
}

export interface BusRoute {
    id: string;
    operatorName: string;
    busType: string; // 'A/C Sleeper (2+1)', 'Non A/C Seater (2+2)', 'Volvo Multi-Axle A/C Sleeper'
    rating: number;
    totalReviews: number;
    departureTime: string; // ISO string 
    arrivalTime: string;   // ISO string
    duration: string;
    fromLocationId: string;
    toLocationId: string;
    priceStart: number;
    availableSeats: number;
    amenities: string[]; // 'wifi', 'charging_point', 'blanket', 'water_bottle', 'reading_light', 'cctv'
    seats: BusSeat[];
}

// Generate some dummy seats for a bus
const generateSeats = (basePrice: number, total: number = 30): BusSeat[] => {
    const seats: BusSeat[] = [];
    for (let i = 1; i <= total; i++) {
        const isSleeper = i % 2 === 0;
        const isBooked = Math.random() > 0.7; // 30% booked
        const isLadies = Math.random() > 0.9;

        seats.push({
            id: `seat-${i}`,
            number: `${isSleeper ? 'L' : 'U'}${i}`,
            isBooked,
            type: isSleeper ? 'sleeper' : 'seater',
            price: isSleeper ? basePrice + 300 : basePrice,
            isLadies
        });
    }
    return seats;
};

// Start Date for mocks (e.g. today or next week)
const today = new Date();
today.setHours(18, 0, 0, 0); // 6 PM today

const tmrw = new Date(today);
tmrw.setDate(today.getDate() + 1);
tmrw.setHours(8, 30, 0, 0); // 8:30 AM tmrw

export const buses: BusRoute[] = [
    {
        id: 'bus_krishna_del_har',
        operatorName: 'Krishna Travels',
        busType: 'Volvo Multi-Axle A/C Sleeper',
        rating: 4.5,
        totalReviews: 128,
        departureTime: new Date(today.setHours(21, 0, 0, 0)).toISOString(),
        arrivalTime: new Date(tmrw.setHours(4, 30, 0, 0)).toISOString(),
        duration: '07h 30m',
        fromLocationId: 'loc_delhi',
        toLocationId: 'loc_haridwar',
        priceStart: 850,
        availableSeats: 22,
        amenities: ['wifi', 'charging_point', 'water_bottle', 'blanket'],
        seats: generateSeats(850, 40)
    },
    {
        id: 'bus_shiv_del_har',
        operatorName: 'Shiv Ganga Travels',
        busType: 'Non A/C Seater (2+2)',
        rating: 3.8,
        totalReviews: 56,
        departureTime: new Date(today.setHours(22, 30, 0, 0)).toISOString(),
        arrivalTime: new Date(tmrw.setHours(6, 0, 0, 0)).toISOString(),
        duration: '07h 30m',
        fromLocationId: 'loc_delhi',
        toLocationId: 'loc_haridwar',
        priceStart: 450,
        availableSeats: 40,
        amenities: ['charging_point'],
        seats: generateSeats(450, 50)
    },
    {
        id: 'bus_om_bang_tiru',
        operatorName: 'Om Sai Travels',
        busType: 'A/C Sleeper (2+1)',
        rating: 4.8,
        totalReviews: 342,
        departureTime: new Date(today.setHours(23, 15, 0, 0)).toISOString(),
        arrivalTime: new Date(tmrw.setHours(6, 45, 0, 0)).toISOString(),
        duration: '07h 30m',
        fromLocationId: 'loc_bangalore',
        toLocationId: 'loc_tirupati',
        priceStart: 1200,
        availableSeats: 15,
        amenities: ['wifi', 'charging_point', 'water_bottle', 'reading_light', 'tracking'],
        seats: generateSeats(1200, 30)
    },
    {
        id: 'bus_shree_mum_shirdi',
        operatorName: 'Shree Sai Tours',
        busType: 'Volvo A/C Semi-Sleeper',
        rating: 4.6,
        totalReviews: 210,
        departureTime: new Date(today.setHours(6, 0, 0, 0)).toISOString(),
        arrivalTime: new Date(today.setHours(13, 0, 0, 0)).toISOString(),
        duration: '07h 00m',
        fromLocationId: 'loc_mumbai',
        toLocationId: 'loc_shirdi',
        priceStart: 950,
        availableSeats: 25,
        amenities: ['wifi', 'water_bottle', 'charging_point'],
        seats: generateSeats(950, 40)
    }
];
