const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listings.js");
const {isLoggedIn} = require("../middleware.js");
const {isOwner,validateListing} = require("../middleware.js");
const multer  = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({storage});


const listingController = require("../controllers/listing.js");

router.route("/")
    // index route :-  to show information about all the listings
    .get(wrapAsync(listingController.index))
    // Create route :- It adds a new entry to listings.
    .post(isLoggedIn,validateListing,upload.single('listing[image][url]'), wrapAsync(listingController.createListing));
    

// New route : It is used to create a new listings in our all listings.
router.get("/new" ,isLoggedIn,wrapAsync(listingController.renderNewForm));


router.route("/:id")
    // Show route :- It displays information of the single route.
    .get(wrapAsync(listingController.showListing))
    // Update route :- It will update the new listing by updating it.
    .put(isLoggedIn, isOwner, validateListing,upload.single('listing[image][url]'),wrapAsync(listingController.updateListing))
    // Delete route
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));



// Edit route :- It will edit particular route.
router.get("/:id/edit",isLoggedIn, isOwner ,wrapAsync(listingController.renderEditForm));


// Home route :- This Shows the home of the website.
router.get("/" , wrapAsync( (req,res)=>{
    res.send("Hare Krishna Pr ji Dandvat Pranaam");
}));



module.exports = router;