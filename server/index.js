
import express from "express"
import mongoose from 'mongoose'
import { page } from "./routes/notes.js"
import path from "path"
import { contact } from "./routes/Contacts.js"
import { errorMiddle } from "./errormidlle/error.js"
import cors from 'cors'
import { Users } from "./models/User.js"
const  mongourl="mongodb://localhost:27017/clone"
//const a=await mongoose.connect("mongodb://localhost:27017/")
await mongoose.connect(mongourl).then(()=>console.log("Connected ")).catch((e)=>console.log(e.message))

import http from "http";
import { setupSocket } from "./Socket/Socketio.js"



const app = express()
const port = 3000



const corsan={
  origin:" http://localhost:5174",
methods:"GET,POST,PUT,DELETE,PATCH,HEAD",

credential:true
}
const serve=  http.createServer(app)

setupSocket(serve)


app.use(express.json())
app.use(express.static(path.resolve("./public")));
app.use(cors(corsan))

//console.log(corsan)

app.use("/notes",page)
app.use("/contact",contact)


//app.use(errorMiddle)
app.get('/about', async (req, res) => {
  
    res.send("about ");
 
});



app.get('/about/:slug', (req, res) => {
  console.log(req.params); // should log: { slug: 'saad' }:is params where we write and give more rout in about
   
    // we want to searach something and query params
  res.send(`hello ${req.params.slug}`);
});





serve.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})











 /*
import express from 'express'
import mongoose from 'mongoose'
import { User } from './models/User.js'
import { Static } from 'vue'
import { notes } from './routes/notes.js'

const  mongourl="mongodb://localhost:27017/data"
//const a=await mongoose.connect("mongodb://localhost:27017/")
await mongoose.connect(mongourl).then(()=>console.log("Connected ")).catch((e)=>console.log(e.message))

const app = express()
const port = 3000




app.get('/', async (req, res) => {
 
    const user = new User({name:"faraz", email:"faraz@gmai" ,password:"113"});
user.save()
; // ✅ Save to DB
console.log(user)
  
});
app.use("/notes", notes);

app.get('/about', async (req, res) => {
  
    res.send("about ");
 
});



app.get('/about/:slug', (req, res) => {
  console.log(req.params); // should log: { slug: 'saad' }:is params where we write and give more rout in about
    console.log(req.query); // should log: { q: 'saad', region: 'asia' } ?q= means 
    // we want to searach something and query params
  res.send(`hello ${req.params.slug}`);
});

// Start the server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
  
});


// es 6 module vesion
/*
import {a} from './module.js'

import saad from './module.js'


console.log(saad.g)


console.log(a)
*/

// common js version

/*
const c=require("./module.js")


const a=2
console.log(a)

console.log(c)


console.log(c.d)
*/