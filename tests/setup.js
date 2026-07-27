require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../src/config/db");

beforeAll(async () => {
  await connectDB();
});

beforeEach(async () => {
  await mongoose.connection.collection("users").deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});