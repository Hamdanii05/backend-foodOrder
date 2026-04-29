const db = require("../../db/models/index.js");
const {Order} = db;

const allOrders = async() => {
    return await Order.findAll()
}

const byIdOrder = async(id) => {
    return await Order.findByPk(id)
}

const createOrder = async(body) => {
    return await Order.create(body)
}

const updateOrder = async(id, body) => {
    const data = await Order.findByPk(id);
    await data.update(body);
    return data;
}

const deleteOrder = async(id) => {
    return await Order.destroy({
        where:{id}
    })
}
module.exports = {
    allOrders,
    byIdOrder,
    createOrder,
    updateOrder,
    deleteOrder
};
