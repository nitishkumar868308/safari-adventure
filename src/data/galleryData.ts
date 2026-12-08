
export type GalleryCategory =
    | "All"
    | "Wildlife"
    | "Landscapes"
    | "Safari"
    | "Elephants"
    | "Big Cats"
    | "Birds";

export const galleryImages: {
    id: number;
    title: string;
    category: Exclude<GalleryCategory, "All">;
    location: string;
    image: string;
}[] = [
        {
            id: 1,
            title: "The African Wilderness",
            category: "Landscapes",
            location: "Kenya",
            image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 2,
            title: "Into the Wild",
            category: "Safari",
            location: "Maasai Mara",
            image: "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 3,
            title: "Wildlife Encounters",
            category: "Wildlife",
            location: "Africa",
            image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 4,
            title: "Elephant Country",
            category: "Elephants",
            location: "Amboseli",
            image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 5,
            title: "Nature's Beauty",
            category: "Landscapes",
            location: "East Africa",
            image: "https://images.unsplash.com/photo-1497206365907-f5e630693df0?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 6,
            title: "The Great Outdoors",
            category: "Safari",
            location: "Tanzania",
            image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 7,
            title: "Wildlife in Focus",
            category: "Big Cats",
            location: "African Savannah",
            image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 8,
            title: "A World of Birds",
            category: "Birds",
            location: "African Wetlands",
            image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 9,
            title: "African Wildlife",
            category: "Wildlife",
            location: "Serengeti",
            image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 10,
            title: "Elephant Trails",
            category: "Elephants",
            location: "Kenya",
            image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 11,
            title: "Golden Horizons",
            category: "Landscapes",
            location: "Africa",
            image: "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1400&q=85"
        },
        {
            id: 12,
            title: "Safari Moments",
            category: "Safari",
            location: "Maasai Mara",
            image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1400&q=85"
        }
    ];
