export interface PackageItinerary {
    day: number;
    title: string;
    description: string;
}

export interface YatraPackage {
    id: string;
    title: string;
    shortDescription: string;
    durationDays: number;
    durationNights: number;
    pricePerPerson: number;
    rating: number;
    totalReviews: number;
    image: string;
    locationsCovered: string[];
    inclusions: string[]; // 'hotel', 'meals', 'transport', 'guide', 'darshan'
    itinerary: PackageItinerary[];
}

export const packages: YatraPackage[] = [
    {
        id: 'pkg_chardham',
        title: 'Complete Char Dham Yatra',
        shortDescription: 'The ultimate spiritual journey covering Yamunotri, Gangotri, Kedarnath, and Badrinath.',
        durationDays: 10,
        durationNights: 9,
        pricePerPerson: 24999,
        rating: 4.8,
        totalReviews: 1240,
        image: '/images/packages/kedarnath.png', // Generated image for Char Dham
        locationsCovered: ['Haridwar', 'Barkot', 'Yamunotri', 'Uttarkashi', 'Gangotri', 'Guptkashi', 'Kedarnath', 'Badrinath'],
        inclusions: ['hotel', 'meals', 'transport', 'guide'],
        itinerary: [
            { day: 1, title: 'Arrival in Haridwar', description: 'Arrive in Haridwar. Evening Ganga Aarti at Har Ki Pauri.' },
            { day: 2, title: 'Haridwar to Barkot', description: 'Drive to Barkot via Mussoorie. Overnight stay.' },
            { day: 3, title: 'Yamunotri Darshan', description: 'Trek to Yamunotri. Holy dip in Yamuna river.' },
            { day: 4, title: 'Barkot to Uttarkashi', description: 'Drive to Uttarkashi. Visit Vishwanath Temple.' },
            { day: 5, title: 'Gangotri Darshan', description: 'Drive to Gangotri and offer prayers. Return to Uttarkashi.' },
            { day: 6, title: 'Uttarkashi to Guptkashi', description: 'Long drive to Guptkashi. Evening at leisure.' },
            { day: 7, title: 'Kedarnath Darshan', description: 'Trek to Kedarnath. Attend evening Aarti. Stay near temple.' },
            { day: 8, title: 'Kedarnath to Badrinath', description: 'Descend to Sonprayag, drive to Badrinath via Joshimath.' },
            { day: 9, title: 'Badrinath Darshan', description: 'Morning Darshan at Badrinath. Drive to Rudraprayag.' },
            { day: 10, title: 'Return to Haridwar', description: 'Drive back to Haridwar. Tour concludes.' }
        ]
    },
    {
        id: 'pkg_kashi_ayodhya',
        title: 'Kashi Vishwanath & Ayodhya Tour',
        shortDescription: 'Experience the divine aura of Varanasi and the birthplace of Lord Rama.',
        durationDays: 4,
        durationNights: 3,
        pricePerPerson: 12500,
        rating: 4.9,
        totalReviews: 856,
        image: '/images/packages/varanasi.png', // Generated image for Varanasi ghats
        locationsCovered: ['Varanasi', 'Ayodhya', 'Prayagraj'],
        inclusions: ['hotel', 'meals', 'transport', 'guide', 'darshan'],
        itinerary: [
            { day: 1, title: 'Arrival in Varanasi', description: 'Check-in. Evening attend the grand Ganga Aarti at Dashashwamedh Ghat.' },
            { day: 2, title: 'Kashi Darshan & Sarnath', description: 'Early morning boat ride. Kashi Vishwanath Darshan. Afternoon visit to Sarnath.' },
            { day: 3, title: 'Ayodhya Darshan', description: 'Drive to Ayodhya. Visit Ram Janmabhoomi, Hanuman Garhi, and Kanak Bhawan.' },
            { day: 4, title: 'Triveni Sangam', description: 'Drive to Prayagraj. Holy dip at Triveni Sangam. Departure.' }
        ]
    },
    {
        id: 'pkg_tirupati_special',
        title: 'Tirupati Balaji VIP Darshan',
        shortDescription: 'Hassle-free weekend trip from Bangalore with guaranteed VIP Darshan.',
        durationDays: 2,
        durationNights: 1,
        pricePerPerson: 4500,
        rating: 4.7,
        totalReviews: 2100,
        image: '/images/packages/tirupati.png', // Generated image for South Indian temple
        locationsCovered: ['Bangalore', 'Tirupati', 'Tirumala'],
        inclusions: ['transport', 'darshan', 'meals'],
        itinerary: [
            { day: 1, title: 'Bangalore to Tirupati', description: 'Night departure from Bangalore by premium AC Sleeper bus.' },
            { day: 2, title: 'VIP Darshan & Return', description: 'Morning arrival, fresh-up. Proceed for VIP Darshan. Evening return to Bangalore.' }
        ]
    }
];
