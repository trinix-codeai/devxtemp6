export interface Location {
    id: string;
    name: string;
    state: string;
    type: 'city' | 'temple';
    image?: string;
    description?: string;
    popular?: boolean;
}

export const locations: Location[] = [
    {
        id: 'loc_delhi',
        name: 'Delhi',
        state: 'Delhi',
        type: 'city',
        popular: true,
    },
    {
        id: 'loc_haridwar',
        name: 'Haridwar',
        state: 'Uttarakhand',
        type: 'city',
        popular: true,
    },
    {
        id: 'loc_rishikesh',
        name: 'Rishikesh',
        state: 'Uttarakhand',
        type: 'city',
        popular: true,
    },
    {
        id: 'loc_kedarnath',
        name: 'Kedarnath Temple',
        state: 'Uttarakhand',
        type: 'temple',
        popular: true,
    },
    {
        id: 'loc_badrinath',
        name: 'Badrinath Temple',
        state: 'Uttarakhand',
        type: 'temple',
        popular: true,
    },
    {
        id: 'loc_varanasi',
        name: 'Varanasi',
        state: 'Uttar Pradesh',
        type: 'city',
        popular: true,
    },
    {
        id: 'loc_kashi',
        name: 'Kashi Vishwanath Temple',
        state: 'Uttar Pradesh',
        type: 'temple',
        popular: true,
    },
    {
        id: 'loc_ayodhya',
        name: 'Ayodhya',
        state: 'Uttar Pradesh',
        type: 'city',
        popular: true,
    },
    {
        id: 'loc_tirupati',
        name: 'Tirupati',
        state: 'Andhra Pradesh',
        type: 'city',
        popular: true,
    },
    {
        id: 'loc_balaji',
        name: 'Tirumala Venkateswara Temple',
        state: 'Andhra Pradesh',
        type: 'temple',
        popular: true,
    },
    {
        id: 'loc_mumbai',
        name: 'Mumbai',
        state: 'Maharashtra',
        type: 'city',
    },
    {
        id: 'loc_shirdi',
        name: 'Shirdi',
        state: 'Maharashtra',
        type: 'city',
        popular: true,
    },
    {
        id: 'loc_bangalore',
        name: 'Bangalore',
        state: 'Karnataka',
        type: 'city',
    },
    {
        id: 'loc_chennai',
        name: 'Chennai',
        state: 'Tamil Nadu',
        type: 'city',
    },
    {
        id: 'loc_madurai',
        name: 'Madurai',
        state: 'Tamil Nadu',
        type: 'city',
    },
    {
        id: 'loc_meenakshi',
        name: 'Meenakshi Amman Temple',
        state: 'Tamil Nadu',
        type: 'temple',
    },
    {
        id: 'loc_katra',
        name: 'Katra',
        state: 'Jammu and Kashmir',
        type: 'city',
    },
    {
        id: 'loc_vaishnodevi',
        name: 'Vaishno Devi Temple',
        state: 'Jammu and Kashmir',
        type: 'temple',
        popular: true,
    },
];
