//import express module

const express = require("express");
const app = express();

//Defiine your middleware
app.use(express.json());

//Define your port
const PORT = 3132;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

let products = [];
let nextId = 1;

app.post("/products", (req, res) => {
  const newProduct = {
    id: nextId++,
    name: req.body.name,
    price: req.body.price,
    category: req.body.category,
  };

  products.push(newProduct);

  res.status(201).json(newProduct);
});
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({
      message: "product not found",
    });
  }
  res.status(200).json(product);
});

app.get("/products", (req, res) => {
  res.status(200).json(products);
});

app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({
      message: "product not found",
    });
  }
  product.name = req.body.name;
  product.price = req.body.price;
  product.category = req.body.category;

  res.status(200).json(product);
});
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({
      message: "product not found",
    });
  }
  products.splice(index, 1);
  res.status(200).json({
    message: "product deleted sucessfully",
  });
});
