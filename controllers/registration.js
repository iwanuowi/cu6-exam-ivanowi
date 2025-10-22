/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/
const Register = require("../models/registration");

const createRegistration = async (event, name, email, phone) => {
  const newRegistration = new Register({ event, name, email, phone });
  await newRegistration.save();
  return newRegistration;
};

const getRegistrationsByEvent = async (id) => {
  return await Register.findById(id);
};

module.exports = {
  createRegistration,
  getRegistrationsByEvent,
};
