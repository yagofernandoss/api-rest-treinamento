import { Request,Response } from "express"

type Tinstrutores = {
     id: number
     nome: string
     email: string
}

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
     }
]

export function listar (req:Request,res:Response){
     return res.status(200).json(instrutores)
}