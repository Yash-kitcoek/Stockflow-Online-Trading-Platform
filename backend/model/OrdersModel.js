const mongoose = require("mongoose");

const OrdersSchema = new mongoose.Schema(
  {
    name: String,
    qty: Number,
    price: Number,
    mode: String,
  },
  { timestamps: true }
);

const OrdersModel = mongoose.model("order", OrdersSchema);

module.exports = { OrdersModel };
