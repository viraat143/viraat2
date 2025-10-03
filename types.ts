
export interface Destination {
    id: number;
    name: string;
    continent: string;
    image: string;
    rating: number;
    description: string;
    price: number;
}

export interface Package {
    id: number;
    title: string;
    destination: string;
    duration: string;
    price: number;
    image: string;
    inclusions: string[];
}

export interface Testimonial {
    id: number;
    name: string;
    location: string;
    avatar: string;
    comment: string;
}

export interface BlogPost {
    id: number;
    title: string;
    author: string;
    date: string;
    image: string;
    excerpt: string;
}

export interface TeamMember {
    id: number;
    name: string;
    role: string;
    image: string;
}

export interface TimelineEvent {
    id: number;
    year: string;
    title: string;
    description: string;
}
