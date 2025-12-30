require('dotenv').config();
const mongoose = require("mongoose");

module.exports = async function connectDB() {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("✅ Conectado a MongoDB con Mongoose");
    }
  } catch (err) {
    console.error("❌ Error al conectar a MongoDB:", err);
    process.exit(1);
  }
};
