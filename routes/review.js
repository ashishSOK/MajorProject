const express = require("express");
const router = require("express").Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const {listingSchema} = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listings.js");
const Review = require("../models/review.js");
const { validateReview, isLoggedIn, isreviewAuthor } = require("../middleware.js");  // ✅ correct

const reviewController = require("../controllers/reviews.js");

// create Review
router.post("/",validateReview,isLoggedIn, wrapAsync(reviewController.createReview));

// Delete Review Route
router.delete("/:reviewId",isLoggedIn,isreviewAuthor, wrapAsync(reviewController.destroyReviews));

module.exports = router;