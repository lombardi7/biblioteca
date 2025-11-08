import { sequelize } from "../config/database.js";
import { DataTypes } from "sequelize";

const Usuario = sequelize.define('usuario',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoiIncrement: true
    },
    nome:{
        type: DataTypes.STRING,
        allowNull: false
    },
    emaill:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate:{
            isEmail: true
        }
    },
    telefone:{
        type: DataTypes.STRING,
        allowNull: false
    },
    tipo_usuario:{
        type: DataTypes.ENUM('aluno','professor','administrador'),
        defaultValue: 'aluno'
    }
})

export default Usuario