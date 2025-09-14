const express = require('express')
const userRouter = require("./users")
const accRouter = require("./account")

const router = express.Router();

router.use("/user", userRouter) // localhost:3000/api/v1/user/signup
router.use("/account", accRouter)

module.exports = router;