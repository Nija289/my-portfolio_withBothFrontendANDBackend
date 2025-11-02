import express from "express";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/signin", authCtrl.signin);
router.post("/signout", authCtrl.signout);

// Example protected route
router.get("/protected", authCtrl.requireSignin, (req, res) => {
  res.json({ message: "Access granted", user: req.auth });
});

export default router;