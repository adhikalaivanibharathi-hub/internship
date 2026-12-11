const mongoose = require("mongoose");

const formDataSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    fullname: String,
    phone: String,
    message: String

});

module.exports = mongoose.model("FormData", formDataSchema);