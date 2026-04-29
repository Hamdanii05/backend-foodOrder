'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Categories extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.hasMany(models.Food, {
        foreignKey: "category_id",
        as: "foods",
  });
}
  }
  Categories.init({
    nama_category: {
        type: DataTypes.STRING(20),
        allowNull: false
      },

  },
  
   {
    sequelize,
    modelName: 'Categories',
    tableName: 'categories'
  });
  return Categories;
};