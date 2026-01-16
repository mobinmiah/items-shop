const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "DELETE"],
}));
app.use(express.json());

// Health check
app.get("/", (req, res) => {
    res.send("API is running");
});

// In-memory database
let items = [
    {
        id: 1,
        name: "Modern Sofa",
        description: "A sleek and comfortable modern sofa perfect for any living room. Features premium fabric and ergonomic design.",
        price: 899.99,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
        category: "Furniture"
    },
    {
        id: 2,
        name: "Wireless phones",
        description: "High-quality wireless phones with noise cancellation and 30-hour battery life.",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
        category: "Electronics"
    },
    {
        id: 3,
        name: "Ceramic Vase",
        description: "Elegant handcrafted ceramic vase with minimalist design. Perfect for modern home decor.",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=400&h=400&fit=crop",
        category: "Decor"
    },
    {
        id: 4,
        name: "Standing Desk",
        description: "Adjustable standing desk with electric height control. Promotes better posture and health.",
        price: 499.99,
        image: "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=400&h=400&fit=crop",
        category: "Furniture"
    },
    {
        id: 5,
        name: "Coffee Maker",
        description: "Premium coffee maker with programmable settings and thermal carafe. Makes the perfect brew.",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop",
        category: "Kitchen"
    },
    {
        id: 6,
        name: "Smart Watch",
        description: "Fitness tracking smartwatch with heart rate monitor, GPS, and 7-day battery life.",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
        category: "Electronics"
    }
];

// GET all items
app.get("/api/items", (req, res) => {
    res.json(items);
});

// GET item by ID
app.get("/api/items/:id", (req, res) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
    }

    const item = items.find(i => i.id === id);
    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    res.json(item);
});

// POST new item
app.post("/api/items", (req, res) => {
    const { name, description, price, image, category } = req.body;

    if (!name || !description || isNaN(price)) {
        return res.status(400).json({
            message: "Name, description, and valid price are required",
        });
    }

    const newItem = {
        id: items.length ? Math.max(...items.map(i => i.id)) + 1 : 1,
        name,
        description,
        price: Number(price),
        image: image || "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=400&h=400&fit=crop",
        category: category || "Other",
    };

    items.push(newItem);
    res.status(201).json(newItem);
});

// DELETE item
app.delete("/api/items/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = items.findIndex(i => i.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Item not found" });
    }

    items.splice(index, 1);
    res.json({ message: "Item deleted successfully" });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
