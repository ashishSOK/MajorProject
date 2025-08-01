const Listing = require("../models/listings.js");
const Review = require("../models/review.js");




module.exports.createReview = async(req,res)=>{
   let listing = await Listing.findById(req.params.id);
   let newReview = new Review(req.body.review);
    newReview.author = req.user._id;
   console.log(newReview);
   listing.reviews.push(newReview);

   await newReview.save();
   await listing.save();
   req.flash("success" , "New review created !");

   res.redirect(`/listings/${listing.id}`);
}

module.exports.destroyReviews = async(req,res)=>{
    let {id , reviewId} = req.params;

    // ✅ Corrected this line
    await Listing.findOneAndUpdate(
      { _id: id },
      { $pull: { reviews: reviewId } }
    );

    await Review.findByIdAndDelete(reviewId);
    req.flash("success" , "Review deleted !");

    res.redirect(`/listings/${id}`);
}