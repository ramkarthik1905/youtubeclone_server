import express from 'express'

const route = express.Router()

route.post('/addTodo', addTodo)
route.get('/getTodo', getTodo)
route.put('/updatetodo', updateTodo)
route.delete('/deletetodo', deleteTodo)