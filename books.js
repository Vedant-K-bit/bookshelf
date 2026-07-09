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

app.post("/new", createMiddleware,(req, res) => {
   createModel.find().then((books) => {
    res.send(books)
   })
})


app.listen(3000)