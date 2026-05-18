const sequelize = require("../config/db");
const { DataTypes } = require("sequelize");

const EmployeeModel = require("./employee.model");
const UserModel = require("./user.model");
const DepartmentModel = require("./department.model");


const Employee = EmployeeModel(sequelize, DataTypes);
const User = UserModel(sequelize, DataTypes);
const Department = DepartmentModel(sequelize, DataTypes);


// ASSOCIATIONS

Department.hasMany(Employee, {
    foreignKey: "departmentId"
});

Employee.belongsTo(Department, {
    foreignKey: "departmentId"
});

module.exports = {
    sequelize,
    Employee,
    User,
    Department
};