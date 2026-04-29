'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {

      // User punya banyak Order
      User.hasMany(models.Order, {
        foreignKey: "user_id",
        as: "orders"
      });

    }
  }

  User.init({
    username: {
      type: DataTypes.STRING(50),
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
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM("admin", "customer"),
      defaultValue: "customer",
      allowNull: true
    },
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'user',
    timestamps: true
  });

  return User;
};