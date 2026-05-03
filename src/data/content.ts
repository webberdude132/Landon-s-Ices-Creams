export interface Flavor {
  id: string;
  name: string;
  description: string;
  category: 'Classic' | 'Seasonal' | 'Non-Dairy' | 'Water Ice';
  image: string;
  isFavorite?: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export const FLAVORS: Flavor[] = [
  {
    id: 'charles-street-crunch',
    name: 'Charles Street Crunch',
    description: 'A La Plata favorite! Toffee-infused base with chocolate-covered pretzels and a caramel swirl.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1563805042-7684c849a135?q=80&w=800&auto=format&fit=crop',
    isFavorite: true,
  },
  {
    id: 'old-bay-caramel',
    name: 'OLD BAY Caramel',
    description: 'A Southern Maryland tribute. Sweet and salty caramel base with a hint of Maryland’s favorite seasoning.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=800&auto=format&fit=crop',
    isFavorite: true,
  },
  {
    id: 'honey-lavender',
    name: 'Honey Lavender',
    description: 'Delicate floral notes of locally sourced lavender perfectly balanced with sweet honey.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'banana-pudding',
    name: 'Banana Pudding',
    description: 'Creamy banana base with chunks of wafer cookies and a marshmallow ripple.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop',
    isFavorite: true,
  },
  {
    id: 'red-velvet-cake-batter',
    name: 'Red Velvet Cake Batter',
    description: 'Rich red velvet cake batter flavored ice cream with a cream cheese swirl.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'snickerdoodle',
    name: 'Snickerdoodle',
    description: 'Warm cinnamon spice blended with buttery cookie dough chunks.',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'honey-vanilla-nd',
    name: 'Honey Vanilla (Non-Dairy)',
    description: 'A creamy dairy-free alternative made with coconut milk and wildflower honey.',
    category: 'Non-Dairy',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'strawberry-banana-wi',
    name: 'Strawberry Banana',
    description: 'Refreshing water ice made with real fruit puree.',
    category: 'Water Ice',
    image: 'https://images.unsplash.com/photo-1505394033323-4246bd44d4d5?q=80&w=800&auto=format&fit=crop',
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Sarah M.',
    rating: 5,
    text: "Would definitely pick over Sweet Frog or Coldstone!! Had the Cake Batter and my friend got the mint Chocolate Chip. Both were the best we've ever had!!!",
    date: 'March 2024'
  },
  {
    id: '2',
    name: 'David L.',
    rating: 5,
    text: "This is the cutest place ever. Such a hidden jewel here in La Plata. The staff is welcoming and the ice cream is truly premium.",
    date: 'February 2024'
  },
  {
    id: '3',
    name: 'Emily R.',
    rating: 5,
    text: "The BEST ice cream I’ve ever had. You can taste the quality in every scoop. Landon’s has gained a lifelong customer.",
    date: 'January 2024'
  }
];

export const STORE_INFO = {
  address: '505 Charles Street, La Plata, MD 20646',
  phone: '(301) 304-3038',
  hours: [
    { day: 'Monday', time: '3:00 PM - 9:00 PM' },
    { day: 'Tuesday - Sunday', time: '12:00 PM - 9:00 PM' }
  ],
  orderUrl: 'https://my-site-105353.square.site/',
};
