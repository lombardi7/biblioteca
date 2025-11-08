import { Sequelize } from "sequelize";

const sequelize = new Sequelize ({
    dialect: 'sqlite',
    storage: './database/livraria.sqlite',
    logging: false
})

async function connectDB(){
    try{
        await sequelize.authenticate()
        console.log("a conexão foi estabelecida com sucesso")
    } catch (error) {
        console.log("conexão com o banco de dados falhou", error)

    }
}

export {sequelize, connectDB}