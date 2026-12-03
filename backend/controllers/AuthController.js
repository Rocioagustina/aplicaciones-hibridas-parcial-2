import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import User from '../models/userModel.js';

dotenv.config();

const SECRET_KEY = process.env.SECRET_KEY;

class AuthController {
    async register( req, res) {
        try {
            const { name, email, password } = req.body;

            if( !name || !email || !password){
                return res.status(400).json({
                    message: 'Faltan parametros obligatorios: name, email y password'
                })
            }

            if( name.trim().length < 2 ){
                return res.status(400).json({
                    message: 'El nombre debe tener al menos 2 caracteres'
                })
            }

            const emailValido = /^\S+@\S+\.\S+$/.test(email);
            if( !emailValido ){
                return res.status(400).json({
                    message: 'El email no es válido'
                })
            }

            if( password.length < 4 ){
                return res.status(400).json({
                    message: 'La contraseña debe tener al menos 4 caracteres'
                })
            }

            const exists = await User.findOne( { email: email.toLowerCase() });
            if( exists) {
                return res.status(400).json({
                    message: 'El usuario ya existe',
                    data: {}
                })
            }

            const hashedPassword = await bcrypt.hash( password, 10 );
            const newUser = await User.create({
                name,
                email,
                password: hashedPassword
            })

            const data = {
                id: newUser._id,
                email: newUser.email
            }

            res.status(201).json({
                message: 'success',
                data
            })

        } catch (error) {
            if( error.name === 'ValidationError'){
                return res.status(400).json({
                    message: error.message
                })
            }
            console.log( error);
            return res.status(500).json({
                message: error.message
            })
        }
    }
    async login( req, res) {
        try {
            const { email, password } = req.body;

            if( !email || !password){
                return res.status(400).json({
                    message: 'Faltan parametros obligatorios: email y password'
                })
            }

            const user = await User.findOne( { email: email.toLowerCase() });
            if( !user) {
                return res.status(401).json({
                    message: 'Credenciales Invalidas'
                })
            }

            const isValid = await bcrypt.compare( password, user.password );

            if( !isValid){
                return res.status(401).json({
                    message: 'Credenciales Invalidas'
                })
            }

            const payload = {
                id: user._id,
                name: user.name,
                role: user.role
            }

            const token = jwt.sign(
                payload,
                SECRET_KEY,
                { expiresIn: '1h'}
            );

            res.json({
                message: 'Credenciales Correctas!',
                token
            })

        } catch (error) {
            console.log( error);
            return res.status(500).json({
                message: error.message
            })
        }
    }
}

export default AuthController;