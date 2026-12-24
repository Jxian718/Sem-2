const express = require("express");   
const venue_route = require("./routes/venue_route");
const mongoose = require(`mongoose`);
require(`dotenv`).config();

const app = express();
app.use(express.json());

const PORT = 3000;

app.use("/venues", venue_route);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log(err));
