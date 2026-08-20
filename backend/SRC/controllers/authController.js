const jwt = require('jsonwebtoken');
const User = require('../models/user');
const Rol = require('../models/rol');
const bcrypt = require('bcryptjs');

const signToken = (user) =>
    jwt.sign(
        {id: user._id, rol: user.rol.nombre },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN}
    );

const login = async(req, res) => {
    try{
        //comprobar las existencia de los parametros necesarios
        const { email, password } = req.body;
        // encuentras el usuario en el correo escrito
        const user = await User.findOne({ email });
        // si el usuario no existe 
        if (!user){
            return res.status(401).json({ error: 'el correo es invalido' });
        }
        const isMatch = await user.comparePassword(password);
        //si la contraceña esincorrecta
        if (!isMatch){
            return res.status(401).json({error : 'credenciales invalidas'});
        }
        //crear el token
        const token = signToken(user);
        const userResponse = user.toObject();
        delete userResponse.password;

        res.json({user: userResponse, token});
    }  catch (error) {
        res.status(500).json({ error: error.message});
    }
};

const register = async (req, res) => {
    try {
        const {username, email, password } = req.body;
        const defaultRol = await Rol.findOne({ nombre: 'admin'});
        const encrypt_password = await bcrypt.hash(password, 10);
        
        const newUser = new User({
            username,
            email,
            password: encrypt_password,
            rolId: defaultRol._id,
            rol: { nombre: defaultRol.nombre, descripcion: defaultRol.descripcion}
        })
         
        const savedUser = await newUser.save();
        
        const token = signToken(savedUser);

        const userResponse = savedUser.toObject();
        delete userResponse.password;

        res.status(201).json({user: userResponse, token});
    } catch(error) {
        res.status(400).json({error: error.mensaje})
    }  
};

module.exports = {
    login,
    register
};

/*const { json } = require("express");*/