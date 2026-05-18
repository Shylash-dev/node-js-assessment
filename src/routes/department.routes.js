// src/routes/department.routes.js

const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const {
    createDepartment,
    getDepartments
} = require("../controllers/department.controller");


router.use(authMiddleware);

router.post("/", createDepartment);

router.get("/", getDepartments);


module.exports = router;