const { Employee, Department } = require("../models");
const { Op } = require("sequelize");

exports.createEmployee = async (req, res) => {
    try {
        const employee = await Employee.create(req.body);

        res.status(201).json(employee);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getEmployees = async (req, res) => {
    try {
        const { search, department, status } = req.query;

        let whereClause = {};

        if (search) {
            whereClause.name = {
                [Op.like]: `%${search}%`
            };
        }

        if (department) {
            whereClause.department = department;
        }

        if (status) {
            whereClause.status = status;
        }

        const employees = await Employee.findAll({
            where: whereClause,
            include: [{
                model: Department,
                attributes: ["name"]
            }]
        });

        res.json(employees);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findByPk(
            req.params.id, {
            include: [{
                model: Department,
                attributes: ["name"]
            }]
        });

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(employee);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        await employee.update(req.body);

        res.json({
            message: "Employee updated",
            employee
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        await employee.destroy();

        res.json({
            message: "Employee deleted"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};