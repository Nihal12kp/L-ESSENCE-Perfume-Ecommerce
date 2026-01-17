// Initial Static Data for Seeding
export const initialProducts = [
    {
        id: 1,
        name: "Golden Hour",
        brand: "L'Essence",
        price: 185,
        category: "Floral",
        gender: "Women",
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=3387&auto=format&fit=crop",
        description: "A radiant blend of jasmine and bergamot, capturing the warmth of the setting sun.",
        inStock: true
    },
    {
        id: 2,
        name: "Midnight Silk",
        brand: "L'Essence",
        price: 210,
        category: "Woody",
        gender: "Unisex",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=3353&auto=format&fit=crop",
        description: "Deep oud and sandalwood wrapped in vanilla, for the mysterious evening.",
        inStock: true
    },
    {
        id: 3,
        name: "Oceanic Drift",
        brand: "L'Essence",
        price: 160,
        category: "Fresh",
        gender: "Men",
        image: "https://images.unsplash.com/photo-1519669011783-4eaa95fa1b7d?q=80&w=3328&auto=format&fit=crop",
        description: "Crisp sea salt and sage, refreshing as a cool ocean breeze.",
        inStock: true
    },
    {
        id: 4,
        name: "Rose Noir",
        brand: "L'Essence",
        price: 195,
        category: "Floral",
        gender: "Women",
        image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=3474&auto=format&fit=crop",
        description: "Intense dark rose with hints of patchouli and spice.",
        inStock: false
    },
    {
        id: 5,
        name: "Amber Glow",
        brand: "L'Essence",
        price: 175,
        category: "Oriental",
        gender: "Unisex",
        image: "https://images.unsplash.com/photo-1616995240391-4e444b05a816?q=80&w=3404&auto=format&fit=crop",
        description: "Warm amber and soft musk, a comforting and long-lasting scent.",
        inStock: true
    },
    {
        id: 6,
        name: "Vétiver Verte",
        brand: "L'Essence",
        price: 190,
        category: "Woody",
        gender: "Men",
        image: "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?q=80&w=3387&auto=format&fit=crop",
        description: "Earth vetiver combined with bright citrus for a sophisticated balance.",
        inStock: true
    }
];

export const initialUsers = [
    { id: 1, name: "Alice Morgan", email: "alice@example.com", password: "password", isBanned: false },
    { id: 2, name: "Bob Smith", email: "bob@example.com", password: "password", isBanned: true },
    { id: 3, name: "Charlie Cote", email: "charlie@example.com", password: "password", isBanned: false },
];

export const initialReviews = [
    { id: 1, productId: 1, user: "Alice M.", rating: 5, comment: "Absolutely divine scent!" },
    { id: 2, productId: 2, user: "John D.", rating: 4, comment: "Great, but a bit strong for me." },
];

export const initialOrders = [
    { id: 101, customer: "Alice Morgan", date: "2023-10-24", total: 185, status: "Shipped", address: "123 Main St, New York, NY", items: [{ productId: 1, quantity: 1, price: 185 }] },
    { id: 102, customer: "Charlie Cote", date: "2023-10-25", total: 350, status: "Processing", address: "456 Elm Ave, Los Angeles, CA", items: [{ productId: 2, quantity: 1, price: 210 }] },
];
