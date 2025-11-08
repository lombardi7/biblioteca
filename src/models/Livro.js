import { sequelize } from "../config/database.js";
import {DataTypes} from "sequelize";

const Livro = sequelize.define('Livro',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    },
    autor: {
        type: DataTypes.STRING,
        allowNull: false
    },
    genero: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ano:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantidade_total:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantidade_disponivel:{
        type: DataTypes.INTEGER,
        allowNull: false
    },
}) ;

export default Livro