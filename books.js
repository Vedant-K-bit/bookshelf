const express = require('express')
const app = express()
const createModel = require('./models/book')
const dbConnection = require('./config/db')

app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(express.static("public"))

app.set("view engine" , 'ejs')

const createMiddleware = async (req, res, next) => {
    const {title, author, page} = req.body
    await createModel.create({
        title : title,
        author : author,
        page : page
    })
    next()
}

app.get("/", (req, res) => {
    res.render('homepage')
})

app.get("/choice", (req, res) => {
    res.render('choice')
})

app.get("/create", (req, res) => {
    res.render('create')
})

app.get("/read", (req, res) => {
     createModel.find().then((books) =>{
        res.send(books)
     })
})

app.post("/new", createMiddleware,(req, res) => {
   createModel.find().then((books) => {
    res.send(books)
   })
})

app.get("/updatedetails", (req, res) => {
    res.render('updatedetails')
})

app.post("/updated", async (req, res) => {
    const {title, page} = req.body
   await createModel.findOneAndUpdate({
     title : title
   }, {
     page : page 
   })

   createModel.find().then((books) => {
    res.send(books)
   })
})

app.get("/deletedetails", (req, res) => {
    res.render('deletedetails')
})
app.post("/deleted", async (req, res) => {
    const {title} = req.body
    await createModel.findOneAndDelete({
    title : title
   })


   createModel.find().then((books) => {
    res.send(books)
   })
})


app.listen(3000)