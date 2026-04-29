'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Payment extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.belongsTo(models.Order, {
        foreignKey: "order_id",
        as: "order",
  });
}
  }
  Payment.init({
          metode_pembayaran: {
        type: DataTypes.ENUM("cash", "transfer", "e-wallet"),
        allowNull: false
      },
      status_pembayaran: {
        type: DataTypes.ENUM("pending", "paid", "failed"),
        allowNull: false
      },
      order_id: {
        type: DataTypes.INTEGER,
        references :{
          model:"orders",
          key:"id"
        },
        allowNull: false
      },
  }, {
    sequelize,
    modelName: 'Payment',
    tableName: 'payment'
  });
  return Payment;
};