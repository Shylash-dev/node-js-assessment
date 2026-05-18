// src/controllers/department.controller.js

const { Department } = require("../models");


// CREATE DEPARTMENT

exports.createDepartment = async (req, res) => {

    try {

        const { name, description } = req.body;
        console.log("name.....", name);
        const existingDepartment = await Department.findOne({
            where: { name }
        });

        if (existingDepartment) {
            return res.status(400).json({
                message: "Department already exists"
            });
        }

        const department = await Department.create({
            name,
            description
        });

        res.status(201).json({
            message: "Department created successfully",
            department
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};


// GET ALL DEPARTMENTS

exports.getDepartments = async (req, res) => {

    try {

        const departments = await Department.findAll();

        res.json(departments);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};