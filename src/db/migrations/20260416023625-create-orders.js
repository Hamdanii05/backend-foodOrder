'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('orders', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      total_harga: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM("pending", "diproses", "selesai", "dibatalkan"),
        defaultValue: "pending",
        allowNull: false
      },
      user_id: {
        type: Sequelize.INTEGER,
        allowNull:false,
        references :{
          model:"user",
          key:"id"
        }
      },
      address_id: {
        type: Sequelize.INTEGER,
        allowNull:false,
        references :{
          model:"address",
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
    await queryInterface.dropTable('orders');
  }
};