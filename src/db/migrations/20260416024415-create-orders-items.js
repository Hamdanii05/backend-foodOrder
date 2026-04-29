'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('orders-items', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull:false
      },
      harga: {
        type: Sequelize.INTEGER,
        allowNull:false
      },
      order_id: {
        type: Sequelize.INTEGER,
        allowNull:false,
        references :{
          model:"orders",
          key:"id"
        }
      },
      food_id: {
        type: Sequelize.INTEGER,
        allowNull:false,
        references :{
          model:"foods",
          key:"id"
        }
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('orders-items');
  }
};