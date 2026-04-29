const {resSukses, resError} = require("../../payload/payload.js");
const bcrypt = require("bcrypt")
const {
    allUser,
    byIdUser,
    createUser,
    updateUser,
    deleteUser
} = require("./service.js");

const semuaUser = async(req, res) => {
    try {
        const data = await allUser();
        return resSukses(res, 200, "success", "Data user", data);

    } catch (error) {
        return resError(res, 500, "error", error.message)
    }
}

const userId = async(req,res) => {
    try {
        const {id} = req.params;
        const data = await byIdUser(id);

        if (!data) {
            return resError(res, 404, "error", "Data tidak ditemukan", null);
        }
        return resSukses(res, 200, "success", "Data berdasarkan Id", data)

    } catch (error) {
        return resError(res, 500, "error", error.message)
    }
}

const buatUser = async (req, res) => {
    try {
        const { username, email, password, role} = req.body;

        const hashed = await bcrypt.hash(password, 13);

        const body = {username, email, password : hashed, role};
        const result = await createUser(body);
        return resSukses(res, 201, "success", "Data berhasil ditambahkan", result);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};

const editUser = async (req, res) => {
    try {
        const {id} = req.params;
        const { username , email, password, role} = req.body;

        const data = await byIdUser(id);
        if (!data) {
            return resError(res, 404, "error", "Data ID tidak ditemukan", null);
        }
        const hashed = await bcrypt.hash(password, 13);

        const body = { username, email, password:hashed, role };
        const result = await updateUser(id, body);
        
        return resSukses(res, 200, "success", "Data berhasil diupdate", result);
    } catch (error) { 
        return resError(res, 500, "error", error.message);
    }
};

const hapusUser = async (req, res) => {
    try {
        const {id} = req.params;
        const data = await byIdUser(id);

        if (!data) {
            return resError(res, 404, "error", "Data tidak ditemukan", null);
        }

        await deleteUser(id);

        return resSukses(res, 200, "success", "Data berhasil dihapus", null);
    } catch (error) {
        return resError(res, 500, "error", error.message);
    }
};

module.exports = {
    semuaUser, 
    buatUser, 
    userId,
    hapusUser,
    editUser
};
