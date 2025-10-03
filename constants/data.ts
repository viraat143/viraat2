
import type { Destination, Package, Testimonial, BlogPost, TeamMember, TimelineEvent } from '../types';

export const destinations: Destination[] = [
    { id: 1, name: 'Kyoto, Japan', continent: 'Asia', image: 'https://picsum.photos/seed/kyoto/800/600', rating: 4.9, description: 'Ancient temples and serene gardens.', price: 2500 },
    { id: 2, name: 'Santorini, Greece', continent: 'Europe', image: 'https://picsum.photos/seed/santorini/800/600', rating: 4.8, description: 'Iconic white-washed villages.', price: 3000 },
    { id: 3, name: 'Banff, Canada', continent: 'North America', image: 'https://picsum.photos/seed/banff/800/600', rating: 4.9, description: 'Stunning turquoise lakes.', price: 2200 },
    { id: 4, name: 'Bora Bora', continent: 'Oceania', image: 'https://picsum.photos/seed/borabora/800/600', rating: 4.7, description: 'Overwater bungalows paradise.', price: 5000 },
    { id: 5, name: 'Machu Picchu, Peru', continent: 'South America', image: 'https://picsum.photos/seed/machupicchu/800/600', rating: 4.8, description: 'Ancient Incan citadel in the Andes.', price: 1800 },
    { id: 6, name: 'Serengeti, Tanzania', continent: 'Africa', image: 'https://picsum.photos/seed/serengeti/800/600', rating: 4.9, description: 'The great wildlife migration.', price: 4500 },
];

export const packages: Package[] = [
    { id: 1, title: 'Mystical Japan Discovery', destination: 'Tokyo, Kyoto, Osaka', duration: '10 Days', price: 3500, image: 'https://picsum.photos/seed/package1/800/600', inclusions: ['Flights', '5-star Hotels', 'Guided Tours'] },
    { id: 2, title: 'Greek Isles Adventure', destination: 'Athens, Mykonos, Santorini', duration: '7 Days', price: 2800, image: 'https://picsum.photos/seed/package2/800/600', inclusions: ['Ferries', '4-star Hotels', 'Breakfast'] },
    { id: 3, title: 'Canadian Rockies Explorer', destination: 'Banff, Jasper', duration: '8 Days', price: 3200, image: 'https://picsum.photos/seed/package3/800/600', inclusions: ['Car Rental', 'Park Passes', 'Select Tours'] },
];

export const testimonials: Testimonial[] = [
    { id: 1, name: 'Emily Carter', location: 'New York, USA', avatar: 'https://picsum.photos/seed/avatar1/100/100', comment: 'WanderWorld planned the most incredible trip to Japan for us! Every detail was perfect. The glassmorphism design of their site is as sleek as their service!' },
    { id: 2, name: 'David Chen', location: 'Sydney, Australia', avatar: 'https://picsum.photos/seed/avatar2/100/100', comment: 'Our family adventure in the Canadian Rockies was breathtaking. The booking process was seamless, and the recommendations were spot on.' },
    { id: 3, name: 'Sophia Rodriguez', location: 'Madrid, Spain', avatar: 'https://picsum.photos/seed/avatar3/100/100', comment: 'I never thought a travel website could be so beautiful and functional. The dark mode is a lifesaver for late-night planning. Our Greek Isles trip was a dream.' },
];

export const blogPosts: BlogPost[] = [
    { id: 1, title: '10 Must-Try Foods in Kyoto', author: 'Jane Doe', date: 'Oct 26, 2023', image: 'https://picsum.photos/seed/blog1/800/600', excerpt: 'From savory ramen to delicate matcha sweets, discover the culinary delights of Japan\'s ancient capital.' },
    { id: 2, title: 'Packing Guide for a European Summer', author: 'John Smith', date: 'Oct 22, 2023', image: 'https://picsum.photos/seed/blog2/800/600', excerpt: 'Travel light and smart with our essential packing list for your summer adventure across Europe.' },
    { id: 3, title: 'Sunrise at Machu Picchu: A Hiker\'s Story', author: 'Alex Johnson', date: 'Oct 18, 2023', image: 'https://picsum.photos/seed/blog3/800/600', excerpt: 'An unforgettable journey to the top of the world, witnessing the sun rise over the ancient Incan ruins.' },
];

export const teamMembers: TeamMember[] = [
    { id: 1, name: 'Olivia Chen', role: 'Founder & CEO', image: 'https://picsum.photos/seed/team1/400/400' },
    { id: 2, name: 'Benjamin Carter', role: 'Head of Operations', image: 'https://picsum.photos/seed/team2/400/400' },
    { id: 3, name: 'Isabella Nguyen', role: 'Lead Travel Curator', image: 'https://picsum.photos/seed/team3/400/400' },
];

export const timelineEvents: TimelineEvent[] = [
    { id: 1, year: '2018', title: 'The Spark', description: 'Our founder, an avid traveler, sees a need for a more curated and beautiful travel planning experience.' },
    { id: 2, year: '2019', title: 'WanderWorld is Born', description: 'The first version of our platform launches, focusing on custom trips to Southeast Asia.' },
    { id: 3, year: '2021', title: 'Going Global', description: 'Expanded our offerings to all seven continents with a brand new, visually stunning website.' },
    { id: 4, year: '2023', title: 'Million Adventures & Counting', description: 'Celebrated our one-millionth traveler milestone and continue to innovate the future of travel.' },
];
