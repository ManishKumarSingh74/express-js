const express = require('express')
const router = express.Router()


const products = [
    {
      "id": 1,
      "name": "Electronics",
      "products": [
        {
          "id": 101,
          "name": "Wireless Bluetooth Earbuds",
          "price": 79.99,
          "inStock": true,
          "details": {
            "brand": "SoundWave",
            "color": "Black",
            "batteryLife": "8 hours",
            "waterResistant": true
          }
        },
        {
          "id": 102,
          "name": "4K Smart TV",
          "price": 599.99,
          "inStock": true,
          "details": {
            "brand": "VisionPlus",
            "screenSize": "55 inches",
            "smartFeatures": ["Netflix", "YouTube", "Prime Video"]
          }
        }
      ]
    },
    {
      "id": 2,
      "name": "Home & Kitchen",
      "products": [
        {
          "id": 201,
          "name": "Stainless Steel Water Bottle",
          "price": 24.95,
          "inStock": true,
          "details": {
            "capacity": "32oz",
            "insulated": true,
            "colors": ["Silver", "Black", "Blue"]
          }
        },
        {
          "id": 202,
          "name": "Air Fryer",
          "price": 89.99,
          "inStock": false,
          "details": {
            "capacity": "5.8 quarts",
            "wattage": "1700W",
            "functions": ["Fry", "Bake", "Roast"]
          }
        }
      ]
    },
    {
      "id": 3,
      "name": "Clothing",
      "products": [
        {
          "id": 301,
          "name": "Organic Cotton T-Shirt",
          "price": 29.99,
          "inStock": true,
          "details": {
            "sizes": ["S", "M", "L", "XL"],
            "colors": ["White", "Black", "Navy"],
            "material": "100% Organic Cotton"
          }
        },
        {
          "id": 302,
          "name": "Denim Jeans",
          "price": 49.99,
          "inStock": true,
          "details": {
            "fit": "Slim",
            "colors": ["Blue", "Black"],
            "sizes": ["28-38"]
          }
        }
      ]
    },
    {
      "id": 4,
      "name": "Sports & Fitness",
      "products": [
        {
          "id": 401,
          "name": "Yoga Mat",
          "price": 29.99,
          "inStock": true,
          "details": {
            "thickness": "6mm",
            "material": "Eco-friendly TPE",
            "colorOptions": ["Purple", "Blue", "Green"]
          }
        },
        {
          "id": 402,
          "name": "Dumbbell Set",
          "price": 129.99,
          "inStock": false,
          "details": {
            "weights": "5-25 lbs",
            "material": "Rubber Coated",
            "setIncludes": ["2x Adjustable Dumbbells", "Storage Rack"]
          }
        }
      ]
    }
];

router.get('/products',(req,res)=>{
    res.send(products)
})

router.get('/products/:category/:id',(req,res)=>{
    
    const {category:name,id} = req.params
    const productA = products.find((item)=>item.name === name)
    const product = productA.products.find((p)=>p.id===Number(id))
    res.send(product)

})

module.exports = router



