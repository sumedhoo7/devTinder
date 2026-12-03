console.log("starting a new project")

const express = require("express")

const app = express()

//taking requests
//This function is called as request handler
// app.use("/",function(req,res){
//     res.send("Hello from server")
// })

// app.use("/hello", function(req,res){
//     res.send("Hello hello from server")
// })

// app.use("/test", function(req,res){
//     res.send("Hello test from server")
// })


//This will only handles USER requests
// app.use("/user", function(req,res){
//     res.send({firstName:'Goli', lastName:'bahatkar', age: '09'})
// })

app.get("/user", function(req,res){
    res.send({firstName:'Goli', lastName:'bahatkar', age: '09'})
})

app.get("/user/:id", function(req,res){
    console.log('TESTING ID', req.params.id)
    res.send({firstName:'Goli', lastName:'bahatkar', age: '09', id: req.params.id})
})

app.post("/user", function(req,res){
    res.send('Data saved successfully')
})

app.delete("/user", function(req,res){
    res.send('Data deleted successfully')
})

//port is listening and server started on 3000
app.listen(3000, () => {
    console.log("Server is successfully listening on port 3000")
})