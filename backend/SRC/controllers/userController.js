const User = require('../models/user');
const Rol = require('../models/rol');

const index =  async (req, res) => {
    try {
        const user = await User.find().select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ error : error.message});
    }
};

const show = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(400).json({ error: 'Usuario no encontrado'})
        res.json(user);
    } catch (error) {
        res.status(500).json({ error : error.message});
    }
};

const create = async (req, res) => {
    try {
        const {  rolId, ...rest } = req.body;
        const userData = { ... rest };
        
        if (rolId) {
            const rolDoc = await Rol.findById(rolId);
            if (!rolDoc) return res.status(400);json({error : 'Rol no en contrado'});
            userData.rolId = rolId;
            userData.rol = {nombre: rolDoc.nombre, descripcion: rolDoc.descripcion }; 
        }

        const newUser = new User(userData);
        const savedUser = await newUser.save();
        res.status(201).json(savedUser);
    } catch (error){
        res.status(400).json({ error: error.message });
    }
};

const update = async (req, res) => {
    try {
        const { rol, rolId, ...rest } = req.body;
        const setFields = { ...rest };

        if (rolId) {
            const rolDoc = await Rol.findById(rolId);
            if (!rolDoc) return res.status(400).json({ error: 'rol no encontrado'});
            setFields.rolId = rolId;
            setFields['rol.nombre'] = rolDoc.nombre;
            setFields['rol.descriocion'] = rolDoc.descripcion;
        } else if (rol) {
            if (rol.nombre !== undefined) setFields['rol.nombre'] = rol.nombre;
            if (rol.descripcion !== undefined) setFields['rol.descripcion'] = rol.descripcion;
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { $set: setFinelds },
            { new: true, runValidators: true }
        ).select('-password');
        if (!user) return res.status(404).json({ eror: 'usuario no en contrado'});
        res.json(user);
    } catch (erro) {
        res.status(400).json({ error: error.message })
    }
};

const destroy = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if(!user) return res.status(404).json({ error: 'Usuario no encontrado' });
        res.status(204).send;
    }catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    index,
    show,
    create,
    update,
    destroy
};