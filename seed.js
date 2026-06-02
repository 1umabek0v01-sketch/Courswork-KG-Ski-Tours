require("dotenv").config();

const mongoose = require("mongoose");
const fs = require("fs");

const Tour = require("./models/Tour");

mongoose.connect(process.env.MONGODB_URI);

const tours = JSON.parse(
  fs.readFileSync("./data/tours.json", "utf-8")
);

async function seed() {
  try {
    await Tour.deleteMany();

    await Tour.insertMany(tours);

    console.log("✅ Туры добавлены в MongoDB");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seed();