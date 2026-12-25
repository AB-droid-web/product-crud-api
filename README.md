Product CRUD API

A RESTful Product API built with Node.js and Express.js.

Features

- Create a new product (POST).
- Retrieve all products (GET).
- Retrieve a product by ID (GET).
- Update an existing product (PUT).
- Delete a product (DELETE).

Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman

Storage

This project uses an in-memory JavaScript array to store product information. Data is temporary and resets when the server restarts.

Installation

1. Clone the repository.
2. Navigate into the project folder.
3. Install dependencies:

npm install

4. Start the server:

node server.js

The server runs on:

"http://localhost:3000"

API Endpoints

Method| Endpoint| Description
POST| /products| Create a product
GET| /products| Retrieve all products
GET| /products/:id| Retrieve a product by ID
PUT| /products/:id| Update a product
DELETE| /products/:id| Delete a product