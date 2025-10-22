const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(express.json());

// instruction: setup cors
app.use(cors());
// instruction: setup MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/event")
  .then(() => console.log(" MongoDB connected"))
  .catch((err) => console.error(" MongoDB connection error:", err));

// instruction: setup routes
const eventRouter = require("./routes/event");
app.use("/event", eventRouter);
const organizerRouter = require("./routes/organizer");
app.use("/organizer", organizerRouter);
const registrationRouter = require("./routes/registration");
app.use("/registration", registrationRouter);

app.get("/", (req, res) => {
  res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () =>
  console.log(`Server started on  http://localhost:${port}`)
);
