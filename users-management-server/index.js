const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const cors = require('cors');


app.use(cors());
app.use(express.json())
app.get('/',(req,res) => {
    res.send('Users server is running');
})


const users = [
    {id:1,name:'Toki',email:'mdnstoki@gmail.com'},
    {id:2,name:'yoki',email:'mdnstki@gmail.com'},
    {id:3,name:'zoki',email:'mdnstok@gmail.com'},
]

app.get('/users',(req, res)=>{
    res.send(users);
})


app.post('/users',(req,res) =>{
    console.log("users post method");
    console.log(req.body)
    const newUser = req.body
    newUser.id = users.length + 1;


    //add adata to the database
    users.push(newUser);


    res.send(newUser);
})


app.listen(port,()=>{
    console.log(`users server is running on port ${port}`);
})