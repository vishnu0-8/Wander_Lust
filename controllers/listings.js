const Listing=require("../models/listing.js"); 
const axios = require("axios");

//index route
module.exports.index=async(req,res)=>{
    const { category } = req.query;
   let allListings;
   if (category) {
        allListings = await Listing.find({ category });
         if (allListings.length === 0) {
            req.flash("error", `No listings found for ${category}.`);
            return res.redirect("/listings");
        }
    } else {
        allListings = await Listing.find({});
    }

   res.render("listings/index.ejs",{allListings})
};


//new form route
module.exports.renderNewForm= (req,res)=>{
    res.render("listings/new.ejs");};


//show all listings
module.exports.showListings=async(req,res)=>{
 let {id}=req.params;
 const listing=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
 if(!listing){
        req.flash("error"," Listing  Does Not Exist!");
        res.redirect("/listings");
 }
 res.render("listings/show.ejs",{listing});
};

//Adding new Listing
module.exports.createListing=async(req,res,next)=>{
        // map section 
        const location = req.body.listing.location;
        const response = await axios.get(
        `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(location)}&apiKey=${process.env.GEOAPIFY_API_KEY}`);
        const geometry = response.data.features[0].geometry;
        // 
        let url=req.file.path;
        let filename=req.file.filename;
        console.log(url," ..",filename);
        const newListing=new Listing(req.body.listing);
        newListing.owner= req.user._id;
        newListing.image={url,filename};
        newListing.geometry = geometry;
        await newListing.save();
        console.log(req.body.listing.category);
        req.flash("success","New listing created");
        res.redirect("/listings");
    };

// render edit form 
module.exports.renderEditForm=async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    if(!listing){
        req.flash("error"," Listing  Does Not Exist!");
        res.redirect("/listings");
    }
    let originalIamgeUrl=listing.image.url;
    originalIamgeUrl = originalIamgeUrl.replace("/upload","/upload/w_250,h_300,c_fill")
    res.render("listings/edit.ejs",{listing,originalIamgeUrl});
};


//updating listing
module.exports.updateListing=async(req,res)=>{
    // map update section 
        const location = req.body.listing.location;
        const response = await axios.get(
        `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(location)}&apiKey=${process.env.GEOAPIFY_API_KEY}`);
        const geometry = response.data.features[0].geometry;
        // 
    let {id}=req.params;
    let listing= await Listing.findByIdAndUpdate(id,{...req.body.listing},{new:true});
    listing.geometry = geometry;
    if(typeof req.file !="undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    }
    await listing.save();

    req.flash("success","Listing updated");
    res.redirect(`/listings/${id}`);
};

module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    // console.log(deletedListing);
    req.flash("success","Listing Deleted")
    res.redirect("/listings");
}