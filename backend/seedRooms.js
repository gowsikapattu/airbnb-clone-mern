const mongoose = require("mongoose");
require("dotenv").config();

const Room = require("./models/Room");

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB Connected");

    await Room.deleteMany({});

    await Room.insertMany([
      {
        title: "Luxury Beach Villa",
        location: "Goa",
        price: 4500,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
        latitude: 15.2993,
        longitude: 74.1240,
      },
      {
        title: "Hill View Cottage",
        location: "Ooty",
        price: 3200,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
        latitude: 11.4064,
        longitude: 76.6932,
      },
      {
        title: "Lake Side Resort",
        location: "Kodaikanal",
        price: 3900,
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
        latitude: 10.2381,
        longitude: 77.4892,
      },
      {
        title: "Tea Garden Stay",
        location: "Munnar",
        price: 3500,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
        latitude: 10.0889,
        longitude: 77.0595,
      },
      {
        title: "City Apartment",
        location: "Chennai",
        price: 2800,
        image: "https://images.unsplash.com/photo-1494526585095-c41746248156?w=800",
        latitude: 13.0827,
        longitude: 80.2707,
      },
      {
        title: "Modern Studio",
        location: "Bangalore",
        price: 3000,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
        latitude: 12.9716,
        longitude: 77.5946,
      },
      {
        title: "Royal Palace Stay",
        location: "Mysore",
        price: 3400,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
        latitude: 12.2958,
        longitude: 76.6394,
      },
      {
        title: "Backwater Villa",
        location: "Alleppey",
        price: 4200,
        image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800",
        latitude: 9.4981,
        longitude: 76.3388,
      },
      {
        title: "Mountain Cabin",
        location: "Manali",
        price: 5000,
        image: "https://images.unsplash.com/photo-1505692952047-1a78307da8f2?w=800",
        latitude: 32.2432,
        longitude: 77.1892,
      },
      {
        title: "Snow View Resort",
        location: "Shimla",
        price: 4800,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
        latitude: 31.1048,
        longitude: 77.1734,
      }
    ]);

    console.log("Rooms Added Successfully ✅");
    process.exit();
  })
  .catch((err) => console.log(err));