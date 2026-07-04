const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require('../models/listing.js');

const url = "mongodb://127.0.0.1:27017/wanderlust";
async function main(){
    await mongoose.connect(url);
}
main().then(()=>{
    console.log("connected to database");
}).catch((err)=>{
    console.log(err);
});

const initDB = async () =>{                 // this function will initialize the database with the data in data.js
    await Listing.deleteMany({});               // this will delete all the existing data in the database
    await Listing.insertMany(initData.data);    // this will insert the data from data.js into the database  .data is key in data.js which contains the array of objects to be inserted into the database
    console.log("data was initialized");
}


initDB();