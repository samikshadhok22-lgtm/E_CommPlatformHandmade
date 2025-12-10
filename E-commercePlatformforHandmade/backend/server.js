
const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://samikshadhok:samiksha@123@desietsy.7aqwt95.mongodb.net/")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
const express = require('express');
const app = express();
const PORT = 5000;
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend running successfully!");
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.use("/api/artisan", require("./routes/artisanRoutes"));
app.use('/uploads', express.static('uploads'));
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
const orderController = require("./controllers/orderController");
app.use("/api/orders",require("./routes/orderRoutes"));
const connectDB = require('./config/db');
connectDB();


require('dotenv').config();
const express = require('express');



app.listen(5000, ()=> {
    console.log("Server Running on port 5000");
});
