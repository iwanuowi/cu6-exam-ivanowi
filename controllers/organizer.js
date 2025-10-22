/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/
const Organizer = require("../models/organizer");

const addOrganizers = async (name, bio, contact) => {
  const newOrganizer = new Organizer({ name, bio, contact });
  await newOrganizer.save();
  return newOrganizer;
};

const getOrganizers = async () => {
  return await Organizer.find().populate("name", "bio");
};

const getOrganizer = async (id) => {
  return await Organizer.findById(id).populate("name");
};

const updateOrganizer = async (id, name, bio, contact) => {
  const orgainzers = await Organizer.findByIdAndUpdate(
    id,
    { name, bio, contact },
    {
      new: true,
    }
  );
  return orgainzers;
};

const deleteOrgainzer = async (id) => {
  return await Organizer.findByIdAndDelete(id);
};

module.exports = {
  addOrganizers,
  getOrganizers,
  getOrganizer,
  updateOrganizer,
  deleteOrgainzer,
};
