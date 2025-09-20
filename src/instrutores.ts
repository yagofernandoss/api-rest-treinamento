import { Request,Response } from "express"

type Tinstrutores = {
     id: number
     nome: string
     email: string
}
let proximoIdentificador = 4   
const instrutores : Tinstrutores[] = [
     {
          id: 1,
          nome: 'Yago',
          email: 'yagofernandoss19@gmail.com'
     }, 
     {
          id: 2,
          nome: 'Marcos',
          email: 'marco.sfs.2006@hotmail.com'
     }, 
     {
          id: 3,
          nome: 'Thiago',
          email: 'thiagofernandoss19@gmail.com'
     }, 
     {
          id: 4,
          nome: 'Beatriz',
          email: 'beatrizsouza@gmail.com'
     },
     
]

export function listar (req:Request,res:Response){
     return res.status(200).json(instrutores)
}

export function detalhar (req:Request,res:Response){
     const {id} = req.params
     const instrutor = instrutores.find ((item) => {
          return item.id === Number (id)
     })
     if (!instrutor){
          return res.status(404).json({
               mensagem: 'Instrutor não encontrado'
          })
     }

      return res.status(200).json(instrutor)
}


export function cadastrar (req:Request,res:Response) {
     const {nome, email} = req.body

     const novoInstrutor = {
            id: proximoIdentificador++,
          nome,
          email
     }

     instrutores.push(novoInstrutor)

     res.status(201).json(novoInstrutor)
     return res.send('chegou no controlador')
}

export function atualizar (req:Request,res:Response) {
     const {id} = req.params
     const {nome, email} = req.body

     const instrutor = instrutores.find ((item) => {
          return item.id === Number (id)
     })
     if (!instrutor){
          return res.status(404).json({
               mensagem: 'Instrutor não encontrado'
          })
     }
     instrutor.nome = nome
     instrutor.email = email

      return res.status(204).send()
     }

export function excluir (req:Request,res:Response) {
     const {id} = req.params

     const instrutorIndice = instrutores.findIndex ((item) => {
          return item.id === Number (id)
     })
     if (instrutorIndice === -1){
          return res.status(404).json({
               mensagem: 'Instrutor não encontrado'
          })
     }
     instrutores.splice(instrutorIndice, 1)

      return res.status(204).send()
     }
