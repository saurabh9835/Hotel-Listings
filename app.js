const express = require('express');
const app = express();
const mongoose = require('mongoose');
const Listing = require('./models/listing.js');
const path  = require("path");
const methodOverride = require("method-override");


//Connecting to Database
const url = "mongodb://127.0.0.1:27017/wanderlust";
async function main(){
    await mongoose.connect(url);
}
main().then(()=>{
    console.log("connected to database");
}).catch((err)=>{
    console.log(err);
});

//Setting up EJS as the view engine and setting the views directory
app.set("view engine", "ejs");                          
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));   // this will serve the static files from the public directory
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.get('/',(req,res)=>{
    res.send("hii I am root");
});

//Index route
app.get('/listings', async (req,res)=>{
    const allListing = await Listing.find({})         // this will find all the listings in the database and return them as an array of objects
    
    res.render("./listings/index.ejs",{allListing});
});

//Create new Listings
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs")
})


//Show route

app.get("/listings/:id", async (req,res)=>{
    const id = req.params.id;                      // this will get the id from the url and store it in a variable      
    const listing = await Listing.findById(id);         // this will find the listing with the given id and return it as an object
    res.render("./listings/show.ejs", { listing });
});

//Create Route
app.post("/listings",async(req,res)=>{
    // var {title,description,image,price,country,location} = req.body;
    let listing = req.body.listing;
    const newListing = new Listing(listing);      //creating new instance
    await newListing.save();
    res.redirect("/listings");

});

//Edit Route

app.get("/listings/:id/edit",async(req,res)=>{
    let {id} = req.params;
    const listing =  await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});

});

//Update Route

app.put("/listings/:id", async (req,res)=>{
     let {id} = req.params;
     await Listing.findByIdAndUpdate(id,{...req.body.listing});
     res.redirect(`/listings/${id}`);
});

//Delete Route

app.delete("/listings/:id", async (req, res) => {
    const { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
});

// app.get("/testListing",(req,res)=>{
//     let sampleListing = new Listing({
//         title : "New Villa",
//         description : "Beach side villa",
//         price : 3000,
//         location : "Jabalpur",
//         country : "India"
//     })
//     sampleListing.save();
//     console.log(sampleListing);
//     res.send("successful");
// })

app.listen(3000,()=>{
    console.log("server listening on port 3000");
});