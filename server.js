const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
// Sample property data
let properties = [
    {
        id: 1,
        title: "Modern Apartment in Accra",
        price: "$250,000",
        location: "East Legon",
        description: "A 4-bedroom 3-Bathroom swimming pool.",
        image: "imagehouse2.jpg"
    },
    {
        id: 2,
        title: "Luxury Villa in Accra",
        price: "$200,000",
        location: "Kwabenya",
        description:"3 Bedrooms  . 2 Bathrooms . Garage",
        image: "imageshome.jpg"
    }
];
// Sample agent data 
let agents = [
    {
        id: 1,
        name: "Family man",
        phone: "+233 55 123 4567",
        email: "familyman@dreamhomes.com",
        bio: "With over 10 years experience, Family man specializes in luxury homes and investment properties in Accra.",
    },
    {
        id: 2,
        name: "Hannah Delali",
        phone: "+233 58 987 6543",
        email: "hannah@dreamhomes.com",
        bio: "Dedicated to finding clients their dream homes in record time."
    }
];

// Routes 
app.get("/", (req, res) => {
    res.send("Welcome to TwoBrothers Homes Backend API!");
});
app.get("/api/properties", (req, res) => {
    res.json(properties);
});
app.get("/api/agents", (req, res) => {
    res.json(agents);
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});