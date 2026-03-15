const express = require("express")
const app = express()

app.set("view engine","ejs")

const posts=[
    {
        title:"First Post",
        content:"This is my first Blog",
        author:"Arsh",
        date:"14 March 2025"
    },

    {
        title:"Second Post",
        content:"Learning Backend is so much fun",
        author:"Arsh",
        date:"14 March 2025"
    },

    {
        title:"Third Post",
        content:"Node and Express are so powerful",
        author:"Arsh",
        date:"15 March 2025"
    }
]

app.use(express.urlencoded({ extended: true }))

app.get("/",(req,res)=>{
    res.render("home",{posts})
})

app.get("/about",(req,res)=>{
    res.render("about")
})

app.get("/contact",(req,res)=>{
    res.render("contact")
})

app.get("/create",(req,res)=>{
    res.render("create")
})

app.post("/posts", (req, res) => {

    const newPost = {
        title: req.body.title,
        content: req.body.content,
        author: req.body.author,
        date: req.body.date
    }

    posts.push(newPost)

    res.redirect("/")
})

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})