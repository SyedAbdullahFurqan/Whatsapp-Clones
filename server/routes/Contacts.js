

import express from 'express'
import { con } from '../middleware/Data.js'
import {  allMessage, getAll, select, sendMessage } from '../Controller/Message.js'


const route=express.Router()


route.post( '/',con ,getAll)
route.get('/user/:id',con,select)
route.post('/user/edits',con,sendMessage)
route.get('/user/message/:id',con,allMessage)
 export  const contact=route