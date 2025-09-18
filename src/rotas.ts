import { Router } from 'express'
import { detalhar, listar } from './intrutores'


const rotas = Router()

//listar todos os instrutores
rotas.get('/instrutores',listar)

rotas.get('/instrutores/:id',detalhar)




//detalhar as informações de um instrutor
//cadastrar instrutor
//editar um instrutor
//excluir um instrutor

//cadastrar uma aula para um instrutor
//excluir uma aula para um instrutor

export default rotas 