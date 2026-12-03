const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const DATA_FILE = path.join(__dirname, "inventory.json");

function readInventory() {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}

function saveInventory(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/", (req, res) => {
    res.json({
        application: "Inventory Management API",
        version: "1.0.0",
        status: "running"
    });
});

app.get("/products", (req, res) => {
    const products = readInventory();
    res.json(products);
});

app.get("/products/:id", (req, res) => {
    const products = readInventory();
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
});

app.post("/products", (req, res) => {
    const products = readInventory();
    const { name, price, quantity } = req.body;

    if (!name || price == null || quantity == null) {
        return res.status(400).json({ message: "Missing product information" });
    }

    const newProduct = {
        id: Date.now(),
        name,
        price,
        quantity
    };

    products.push(newProduct);
    saveInventory(products);

    res.status(201).json(newProduct);
});

app.get("/low-stock", (req, res) => {
    const products = readInventory();
    const lowStock = products.filter(p => p.quantity < 5);
    res.json(lowStock);
});

const PORT = 4000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Inventory API running on port ${PORT}`);
});
