const Rol = require('../models/rol');

const index = async (req, res) => {
    try {
        const roles = await Rol.find();
        res.json(roles);
    } catch (error){
        res.status(500).json({ error: error.menssage});
    }
}

const show = async (req, res) => {
    try {
        const rol = await Rol.findById(req.params.id);
        res.json(roles);
    } catch (error){
        res.status(500).json({ error: error.menssage});
    }
}

const create = async (req, res) => {
    try {
        const newRol = new Rol(req.dody);
        const roles = await newRol.save();
        res.status(201).json(savedRol);
    } catch (error){
        res.status(400).json({ error: error.menssage});
    }
}

const update = async (req, res) => {
    try {
        const rol = await Rol.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            ronValidators: true
        });
    } catch (error){
        res.status(400).json({ error: error.menssage});
    }
}

const destroy = async (req, res) => {
    try {
        const rol = await Rol.findByIdAndDelete(req.params.id, req.body,);
        res.status(204).send();
    } catch (error){
        res.status(400).json({ error: error.menssage});
    }
}

module.exports = {
    index,
    show,
    create,
    update,
    destroy,
};