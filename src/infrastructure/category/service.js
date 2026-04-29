const db = require("../../db/models/index.js");
const {Categories} = db;

const allCategory = async() => {
    return await Categories.findAll()
}

const byIdCategory = async(id) => {
    return await Categories.findByPk(id)
}

const createCategory = async(body) => {
    return await Categories.create(body)
}

const updateCategory = async(id, body) => {
    const data = await Categories.findByPk(id);
    await data.update(body);
    return data;
}

const deleteCategory = async(id) => {
    return await Categories.destroy({
        where:{id}
    })
}
module.exports = {
       allCategory,
       byIdCategory,
       createCategory,
       updateCategory,
       deleteCategory
};
