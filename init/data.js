const sampleListings = [{
    title: "Ocean View Villa",
    description: "Luxury villa with sea view",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 4500,
    location: "Goa",
    country: "India"
},
{
    title: "Mountain Retreat",
    description: "Peaceful stay in the hills",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    price: 2500,
    location: "Manali",
    country: "India"
},
{
    title: "City Apartment",
    description: "Modern apartment in city center",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
    price: 2000,
    location: "Mumbai",
    country: "India"
},
{
    title: "Desert Camp",
    description: "Experience desert life",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
    price: 1800,
    location: "Jaisalmer",
    country: "India"
},
{
    title: "Lake House",
    description: "Beautiful house near lake",
    image: "https://images.unsplash.com/photo-1507089947367-19c1da9775ae",
    price: 3200,
    location: "Udaipur",
    country: "India"
},
{
    title: "Forest Cabin",
    description: "Stay close to nature",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    price: 2200,
    location: "Jim Corbett",
    country: "India"
},
{
    title: "Heritage Haveli",
    description: "Traditional royal experience",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    price: 5000,
    location: "Jaipur",
    country: "India"
},
{
    title: "Beach Shack",
    description: "Affordable beach stay",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    price: 1200,
    location: "Goa",
    country: "India"
},
{
    title: "Hilltop Cottage",
    description: "Scenic hilltop views",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    price: 2700,
    location: "Nainital",
    country: "India"
},
{
    title: "Luxury Penthouse",
    description: "Top floor luxury living",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    price: 6000,
    location: "Delhi",
    country: "India"
},
{
    title: "Eco Resort",
    description: "Sustainable eco-friendly stay",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    price: 3500,
    location: "Kerala",
    country: "India"
},
{
    title: "Tea Estate Bungalow",
    description: "Stay in tea gardens",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    price: 2800,
    location: "Darjeeling",
    country: "India"
},
{
    title: "Island Villa",
    description: "Private island experience",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
    price: 7000,
    location: "Andaman",
    country: "India"
},
{
    title: "Farm Stay",
    description: "Rural lifestyle experience",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    price: 1500,
    location: "Punjab",
    country: "India"
},
{
    title: "Ski Lodge",
    description: "Perfect for winter sports",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    price: 4000,
    location: "Gulmarg",
    country: "India"
},
{
    title: "Urban Studio",
    description: "Compact modern studio",
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9",
    price: 1800,
    location: "Bangalore",
    country: "India"
},
{
    title: "Riverside Cottage",
    description: "Relax by the river",
    image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c",
    price: 2600,
    location: "Rishikesh",
    country: "India"
},
{
    title: "Temple View Stay",
    description: "Near famous temple",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    price: 1400,
    location: "Varanasi",
    country: "India"
},
{
    title: "Luxury Resort",
    description: "5-star experience",
    image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb2101f",
    price: 8000,
    location: "Goa",
    country: "India"
},
{
    title: "Backwater Houseboat",
    description: "Floating stay experience",
    image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1",
    price: 5500,
    location: "Alleppey",
    country: "India"
},
{
    title: "Cliffside Villa",
    description: "Dramatic cliff views",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    price: 4800,
    location: "Varkala",
    country: "India"
},
{
    title: "Historic Mansion",
    description: "Colonial era property",
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118",
    price: 4200,
    location: "Kolkata",
    country: "India"
},
{
    title: "Jungle Lodge",
    description: "Wildlife experience",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    price: 3000,
    location: "Bandipur",
    country: "India"
},
{
    title: "Budget Hostel",
    description: "Affordable stay for travelers",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 800,
    location: "Delhi",
    country: "India"
},
{
    title: "Snow View Cabin",
    description: "Snowy mountain views",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    price: 3500,
    location: "Shimla",
    country: "India"
},
{
    title: "Luxury Villa Pool",
    description: "Private pool villa",
    image: "https://images.unsplash.com/photo-1507089947367-19c1da9775ae",
    price: 6500,
    location: "Lonavala",
    country: "India"
},
{
    title: "Business Hotel",
    description: "Perfect for work trips",
    image: "https://images.unsplash.com/photo-1496412705862-e0088f16f791",
    price: 3000,
    location: "Hyderabad",
    country: "India"
},
{
    title: "Boutique Stay",
    description: "Stylish boutique hotel",
    image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb2101f",
    price: 3800,
    location: "Pune",
    country: "India"
},
{
    title: "Hill Resort",
    description: "Relaxing hill resort",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    price: 4200,
    location: "Mussoorie",
    country: "India"
},
{
    title: "Safari Camp",
    description: "Adventure in wilderness",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    price: 3600,
    location: "Ranthambore",
    country: "India"
},
{
    title: "Luxury Tent",
    description: "Glamping experience",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    price: 2800,
    location: "Kutch",
    country: "India"
},
{
    title: "City Hotel",
    description: "Comfortable city stay",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 2200,
    location: "Chennai",
    country: "India"
},
{
    title: "Beach Resort",
    description: "Relax by the beach",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    price: 5000,
    location: "Goa",
    country: "India"
},
{
    title: "Village Homestay",
    description: "Authentic village life",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    price: 1200,
    location: "Assam",
    country: "India"
},
{
    title: "Luxury Suite",
    description: "Spacious luxury suite",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    price: 7000,
    location: "Mumbai",
    country: "India"
},
{
    title: "Hill Cabin",
    description: "Cozy wooden cabin",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    price: 2400,
    location: "Kasol",
    country: "India"
},
{
    title: "River Camp",
    description: "Camping near river",
    image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c",
    price: 1800,
    location: "Rishikesh",
    country: "India"
},
{
    title: "Urban Flat",
    description: "Fully furnished flat",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
    price: 2600,
    location: "Noida",
    country: "India"
},
{
    title: "Luxury Palace",
    description: "Royal palace stay",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    price: 9000,
    location: "Udaipur",
    country: "India"
},
{
    title: "Mountain Lodge",
    description: "Adventure base camp",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    price: 3100,
    location: "Leh",
    country: "India"
},
{
    title: "Sea Breeze Villa",
    description: "Cool ocean breeze",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 4800,
    location: "Goa",
    country: "India"
},
{
    title: "City Budget Room",
    description: "Cheap and clean room",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 900,
    location: "Kanpur",
    country: "India"
},
{
    title: "Luxury Condo",
    description: "Modern condo living",
    image: "https://images.unsplash.com/photo-1496412705862-e0088f16f791",
    price: 5500,
    location: "Gurgaon",
    country: "India"
},
{
    title: "Heritage Stay",
    description: "Old cultural house",
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118",
    price: 3200,
    location: "Madurai",
    country: "India"
},
{
    title: "Island Resort",
    description: "Tropical island vibes",
    image: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
    price: 7500,
    location: "Lakshadweep",
    country: "India"
},
{
    title: "City Loft",
    description: "Trendy loft apartment",
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9",
    price: 2900,
    location: "Ahmedabad",
    country: "India"
},
{
    title: "Nature Camp",
    description: "Camping in forest",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    price: 1600,
    location: "Coorg",
    country: "India"
},
{
    title: "Luxury Farmhouse",
    description: "Spacious farmhouse",
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    price: 5200,
    location: "Lucknow",
    country: "India"
},
{
    title: "Budget Inn",
    description: "Simple budget hotel",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 1000,
    location: "Patna",
    country: "India"
},
{
    title: "Seaside Cottage",
    description: "Quiet seaside escape",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    price: 3700,
    location: "Pondicherry",
    country: "India"
}
]

module.exports = {data:sampleListings};