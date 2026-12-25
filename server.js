const express = require('express');
const app = express();

// Middleware 
app.use(express.json());

// Storage
 let products = []; 

 
// Port
const PORT = 3000;

app.post('/products', (req, res) => {
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        category: req.body.category,
        price: req.body.price,
        description: req.body.description,
        quantity: req.body.quantity,
        color: req.body.color,
        storage: req.body.storage,
        RAM: req.body.RAM,
        model: req.body.model,
        SKU: req.body.SKU,
        warranty: req.body.warranty,
        weight: req.body.weight,
        availability: req.body.availability,
    };
    products.push(newProduct);
    res.status(201).json({
        message: 'Product created successfully',
        product: newProduct
    });
});

// GET products all products
app.get('/products', (req, res) => {
    res.status(200).json({
        message:'Products retrieved successfully',
        products: products
    });
});

// GET products by ID
app.get('/products/:id', (req, res) =>
{
    const product = products.find(
        p => p.id === Number(req.params.id)
    );
    if (!product){
        return res.status(404).json({
            message:'Product not found'
        });
    }
    res.status(200).json({
        message: 'Product retrieved successfully',
        product: product
    });
});

app.put('/products/:id', (req,res) =>
{
    const product = products.find(
        p => p.id === Number(req.params.id)
    );
    if (!product) {
        return res.status(404).json({
            message:'Products not found'
        });
    }
    const updatedProduct = {
        ...product,
        ...req.body
    };
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );
    products[index] = updatedProduct;
    res.status(200).json({
        message: 'Product updated successfully',
        product: updatedProduct
    });
});

app.delete('/products/:id', (req,res) => {
    const index = products.findIndex(
        p => p.id === Number(req.params.id)
    );
    if(index === -1) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }
    const deletedProduct = products.splice(index,1);
    res.status(200).json({
        message: 'Product deleted successfully',
        product: deletedProduct[0]
    });
});


// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
