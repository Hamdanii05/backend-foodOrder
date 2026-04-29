'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Food extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Food.hasMany(models.OrderItems, {
        foreignKey: "food_id"
    });
      Food.belongsTo(models.Categories, {
        foreignKey: "category_id",
        as: "category"
      });
}
  }
  Food.init({
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER
      },
      nama_makanan: {
        type: DataTypes.STRING,
        allowNull:false
      },
      harga: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      deskripsi: {
        type: DataTypes.STRING,
        allowNull: false
      },
      foto: {
        type: DataTypes.STRING,
      },
      category_id: {
        type: DataTypes.INTEGER,
        allowNull:false,
        references :{
          model:"categories",
          key:"id"
        }
      },
  }, {
    sequelize,
    modelName: 'Food',
    tableName: "foods"
  });
  return Food;
};