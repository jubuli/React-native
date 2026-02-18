import { ImageSourcePropType } from "react-native";


export const FORECAST_DATA = [
    { id: '1', day: 'Wednesday, 05 June', condition: 'Sunny, Cloudy', humidity: '65%', temp: '32°', image: require('@/assets/images/cloudicon.png') },
    { id: '2', day: 'Tuesday, 04 June', condition: 'Sunny, Cloudy', humidity: '65%', temp: '31°', image: require('@/assets/images/cloudicon2.png') },
    { id: '3', day: 'Monday, 03 June', condition: 'Sunny, Cloudy', humidity: '65%', temp: '29°', image: require('@/assets/images/cloudicon3.png') },
    { id: '4', day: 'Sunday, 02 June', condition: 'Sunny, Cloudy', humidity: '65%', temp: '30°', image: require('@/assets/images/cloudicon4.png') },
];


export const MENU_ITEMS = [
    { id: 1, title: 'Crop Manuals', image: require('@/assets/images/image 127.png') },
    { id: 2, title: 'Crop Diseases', image: require('@/assets/images/image 129.png') },
    { id: 3, title: 'Sell Crop', image: require('@/assets/images/image 131.png') },
    { id: 4, title: 'Profile', image: require('@/assets/images/image 130.png') },
];

export type CardData = {
    id: string;
    image: ImageSourcePropType;
    date: string;
    description: string;
};


export const CARD_DATA: CardData[] = [
    {
        id: '1',
        image: require('@/assets/images/Asset (1).png'),
        date: '03 June, 2024',
        description: 'Comprehensive guide to sustainable farming practices.',
    },
    {
        id: '2',
        image: require('@/assets/images/flat-illustration-business-people-work-600nw-2535145075 (1).webp'),
        date: '28 May, 2024',
        description: 'New manual on efficient irrigation techniques.',
    },
    {
        id: '3',
        image: require('@/assets/images/diverse-people-together-concept-united-260nw-2469119995.webp'),
        date: '20 May, 2024',
        description: 'Understanding crop diseases and prevention methods.',
    },
    {
        id: '4',
        image: require('@/assets/images/together-human-hands-holding-colorful-letters-photo.jpg'),
        date: '15 May, 2024',
        description: 'Market trends and selling strategies for farmers.',
    },
    {
        id: '5',
        image: require('@/assets/images/image 130.png'),
        date: '10 May, 2024',
        description: 'Advanced soil health monitoring tools guide.',
    },
];

export const ONBOARDING_DATA = [
    {
        id: '1',
        title: 'Welcome to Weather App!',
        detail: "India's most reliable aquaculture app.",
        icon: 'fish',
        buttonText: 'Next',
    },
    {
        id: '2',
        title: 'Welcome to Weather App!',
        detail: 'Providing Appropriate Advisory Services',
        icon: 'dharmachakra',
        buttonText: 'Next',
    },
    {
        id: '3',
        title: 'Welcome to Weather App!',
        detail: 'Reinventing Market Structure with Sustainable Solutions',
        icon: 'factory',
        buttonText: 'Get Started',
    },
];
