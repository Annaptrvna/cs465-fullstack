const jwt = require("jsonwebtoken"); // Enable JSON Web Tokens
const express = require("express");
const router = express.Router();

const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");
// Method to authenticate our JWT
// Method to authenticate our JWT
function authenticateJWT(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (authHeader == null) {
    console.log("Auth Header Required but NOT PRESENT!");
    return res.sendStatus(401);
  }

  let headers = authHeader.split(" ");

  if (headers.length < 2 || headers[0] !== "Bearer") {
    return res.sendStatus(401);
  }

  const token = headers[1];

  if (token == null) {
    console.log("Null Bearer Token");
    return res.sendStatus(401);
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.auth = verified;
    next();
  } catch (err) {
    return res.sendStatus(401);
  }
}

router.route("/register").post(authController.register);

// define route for login endpoint
router.route("/login").post(authController.login);

router
  .route("/trips")
  .get(tripsController.tripsList)
  .post(authenticateJWT, tripsController.tripsAddTrip);

router
  .route("/trips/:tripCode")
  .get(tripsController.tripsFindByCode)
  .put(authenticateJWT, tripsController.tripsUpdateTrip);

module.exports = router;
