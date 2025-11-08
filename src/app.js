import { connectDB } from "./config/database.js"
import {Livro, Emprestimo, Usuario} from './models/index.js'
import livroRoute from './routes/livrosRoutes.js'
import express from 'express'
import cors from 'cors'

const PORTA = 3000

const app = express()

app.use(express.json())
app.use(cors())

app.get('/', (req , res) =>{
    res.send('Bem-vindo!')
})

app.use('/livros' , livroRoute)

async function iniciaServidor(){

    await connectDB();
    console.log ("conexão efetuada com sucesso")

    await Livro.sync({force: false});
    await Emprestimo.sync({force: false});
    await Usuario.sync({ force: false});

    console.log('Modelos carregados com sucesso!')

    app.listen(PORTA, () =>{
        console.log('servidor rodando')

    })
} 

iniciaServidor ()