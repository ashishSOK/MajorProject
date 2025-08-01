const Listing = require("../models/listings")

module.exports.index = async (req,res)=>{
  const allListings = await Listing.find({});
    res.render("listings/index.ejs" , {allListings});
}

module.exports.renderNewForm =  async (req,res)=>{
    if (!req.isAuthenticated()) {
    req.flash("error", "You must be logged in to create listing!");
    return res.redirect("/login");
}
    res.render("listings/new.ejs");
}

module.exports.showListing =  async (req,res)=>{
    let {id} = req.params;
   const listing = await Listing.findById(id).populate({
    path : "reviews", 
    populate : {
    path : "author"
   }}).populate("owner");
   if(!listing){
     req.flash("error" , "Listing you requested for does not exists!");
     return res.redirect("/listings")
   }
   console.log(listing);
   res.render("listings/show.ejs" , {listing});
}

module.exports.createListing = async (req , res, next)=>{
    // let {title , description, image , price , country , location } = req.body;
    // let listing = req.body.listing;
    // console.log(listing);
    let url = req.file.path;
    let filename = req.file.filename;
  
    const newlisting = new Listing(req.body.listing);
    newlisting.owner = req.user._id; // So that New user should have ID of the current user.
    newlisting.image = {url,filename};
    await newlisting.save();
    req.flash("success" , "New Listing created !");
    res.redirect("/listings");
}

module.exports.renderEditForm = async (req,res)=>{
     let {id} = req.params;
   const listing = await Listing.findById(id);
    if(!listing){
     req.flash("error" , "Listing you requested for does not exists!");
     return res.redirect("/listings")
   }
   res.render("listings/edit.ejs" , {listing});
}

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    console.log(id);
    console.log("Hari bool");
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if(typeof req.file != "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;

    console.log(url , "..", filename);
    // listing = await Listing.findById(id);

    listing.image = {url,filename};
    console.log(listing.image);
    await listing.save();
    }
    else{
      console.log("listing.image is required");
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing = async (req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success" , "Listing Deleted !");
    res.redirect("/listings");
}
