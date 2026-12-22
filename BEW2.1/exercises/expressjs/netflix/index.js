const express = require(`express`);
const mongoose = require(`mongoose`);

const showRoutes = require("./routes/shows_routes");

const app = express();
const PORT = 3000;

app.use("/shows", showRoutes);

mongoose
  .connect(
    "mongodb+srv://jinxian26t_db_user:2iZywWZGiv87vQT1@b19-jinxian.dureo5u.mongodb.net/netflix",
  )
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () =>
      console.log(`Serrver is listening at http://localhost:${PORT}`),
    );
  })
  .catch((e) => console.log(e));
