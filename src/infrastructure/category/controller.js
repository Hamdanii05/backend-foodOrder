const { resSukses, resError } = require("../../payload/payload.js");

const {
       allCategory,
       byIdCategory,
       createCategory,
       updateCategory,
       deleteCategory
} = require("./service.js");


const semuaKategori = async (req, res) => {
    try {
        const data = await allCategory();
        return resSukses(res, 200, "success", "Data kategori", data);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};

const kategoriId = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await byIdCategory(id);

        if (!data) {
            return resError(res, 404, "error", "Data kategori tidak ditemukan", null);
        }

        return resSukses(res, 200, "success", "Detail kategori", data);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};


const buatKategori = async (req, res) => {
    try {
        const { nama_category } = req.body;

        const body = {nama_category};

        const result = await createCategory(body);

        return resSukses(res, 201, "success", "Kategori berhasil ditambahkan", result);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};


const editKategori = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama_category} = req.body;

        const data = await byIdCategory(id);

        if (!data) {
            return resError(res, 404, "error", "Data kategori tidak ditemukan", null);
        }

        const body = {nama_category};

        const result = await updateCategory(id, body);

        return resSukses(res, 200, "success", "Data kategori berhasil diupdate", result);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};


const hapusKategori = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await byIdCategory(id);

        if (!data) {
            return resError(res, 404, "error", "Data kategori tidak ditemukan", null);
        }

        await deleteCategory(id);

        return resSukses(res, 200, "success", "Data kategori berhasil dihapus", null);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};

module.exports = {
    semuaKategori,
    kategoriId,
    buatKategori,
    editKategori,
    hapusKategori
};