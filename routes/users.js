const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.send('users list')
})

// static params above dynamic, cuz they'll get called if no other condition is specified
router.get('/new', (req, res) => {
    res.send('user new form')
})

router.post('/', (req, res) => {
    res.send('Create User')
})

// dynamic parameter - changes depending on the request of URL
router.get('/:id', (req, res) => {
    req.params.id
    res.send(`Get User with ID ${req.params.id}`)
})

router
    .route('/:id')
    .get((req, res) => {
        console.log(req.user.name)
        res.send(`Get User with ID ${req.params.id}`)
    })
    .put((req, res) => {
        res.send(`Get User with ID ${req.params.id}`)
    })
    .post((req, res) => {
        res.send(`Get User with ID ${req.params.id}`)
    })


const users = [{ name: "Ann" }, { name: "Kate" }, { name: "John" }]

//whenever it get id in URL
//param is middleware - runs between request to server and response to user
router.param("id", (req, res, next, id) => {
    req.user = users[id]
    next() //let's other funcs run after this middleware
})


module.exports = router