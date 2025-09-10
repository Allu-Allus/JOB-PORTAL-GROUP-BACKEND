//1. import json server file
const jsonServer = require("json-server")

//2. create a server
const JobPortal = jsonServer.create()

//5. middleware to parse json format
const middleware = jsonServer.defaults()

//7. set up path to store data
const router = jsonServer.router("db.json")

//6. use middleware
JobPortal.use(middleware)
JobPortal.use(router)

//3. router
const PORT = 4000 || process.env.PORT

//4. listen to the request from the frontend to resolve the request
JobPortal.listen(PORT,()=>{
    console.log(`JobPortal is running successfully at port number ${PORT}`);
    
})