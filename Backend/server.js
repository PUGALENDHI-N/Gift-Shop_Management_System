// existing imports
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Admin = require("./models/admin");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

/* ===== CREATE PERMANENT ADMIN ===== */
const createAdmin = async () => {
  const admin = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
  if (!admin) {
    const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    await Admin.create({
      email: process.env.ADMIN_EMAIL,
      password: hashed,
    });
    console.log("Permanent admin created");
  }
};
createAdmin();

/* ===== ROUTES ===== */
app.use("/api/auth", require("./routes/authRoutes"));     // Admin & User login/register
app.use("/api/products", require("./routes/productRoutes")); // Product management
app.use("/api/orders", require("./routes/orderRoutes"));   // Orders (name, phone, address, COD)


/* ===== START SERVER ===== */
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
