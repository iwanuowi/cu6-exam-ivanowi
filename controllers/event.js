/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/
const Event = require("../models/event");

async function addEvent(
  title,
  organizer,
  date,
  location,
  category,
  description
) {
  const newEvent = new Event({
    title: title,
    organizer: organizer,
    date: date,
    location: location,
    category: category,
    description: description,
  });

  await newEvent.save();
  return newEvent;
}

const getEvents = async (category, page = 1, itemsPerPage = 3) => {
  let filter = {};
  if (category) {
    filter.category = category;
  }
  return await Event.find(filter)
    .limit(itemsPerPage)
    .skip((page - 1) * itemsPerPage)
    .sort({ _id: -1 })
    .populate("title", "category");
};

const getEvent = async (id) => {
  return await Event.findById(id).populate("title");
};

const updateEvent = async (
  id,
  title,
  orgainzers,
  date,
  location,
  category,
  description
) => {
  const event = await Event.findByIdAndUpdate(
    id,
    { title, orgainzers, date, location, category, description },
    {
      new: true,
    }
  );
  return event;
};

const deleteEvent = async (id) => {
  return await Event.findByIdAndDelete(id);
};
module.exports = {
  addEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
};
