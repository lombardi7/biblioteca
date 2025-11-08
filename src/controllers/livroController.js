import Livro from '../models/Livro.js'

class livroController {

    static async create(req, res) {

        try {
            const { titulo, autor, ano, genero, quantidade_total } = req.body

            if (!titulo || !autor || !ano || !genero || !quantidade_total) {
                res.send(401).json({ mensagem: 'Todos os campos sao obrigatorios!' })
                return;
            }
            const novoLivro = await Livro.create({
                titulo,
                autor,
                ano,
                genero,
                quantidade_total,
                quantidade_disponivel: quantidade_total,

            });

            res.send(201).json({ mensagem: novoLivro })


        } catch (error) {
            console.log(error)
            if (error.name === "SequelizeUniqueConstraintError") {
                res.send(501).json({ mensagem: "já existe um livro com esse nome" })
            }
            res.send(500).json({ mensagem: "O servidor está dando erro" })
        }

    }
}

export default livroController