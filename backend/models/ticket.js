const mongoose = require("mongoose");


const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
    },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Resolved"],
      default: "Open",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // created_at: {
    //   type: Date,
    //   default: Date.now,
    // },

    // updated_at: {
    //   type: Date,
    //   default: Date.now,
    // },
  },
  { timestamps: true },
);

const Ticket = mongoose.model("Ticket", ticketSchema);
module.exports = Ticket;
