require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const app = express();
const path = require("path");
const port = 8080;

const dbUrl = process.env.ATLASDB_URL;
console.log(dbUrl);

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);

main()
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

// app.get("/checkListing", async (req, res) => {
//   let sampleListing = new Listing({
//     title: "My Home",
//     description: "By the Beach",
//     price: 1200,
//     location: "Mumbai",
//     country: "India",
//   });

//   await sampleListing.save();
//   console.log("Sample was saved");
//   res.send("Successfull testing");
// });

// Index route
app.get("/listings", async (req, res) => {
  let allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

// New post Route
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// Show Route
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  res.render("listings/show.ejs", { listing });
});

//Create new post Route
app.post("/listings", async (req, res) => {
  let { title, description, image, price, country, location } = req.body;
  let listings = {
    title: title,
    description: description,
    price: price,
    location: location,
    country: country,
  };

  let newListing = new Listing(listings);
  await newListing.save();
  res.redirect("/listings");
});

// edit route
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
});

// update route
app.put("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  let { title, description, image, price, country, location } = req.body;
  let newListings = {
    title: title,
    description: description,
    price: price,
    location: location,
    country: country,
  };
  const updatedListing = await Listing.findByIdAndUpdate(id, newListings);
  res.redirect("/listings");
});

//Delete route
app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const deleteListings = await Listing.findByIdAndDelete(id);
  res.redirect("/listings");
});

app.get("/", (req, res) => {
  res.send("Hi , i AM ROOT");
});

app.listen(port, () => {
  console.log("Server is Listening");
});
