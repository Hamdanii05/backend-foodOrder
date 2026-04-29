const db = require("../../db/models/index.js");
const {Food} = db;

const allFood = async() => {
    return await Food.findAll()
}

const byIdFood = async(id) => {
    return await Food.findByPk(id)
}

const createFood = async(body) => {
    return await Food.create(body)
}

const updateFood = async(id, body) => {
    const data = await Food.findByPk(id);
    await data.update(body);
    return data;
}

const deleteFood = async(id) => {
    return await Food.destroy({
        where:{id}
    })
}
module.exports = {
      allFood,
       byIdFood,
       createFood,
       updateFood,
       deleteFood
};
