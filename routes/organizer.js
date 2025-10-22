/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
const router = express.Router();
const {
  addOrganizers,
  getOrganizers,
  getOrganizer,
  updateOrganizer,
  deleteOrgainzer,
} = require("../controllers/organizer");

// add new
router.post("/", async (req, res) => {
  try {
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;

    if (!name || !bio || !contact) {
      return res.status(400).send({ message: "Please fill all the fields" });
    }
    res.status(200).send(await addOrganizers(name, bio, contact));
  } catch (error) {
    res.status(400).send({ message: "Unknown error" });
  }
});

// get all
router.get("/", async (req, res) => {
  try {
    const name = req.query.name;
    const bio = req.query.bio;
    const contact = req.query.contact;
    const orgainzers = await getOrganizers(name, bio, contact);
    res.status(200).send(orgainzers);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// get by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const organizer = await getOrganizer(id);
    res.status(200).send(organizer);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// update by id
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;

    if (!name || !bio || !contact) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    const orgainzers = await updateOrganizer(id, name, bio, contact);
    res.status(200).send(orgainzers);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});

// delete by id
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteOrgainzer(id);
    res.status(200).send({
      message: `Orgainzer with the ID of ${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res
      .status(400)
      .send({ message: "it has been deleted but theres an error.." });
  }
});

module.exports = router;
