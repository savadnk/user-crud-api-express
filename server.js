let express = require('express')
let dotenv = require('dotenv')
let path = require('path')

dotenv.config()
let app = express()

let port = process.env.PORT || 5000

app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended : true }))

let userRoutes = require('./routes/userRoutes')
app.use('/api/auth', userRoutes)

let connectDB = require('./config/db')
connectDB();

app.listen(port, () => {
    console.log(`server running on port ${port}`)
})










