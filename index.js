//YEH SARA BACKEND HI JAVA SCRIPT HI HAI SO NO NEED TO WORRY JUST USING OF CALL BACK FUNCTIONS AND FULLY JAVA SCRIPT 

const express = require("express")//actually thi is another style for writting the backend the other one is import 
const app = express()
require('dotenv').config() // or import 'dotenv/config' if you're using ES6

console.log(process.env)
port = 3000
const data = {
    "Name": "Madhav Beri",
    "Hackathons attended": "2",
    "Current Highest Position": "Top 30 ",
    "Winner": "None"
}

app.get('/', (req, res) => {
    res.send("Hello world")

})
app.get('/chai', (req, res) => {
    res.send('<h1> Garma garam chai is ready to serve now</h1>')
})
app.get('/youtube', (req, res) => {
    res.send('<h2><href>https.google.com</href></h2>')
})
app.get('/getmydata', (req, res) => {
    res.json(data)
})
//EITHER THE RES.JSON CAN SEND THE FULL DATA OR IT CAN SEND THE DIRECT LY THE OBJECT THAT IS STORED IN THE VARIABLE

app.listen(process.env.port, () => {
    console.log(`Listening on port number ${port}`)
})






console.log("Hello world ");
console.log("For the backend we need to build the express ")