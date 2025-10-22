/*
    instruction: setup the registration schema according to the following requirements:
    - event: (ObjectId, ref: 'Event', required)
    - name: (String, required)
    - email: (String, required)
    - phone: (String, required)
    - registrationDate: (Date, default: Date.now)
*/
const { Schema, model, mongoose } = require("mongoose");

const registrationSchema = new Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  registrationDate: { type: Date, default: Date.now },
});

const Register = model("Register", registrationSchema);
module.exports = Register;
