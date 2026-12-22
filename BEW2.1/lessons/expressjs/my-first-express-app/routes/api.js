const express = require(`express`);

const router = express.Router();

//RouterLevel Middleware
router.use((req, res, next) => {
    console.log("Router-level middleware being executed")
    next()
}) //This middleware will only exexcute if you are accessing a route in this router.

//Route-Level Middleware
const routeLevelMiddleware = (req, res, next) => {
    console.log("Only /api/userr route will see this console log message")
    next()
}

router.get("/user", (req, res) => {
  res.send("User Page Route");
});

router.get("/user/:userId", (req, res) => {
  res.send(`User ID : ${req.params.userId}`);
});

module.exports = router;
