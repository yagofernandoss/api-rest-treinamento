import { Router } from 'express'
import { atualizar, cadastrar, detalhar, excluir, listar } from './instrutores'


const rotas = Router()

//listar todos os instrutores
rotas.get('/instrutores',listar)
//detalhar as informações de um instrutor
rotas.get('/instrutores/:id',detalhar)
//cadastrar instrutor
rotas.post('/instrutores',cadastrar)
//editar um instrutor
rotas.put('/instrutores/:id', atualizar )
//excluir um instrutor
rotas.delete('/instrutores/:id',excluir)









//cadastrar uma aula para um instrutor
//excluir uma aula para um instrutor

export default rotas 