const express = require("express");
const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({ status: "healthy", service: "product-service" });
});

app.get("/api/products", (req, res) => {
    res.json([
        { id: 1, name: "Laptop" },
        { id: 2, name: "Keyboard" }
    ]);
});

app.listen(3000, () => console.log("Product service running on port 3000"));