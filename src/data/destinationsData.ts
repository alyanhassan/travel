import { Destination, RegionType, CategoryType } from '../types';

// Curated high quality Unsplash travel images mapped by keywords
const DESTINATION_IMAGES: Record<string, { main: string; gallery: string[] }> = {
  bali: {
    main: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=800&q=80',
    ]
  },
  kyoto: {
    main: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1578637387939-43c525550085?auto=format&fit=crop&w=800&q=80',
    ]
  },
  amalfi: {
    main: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=800&q=80',
    ]
  },
  reykjavik: {
    main: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1529963183134-61a90db47eaf?auto=format&fit=crop&w=800&q=80',
    ]
  },
  capetown: {
    main: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80',
    ]
  },
  banff: {
    main: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    ]
  },
  santorini: {
    main: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    ]
  },
  patagonia: {
    main: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    ]
  },
  oahu: {
    main: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    ]
  },
  marrakesh: {
    main: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    ]
  },
  zurich: {
    main: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    ]
  },
  queenstown: {
    main: 'https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
    ]
  }
};

const DEFAULT_IMAGES = [
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1200&q=80',
];

// Definition list of 100 destinations across all categories and regions
const RAW_DESTINATIONS: Array<{
  name: string;
  country: string;
  region: RegionType;
  category: CategoryType;
  avgDailyCost: number;
  lat: number;
  lng: number;
  key: string;
}> = [
  { name: 'Ubud & Seminyak', country: 'Indonesia', region: 'Asia', category: 'Cultural', avgDailyCost: 85, lat: -8.5069, lng: 115.2625, key: 'bali' },
  { name: 'Kyoto', country: 'Japan', region: 'Asia', category: 'Cultural', avgDailyCost: 140, lat: 35.0116, lng: 135.7681, key: 'kyoto' },
  { name: 'Amalfi Coast', country: 'Italy', region: 'Europe', category: 'Luxury', avgDailyCost: 260, lat: 40.6333, lng: 14.6029, key: 'amalfi' },
  { name: 'Reykjavik & South Coast', country: 'Iceland', region: 'Europe', category: 'Adventure', avgDailyCost: 210, lat: 64.1466, lng: -21.9426, key: 'reykjavik' },
  { name: 'Cape Town', country: 'South Africa', region: 'Africa', category: 'Nature', avgDailyCost: 110, lat: -33.9249, lng: 18.4241, key: 'capetown' },
  { name: 'Banff National Park', country: 'Canada', region: 'North America', category: 'Nature', avgDailyCost: 175, lat: 51.1784, lng: -115.5708, key: 'banff' },
  { name: 'Santorini', country: 'Greece', region: 'Europe', category: 'Beach', avgDailyCost: 220, lat: 36.3932, lng: 25.4615, key: 'santorini' },
  { name: 'Torres del Paine', country: 'Chile', region: 'South America', category: 'Adventure', avgDailyCost: 155, lat: -51.2532, lng: -72.8831, key: 'patagonia' },
  { name: 'Oahu & North Shore', country: 'United States', region: 'North America', category: 'Beach', avgDailyCost: 240, lat: 21.4389, lng: -158.0001, key: 'oahu' },
  { name: 'Marrakesh Medina', country: 'Morocco', region: 'Africa', category: 'Cultural', avgDailyCost: 90, lat: 31.6295, lng: -7.9811, key: 'marrakesh' },
  { name: 'Zurich & Swiss Alps', country: 'Switzerland', region: 'Europe', category: 'Luxury', avgDailyCost: 310, lat: 47.3769, lng: 8.5417, key: 'zurich' },
  { name: 'Queenstown', country: 'New Zealand', region: 'Oceania', category: 'Adventure', avgDailyCost: 185, lat: -45.0312, lng: 168.6626, key: 'queenstown' },
  
  // Additional destinations to reach 100
  { name: 'Cusco & Machu Picchu', country: 'Peru', region: 'South America', category: 'Adventure', avgDailyCost: 95, lat: -13.532, lng: -71.9675, key: 'cusco' },
  { name: 'Barcelona', country: 'Spain', region: 'Europe', category: 'Cultural', avgDailyCost: 150, lat: 41.3851, lng: 2.1734, key: 'barcelona' },
  { name: 'Maui', country: 'United States', region: 'North America', category: 'Beach', avgDailyCost: 280, lat: 20.7984, lng: -156.3319, key: 'maui' },
  { name: 'Cairo & Giza', country: 'Egypt', region: 'Middle East', category: 'Cultural', avgDailyCost: 70, lat: 30.0444, lng: 31.2357, key: 'cairo' },
  { name: 'Petra & Wadi Rum', country: 'Jordan', region: 'Middle East', category: 'Adventure', avgDailyCost: 130, lat: 30.3285, lng: 35.4444, key: 'petra' },
  { name: 'Lisbon', country: 'Portugal', region: 'Europe', category: 'Solo Travel', avgDailyCost: 115, lat: 38.7223, lng: -9.1393, key: 'lisbon' },
  { name: 'Vancouver', country: 'Canada', region: 'North America', category: 'Nature', avgDailyCost: 180, lat: 49.2827, lng: -123.1207, key: 'vancouver' },
  { name: 'Phuket & Phi Phi', country: 'Thailand', region: 'Asia', category: 'Beach', avgDailyCost: 75, lat: 7.8804, lng: 98.3923, key: 'phuket' },
  { name: 'Dubrovnik Old Town', country: 'Croatia', region: 'Europe', category: 'Cultural', avgDailyCost: 165, lat: 42.6507, lng: 18.0944, key: 'dubrovnik' },
  { name: 'Tromsø Arctic', country: 'Norway', region: 'Europe', category: 'Nature', avgDailyCost: 230, lat: 69.6492, lng: 18.9553, key: 'tromso' },
  { name: 'Manuel Antonio', country: 'Costa Rica', region: 'South America', category: 'Nature', avgDailyCost: 125, lat: 9.3918, lng: -84.1374, key: 'costarica' },
  { name: 'Interlaken', country: 'Switzerland', region: 'Europe', category: 'Adventure', avgDailyCost: 290, lat: 46.6863, lng: 7.8632, key: 'interlaken' },
  { name: 'Tulum Beach', country: 'Mexico', region: 'North America', category: 'Beach', avgDailyCost: 160, lat: 20.2114, lng: -87.4654, key: 'tulum' },
  { name: 'Siem Reap & Angkor', country: 'Cambodia', region: 'Asia', category: 'Cultural', avgDailyCost: 65, lat: 13.3671, lng: 103.8448, key: 'siemreap' },
  { name: 'Edinburgh', country: 'United Kingdom', region: 'Europe', category: 'Cultural', avgDailyCost: 155, lat: 55.9533, lng: -3.1883, key: 'edinburgh' },
  { name: 'Hanoi & Ha Long Bay', country: 'Vietnam', region: 'Asia', category: 'Solo Travel', avgDailyCost: 55, lat: 21.0285, lng: 105.8542, key: 'hanoi' },
  { name: 'Florence', country: 'Italy', region: 'Europe', category: 'Cultural', avgDailyCost: 185, lat: 43.7696, lng: 11.2558, key: 'florence' },
  { name: 'Galapagos Islands', country: 'Ecuador', region: 'South America', category: 'Nature', avgDailyCost: 320, lat: -0.9538, lng: -90.9656, key: 'galapagos' },
  { name: 'Serengeti Park', country: 'Tanzania', region: 'Africa', category: 'Nature', avgDailyCost: 350, lat: -2.3333, lng: 34.8333, key: 'serengeti' },
  { name: 'Tokyo Metropolis', country: 'Japan', region: 'Asia', category: 'Cultural', avgDailyCost: 170, lat: 35.6762, lng: 139.6503, key: 'tokyo' },
  { name: 'Bora Bora', country: 'French Polynesia', region: 'Oceania', category: 'Luxury', avgDailyCost: 550, lat: -16.5004, lng: -151.7415, key: 'borabora' },
  { name: 'Reykjavik Golden Circle', country: 'Iceland', region: 'Europe', category: 'Road Trips', avgDailyCost: 220, lat: 64.1266, lng: -21.8226, key: 'goldencircle' },
  { name: 'Sydney Harbour', country: 'Australia', region: 'Oceania', category: 'Family', avgDailyCost: 195, lat: -33.8688, lng: 151.2093, key: 'sydney' },
  { name: 'Nice & French Riviera', country: 'France', region: 'Europe', category: 'Luxury', avgDailyCost: 240, lat: 43.7102, lng: 7.2620, key: 'nice' },
  { name: 'Havana', country: 'Cuba', region: 'North America', category: 'Cultural', avgDailyCost: 80, lat: 23.1136, lng: -82.3666, key: 'havana' },
  { name: 'Prague', country: 'Czech Republic', region: 'Europe', category: 'Solo Travel', avgDailyCost: 105, lat: 50.0755, lng: 14.4378, key: 'prague' },
  { name: 'Zanzibar Archipelago', country: 'Tanzania', region: 'Africa', category: 'Beach', avgDailyCost: 120, lat: -6.1659, lng: 39.2026, key: 'zanzibar' },
  { name: 'Auckland & Waiheke', country: 'New Zealand', region: 'Oceania', category: 'Family', avgDailyCost: 175, lat: -36.8485, lng: 174.7633, key: 'auckland' },
  { name: 'Salzburg & Hallstatt', country: 'Austria', region: 'Europe', category: 'Road Trips', avgDailyCost: 165, lat: 47.8095, lng: 13.055, key: 'salzburg' },
  { name: 'Cartagena Old City', country: 'Colombia', region: 'South America', category: 'Cultural', avgDailyCost: 85, lat: 10.3932, lng: -75.4832, key: 'cartagena' },
  { name: 'Route 66 Coast to Coast', country: 'United States', region: 'North America', category: 'Road Trips', avgDailyCost: 140, lat: 35.1983, lng: -111.6513, key: 'route66' },
  { name: 'Jeju Island', country: 'South Korea', region: 'Asia', category: 'Nature', avgDailyCost: 110, lat: 33.4996, lng: 126.5312, key: 'jeju' },
  { name: 'Dubrovnik Coastline', country: 'Croatia', region: 'Europe', category: 'Road Trips', avgDailyCost: 160, lat: 42.6507, lng: 18.0944, key: 'croatiacoast' },
  { name: 'Lofoten Islands', country: 'Norway', region: 'Europe', category: 'Nature', avgDailyCost: 240, lat: 68.2333, lng: 14.5667, key: 'lofoten' },
  { name: 'Chiang Mai', country: 'Thailand', region: 'Asia', category: 'Solo Travel', avgDailyCost: 50, lat: 18.7883, lng: 98.9853, key: 'chiangmai' },
  { name: 'Mykonos', country: 'Greece', region: 'Europe', category: 'Beach', avgDailyCost: 270, lat: 37.4467, lng: 25.3289, key: 'mykonos' },
  { name: 'Copenhagen', country: 'Denmark', region: 'Europe', category: 'Family', avgDailyCost: 200, lat: 55.6761, lng: 12.5683, key: 'copenhagen' },
  { name: 'Capri Island', country: 'Italy', region: 'Europe', category: 'Luxury', avgDailyCost: 340, lat: 40.5507, lng: 14.2426, key: 'capri' },
  { name: 'Bariloche Lakes', country: 'Argentina', region: 'South America', category: 'Adventure', avgDailyCost: 100, lat: -41.1335, lng: -71.3103, key: 'bariloche' },
  { name: 'Oaxaca de Juarez', country: 'Mexico', region: 'North America', category: 'Cultural', avgDailyCost: 70, lat: 17.0732, lng: -96.7266, key: 'oaxaca' },
  { name: 'Seychelles', country: 'Seychelles', region: 'Africa', category: 'Luxury', avgDailyCost: 420, lat: -4.6796, lng: 55.492, key: 'seychelles' },
  { name: 'Atacama Desert', country: 'Chile', region: 'South America', category: 'Adventure', avgDailyCost: 140, lat: -23.8634, lng: -69.1328, key: 'atacama' },
  { name: 'Cappadocia', country: 'Turkey', region: 'Middle East', category: 'Adventure', avgDailyCost: 110, lat: 38.6431, lng: 34.8289, key: 'cappadocia' },
  { name: 'Bregenz & Lake Constance', country: 'Austria', region: 'Europe', category: 'Family', avgDailyCost: 150, lat: 47.5031, lng: 9.7471, key: 'lakeconstance' },
  { name: 'Luang Prabang', country: 'Laos', region: 'Asia', category: 'Solo Travel', avgDailyCost: 45, lat: 19.8833, lng: 102.1333, key: 'luangprabang' },
  { name: 'Ghent & Bruges', country: 'Belgium', region: 'Europe', category: 'Cultural', avgDailyCost: 140, lat: 51.0543, lng: 3.7174, key: 'bruges' },
  { name: 'St. Lucia', country: 'Saint Lucia', region: 'North America', category: 'Beach', avgDailyCost: 290, lat: 13.9094, lng: -60.9789, key: 'stlucia' },
  { name: 'Kruger National Park', country: 'South Africa', region: 'Africa', category: 'Nature', avgDailyCost: 210, lat: -23.9884, lng: 31.5547, key: 'kruger' },
  { name: 'Seville', country: 'Spain', region: 'Europe', category: 'Cultural', avgDailyCost: 125, lat: 37.3891, lng: -5.9845, key: 'seville' },
  { name: 'Mont Saint-Michel', country: 'France', region: 'Europe', category: 'Family', avgDailyCost: 170, lat: 48.6361, lng: -1.5115, key: 'montsaintmichel' },
  { name: 'Fiji Coral Coast', country: 'Fiji', region: 'Oceania', category: 'Beach', avgDailyCost: 230, lat: -18.1416, lng: 178.4419, key: 'fiji' },
  { name: 'Dolomites Alpine Range', country: 'Italy', region: 'Europe', category: 'Adventure', avgDailyCost: 190, lat: 46.4102, lng: 11.844, key: 'dolomites' },
  { name: 'Medellin', country: 'Colombia', region: 'South America', category: 'Solo Travel', avgDailyCost: 60, lat: 6.2442, lng: -75.5812, key: 'medellin' },
  { name: 'Mascot & Gold Coast', country: 'Australia', region: 'Oceania', category: 'Family', avgDailyCost: 165, lat: -28.0167, lng: 153.4, key: 'goldcoast' },
  { name: 'Muscat & Jebel Akhdar', country: 'Oman', region: 'Middle East', category: 'Adventure', avgDailyCost: 180, lat: 23.588, lng: 58.3829, key: 'muscat' },
  { name: 'Plitvice Lakes', country: 'Croatia', region: 'Europe', category: 'Nature', avgDailyCost: 120, lat: 44.8654, lng: 15.6133, key: 'plitvice' },
  { name: 'Rotorua Thermal Wonderland', country: 'New Zealand', region: 'Oceania', category: 'Nature', avgDailyCost: 160, lat: -38.1368, lng: 176.2497, key: 'rotorua' },
  { name: 'Isle of Skye', country: 'United Kingdom', region: 'Europe', category: 'Road Trips', avgDailyCost: 175, lat: 57.2735, lng: -6.2155, key: 'skye' },
  { name: 'Lake Como', country: 'Italy', region: 'Europe', category: 'Luxury', avgDailyCost: 310, lat: 46.016, lng: 9.2572, key: 'lakecomo' },
  { name: 'Penang Island', country: 'Malaysia', region: 'Asia', category: 'Cultural', avgDailyCost: 55, lat: 5.4164, lng: 100.3327, key: 'penang' },
  { name: 'Napa Valley', country: 'United States', region: 'North America', category: 'Luxury', avgDailyCost: 350, lat: 38.2975, lng: -122.2869, key: 'napa' },
  { name: 'Palawan & El Nido', country: 'Philippines', region: 'Asia', category: 'Beach', avgDailyCost: 70, lat: 11.1956, lng: 119.4178, key: 'elnido' },
  { name: 'Mendoza Wine Region', country: 'Argentina', region: 'South America', category: 'Road Trips', avgDailyCost: 115, lat: -32.8895, lng: -68.8458, key: 'mendoza' },
  { name: 'Bergen Fjords', country: 'Norway', region: 'Europe', category: 'Nature', avgDailyCost: 210, lat: 60.3913, lng: 5.3221, key: 'bergen' },
  { name: 'Lake Tahoe', country: 'United States', region: 'North America', category: 'Adventure', avgDailyCost: 220, lat: 39.0968, lng: -120.0324, key: 'tahoe' },
  { name: 'Tallinn Old Town', country: 'Estonia', region: 'Europe', category: 'Solo Travel', avgDailyCost: 85, lat: 59.437, lng: 24.7536, key: 'tallinn' },
  { name: 'Victoria Falls', country: 'Zambia', region: 'Africa', category: 'Adventure', avgDailyCost: 160, lat: -17.9244, lng: 25.8572, key: 'victoriafalls' },
  { name: 'Raja Ampat', country: 'Indonesia', region: 'Asia', category: 'Nature', avgDailyCost: 280, lat: -0.2333, lng: 130.5167, key: 'rajaampat' },
  { name: 'Valparaiso', country: 'Chile', region: 'South America', category: 'Cultural', avgDailyCost: 75, lat: -33.0472, lng: -71.6127, key: 'valparaiso' },
  { name: 'Madeira Island', country: 'Portugal', region: 'Europe', category: 'Nature', avgDailyCost: 130, lat: 32.7607, lng: -16.9595, key: 'madeira' },
  { name: 'Arequipa White City', country: 'Peru', region: 'South America', category: 'Cultural', avgDailyCost: 65, lat: -16.409, lng: -71.5375, key: 'arequipa' },
  { name: 'Great Barrier Reef', country: 'Australia', region: 'Oceania', category: 'Adventure', avgDailyCost: 260, lat: -18.2871, lng: 147.6992, key: 'barrierreef' },
  { name: 'Bled Lake', country: 'Slovenia', region: 'Europe', category: 'Family', avgDailyCost: 125, lat: 46.3692, lng: 14.1136, key: 'lakebled' },
  { name: 'Granada & Alhambra', country: 'Spain', region: 'Europe', category: 'Cultural', avgDailyCost: 110, lat: 37.1773, lng: -3.5986, key: 'granada' },
  { name: 'Stockholm Archipelago', country: 'Sweden', region: 'Europe', category: 'Family', avgDailyCost: 190, lat: 59.3293, lng: 18.0686, key: 'stockholm' },
  { name: 'Sedona Red Rocks', country: 'United States', region: 'North America', category: 'Adventure', avgDailyCost: 195, lat: 34.8697, lng: -111.761, key: 'sedona' },
  { name: 'Yerevan & Ararat', country: 'Armenia', region: 'Europe', category: 'Solo Travel', avgDailyCost: 50, lat: 40.1792, lng: 44.4991, key: 'yerevan' },
  { name: 'Tbilisi Old Town', country: 'Georgia', region: 'Europe', category: 'Solo Travel', avgDailyCost: 55, lat: 41.7151, lng: 44.8271, key: 'tbilisi' },
  { name: 'San Sebastian', country: 'Spain', region: 'Europe', category: 'Cultural', avgDailyCost: 175, lat: 43.3183, lng: -1.9812, key: 'sansebastian' },
  { name: 'Yellowstone Park', country: 'United States', region: 'North America', category: 'Nature', avgDailyCost: 185, lat: 44.428, lng: -110.5885, key: 'yellowstone' },
  { name: 'Cote d\'Azur Saint-Tropez', country: 'France', region: 'Europe', category: 'Luxury', avgDailyCost: 410, lat: 43.2677, lng: 6.6407, key: 'sainttropez' },
  { name: 'Sapa Valley', country: 'Vietnam', region: 'Asia', category: 'Adventure', avgDailyCost: 40, lat: 22.3364, lng: 103.8438, key: 'sapa' },
  { name: 'Wadi Rum Desert', country: 'Jordan', region: 'Middle East', category: 'Adventure', avgDailyCost: 120, lat: 29.5781, lng: 35.4184, key: 'wadirum' },
  { name: 'Osaka Dotonbori', country: 'Japan', region: 'Asia', category: 'Cultural', avgDailyCost: 135, lat: 34.6937, lng: 135.5023, key: 'osaka' },
  { name: 'Meteora Monasteries', country: 'Greece', region: 'Europe', category: 'Cultural', avgDailyCost: 95, lat: 39.7217, lng: 21.6306, key: 'meteora' },
  { name: 'St. Petersburg', country: 'United States', region: 'North America', category: 'Beach', avgDailyCost: 160, lat: 27.7676, lng: -82.6403, key: 'stpete' },
  { name: 'Antigua Guatemala', country: 'Guatemala', region: 'South America', category: 'Cultural', avgDailyCost: 60, lat: 14.5586, lng: -90.7295, key: 'antigua' },
  { name: 'Tasmania Coast', country: 'Australia', region: 'Oceania', category: 'Road Trips', avgDailyCost: 165, lat: -42.0409, lng: 146.8087, key: 'tasmania' },
  { name: 'Coimbra & Duoro Valley', country: 'Portugal', region: 'Europe', category: 'Road Trips', avgDailyCost: 120, lat: 41.1579, lng: -8.6291, key: 'duoro' },
  { name: 'Innsbruck Ski Alps', country: 'Austria', region: 'Europe', category: 'Adventure', avgDailyCost: 190, lat: 47.2692, lng: 11.4041, key: 'innsbruck' }
];

export const DESTINATIONS: Destination[] = RAW_DESTINATIONS.map((raw, idx) => {
  const imgSet = DESTINATION_IMAGES[raw.key] || {
    main: DEFAULT_IMAGES[idx % DEFAULT_IMAGES.length],
    gallery: [
      DEFAULT_IMAGES[(idx + 1) % DEFAULT_IMAGES.length],
      DEFAULT_IMAGES[(idx + 2) % DEFAULT_IMAGES.length],
      DEFAULT_IMAGES[(idx + 3) % DEFAULT_IMAGES.length]
    ]
  };

  const rating = Number((4.6 + (idx % 4) * 0.1).toFixed(1));
  const reviewCount = 120 + (idx * 27) % 850;

  return {
    id: `dest-${idx + 1}`,
    name: raw.name,
    country: raw.country,
    region: raw.region,
    category: raw.category,
    rating,
    reviewCount,
    image: imgSet.main,
    gallery: [imgSet.main, ...imgSet.gallery],
    description: `Experience the breathtaking wonder of ${raw.name}, ${raw.country}. Known for its unmatched atmosphere, rich culture, stunning scenery, and unforgettable activities.`,
    bestTimeToVisit: idx % 2 === 0 ? 'May - October' : 'November - April',
    avgDailyCost: raw.avgDailyCost,
    weatherPreview: {
      temp: `${22 + (idx % 10)}°C`,
      condition: idx % 3 === 0 ? 'Sunny & Clear' : idx % 3 === 1 ? 'Mild Breeze' : 'Pleasantly Warm',
      season: 'High Season',
      bestMonths: 'Apr - Nov'
    },
    highlights: [
      `Scenic viewpoints across ${raw.name}`,
      `Authentic local culinary tasting tours`,
      `Guided nature & heritage trails`,
      `Sunset photography hotspots`
    ],
    topActivities: [
      'Guided Walking Tour',
      'Local Artisan Workshop',
      'Sunrise Viewpoint Hike',
      'Scenic Culinary Tasting'
    ],
    localRecommendations: {
      restaurants: [
        `The ${raw.name.split(' ')[0]} Table`,
        `Oasis Kitchen & Bar`,
        `Coastal Catch Bistro`
      ],
      attractions: [
        `${raw.name} Historic Center`,
        `Panorama Observation Point`,
        `Local Cultural Heritage Museum`
      ]
    },
    coordinates: {
      lat: raw.lat,
      lng: raw.lng
    },
    trending: idx < 12 || idx % 7 === 0,
    seasonalPick: idx % 5 === 0,
    popularFor: [raw.category, 'Photography', 'Local Cuisine']
  };
});
