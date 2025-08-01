const mongoose = require("mongoose");
const Review = require("./review");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

image: {
  filename: {
    type: String,
    default: "defaultimage",
  },
  url: {
    type: String,
    default:
      "https://images.unsplash.com/photo-1600508772874-0b7eb2f65f3f?auto=format&fit=crop&w=800&q=80",
    set: (v) =>
      v === ""
        ? "https://images.unsplash.com/photo-1600508772874-0b7eb2f65f3f?auto=format&fit=crop&w=800&q=80"
        : v,
  },
}
,
  price: {
    type: Number,
    required: true,
    min: 0,
  },

  location: {
    type: String,
    required: true,
  },

  country: {
    type: String,
    required: true,
  },
  reviews: [{
    type : Schema.Types.ObjectId,
    ref : "Review"
    }
  ],
  owner : {
    type : Schema.Types.ObjectId,
    ref : "User",
  }

});

listingSchema.post("findOneAndDelete", async(listing) => {
  
  if(listing){
    await Review.deleteMany({_id : {$in: listing.reviews}});
  }

});

const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
