const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
    userId: String,
    channelId: String,
    status: { type: String, default: "Open" },
    claimedBy: { type: String, default: null },
    staffInvolved: { type: [String], default: [] }
});

module.exports = mongoose.model("Ticket", ticketSchema);
