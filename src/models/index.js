import Livro from './Livro.js'
import Emprestimo from './Emprestimo.js'
import Usuario from './Usuario.js'

Usuario.hasMany(Emprestimo,{
    foreignKey: 'id_usuario',
    as: 'emprestimos',
})

Livro.hasMany(Emprestimo,{
    foreignKey: 'id_livro',
    as: 'emprestimos'
})

Emprestimo.belongsTo(Usuario,{
    foreignKey: 'id_usuario',
    as: 'usuario',
});

Emprestimo.belongsTo(Livro,{
    foreignKey: 'id_livro',
    as: 'livro',
});

export {Livro, Emprestimo, Usuario};