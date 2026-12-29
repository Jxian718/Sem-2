const router = require("express").Router();
const user_controller = require("../controllers/user_controller");
const auth = require("../middlewares/auth");

router.post("/register", user_controller.register);
router.post("/login", user_controller.login);
router.get("/me", auth, user_controller.me);

module.exports = router;
