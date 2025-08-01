// const mongoose = require("mongoose");
// const initData = require("./data.js");

// const Listing = require("../models/listings.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// main().then(()=>{
//     console.log("Connected to DB");
// }).catch((err)=>{
//     console.log(err);
// })


// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async ()=>{
//     await Listing.deleteMany({});
//     initData.data = initData.data.map((obj) => ({...obj, owner : "687e35ecd2cf59ce42d4ef8b"}))
//     await Listing.insertMany(initData.data);
//     console.log("Data was initialized");
// }

// initDB();

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listings.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
  console.log("Connected to DB");
}).catch((err) => {
  console.log(err);
});

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  initData.data = initData.data.map((obj) => ({
    ...obj,
    owner: new mongoose.Types.ObjectId("687e35ecd2cf59ce42d4ef8b") // ✅ convert string to ObjectId
  }));
  await Listing.insertMany(initData.data);
  console.log("Data was initialized");
};

initDB();
