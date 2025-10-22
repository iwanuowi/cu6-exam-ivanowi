/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/
const express = require("express");
const router = express.Router();
const {
  createRegistration,
  getRegistrationsByEvent,
} = require("../controllers/registration");

// add new
router.post("/", async (req, res) => {
  try {
    const event = req.body.event;
    const name = req.body.name;
    const email = req.body.email;
    const phone = req.body.phone;
    const registrationDate = req.body.registrationDate;

    if (!event || !name || !email || !phone || !registrationDate) {
      return res.status(400).send({ message: "Please fill all the fields" });
    }
    res
      .status(200)
      .send(
        await createRegistration(event, name, email, phone, registrationDate)
      );
  } catch (error) {
    res.status(400).send({ message: "Unknown error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const register = await getRegistrationsByEvent(id);
    res.status(200).send(register);
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "unknown error" });
  }
});
module.exports = router;
