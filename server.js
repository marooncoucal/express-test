const express = require('express')
const app = express()

app.set('view engine', 'ejs')
app.use(logger)

app.get('/', (req, res) => {
    console.log('Here')
    // res.status(500).send('Error 500')
    // res.json({message:"Error"})
    res.render('index', { text1: 'World' })
})

const userRouter = require('./routes/users')
// const postsRouter = require('./routes/posts')

app.use('/users', userRouter)
// app.use('/posts', useRouterPosts)

function logger(req, res, next) {
    console.log(req.originalUrl)
    next()
}

app.listen(3000)