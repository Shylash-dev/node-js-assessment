// src/models/department.model.js

module.exports = (sequelize, DataTypes) => {

    const Department = sequelize.define("Department", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        description: {
            type: DataTypes.STRING
        }

    });

    return Department;
};