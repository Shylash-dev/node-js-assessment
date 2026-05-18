module.exports = (sequelize, DataTypes) => {
    const Employee = sequelize.define("Employee", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        employeeId: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false
        },

        departmentId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },

        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },

        mobileNumber: {
            type: DataTypes.STRING,
            allowNull: false,
            validate: {
                len: [10, 10]
            }
        },

        department: {
            type: DataTypes.STRING,
            allowNull: false
        },

        joiningDate: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },

        status: {
            type: DataTypes.ENUM("Active", "Inactive"),
            defaultValue: "Active"
        }
    });

    return Employee;
};