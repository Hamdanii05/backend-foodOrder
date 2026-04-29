const db = require("../../db/models/index.js");
const {Address} = db;

const allAddress = async() => {
    return await Address.findAll()
}

const byIdAddress = async(id) => {
    return await Address.findByPk(id)
}

const createAddress = async(body) => {
    return await Address.create(body)
}

const updateAddress = async(id, body) => {
    const data = await Address.findByPk(id);
    await data.update(body);
    return data;
}

const deleteAddress = async(id) => {
    return await Address.destroy({
        where:{id}
    })
}
module.exports = {
      allAddress,
       byIdAddress,
       createAddress,
       updateAddress,
       deleteAddress
};
