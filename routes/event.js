/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
const router = express.Router();
const {
  addEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

// add event
router.post("/", async (req, res) => {
  try {
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    if (
      !title ||
      !organizer ||
      !date ||
      !location ||
      !category ||
      !description
    ) {
      return res.status(400).send({ message: "Please fill all the fields" });
    }
    res
      .status(200)
      .send(
        await addEvent(title, organizer, date, location, category, description)
      );
  } catch (error) {
    res.status(400).send({ message: "Unknown error" });
  }
});

// get all event
router.get("/", async (req, res) => {
  try {
    const title = req.query.title;
    const orgainzers = req.query.orgainzers;
    const date = req.query.date;
    const location = req.query.location;
    const category = req.query.category;
    const description = req.query.description;
    const page = req.query.page;
    const Event = await getEvents(
      title,
      orgainzers,
      date,
      location,
      category,
      description,
      page
    );
    res.status(200).send(Event);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});
// get event by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const event = await getEvent(id);
    res.status(200).send(event);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});
// update event
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    if (
      !title ||
      !organizer ||
      !date ||
      !location ||
      !category ||
      !description
    ) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }
    const events = await updateEvent(
      id,
      title,
      organizer,
      date,
      location,
      category,
      description
    );
    res.status(200).send(events);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// delete event
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteEvent(id);
    res.status(200).send({
      message: `Event with the ID of ${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "Error deleting game", error: err.message });
  }
});

module.exports = router;
