Inventory Management API

A simple inventory management application built with Node.js and Express.js.

The API allows users to view products, add new products, and check items with low stock.

Technologies

- Node.js 20
- Express.js
- Docker
- JSON

Project Structure

Inventory_ManagmentAPI/
├── app.js
├── Dockerfile
├── inventory.json
├── package.json
├── package-lock.json
├── README.md
└── .gitignore

API Endpoints

Method| Endpoint| Description
GET| "/"| Check application status
GET| "/products"| View all products
GET| "/products/:id"| View a specific product
POST| "/products"| Add a product
GET| "/low-stock"| View products with low stock

Run Locally

npm install
npm start

Application port: "4000"

Run with Docker

Build the image:

docker build -t inventory-api:v1 .

Run the container:

docker run -d --name inventory-api -p 4000:4000 inventory-api:v1

Test the API:

curl http://localhost:4000/products

Notes

- Product data is stored in "inventory.json".
- Low stock means a quantity below 5.
- The application uses a single-stage Docker build.
