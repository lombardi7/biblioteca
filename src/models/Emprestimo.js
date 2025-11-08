
import { sequelize } from "../config/database.js";
import {DataTypes} from "sequelize";

const Emprestimo = sequelize.define('Emprestimo',{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    data_emprestimo:{
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    data_devolucao:{
        type: DataTypes.DATE,
        allowNull: true
    },
    status:{
        type: DataTypes.ENUM('ativo', 'devolvido'),
        allowNull: false,
        defaultValue: 'ativo'
    }

})

export default Emprestimo