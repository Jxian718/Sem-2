const express = require("express");
const venue_route = require("./routes/venue_route");
const event_route = require(`./routes/event_route`);
const mongoose = require(`mongoose`);
require(`dotenv`).config();

const app = express();
app.use(express.json());

const PORT = 3000;

app.use("/venues", venue_route);
app.use(`/events`, event_route);
app.use("/user", require("./routes/user_route"));
app.use("/bookings", require("./routes/booking_route"));

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));
