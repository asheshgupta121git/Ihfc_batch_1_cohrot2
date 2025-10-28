const express = require('express');
const cors = require('cors');

const app  = express();

app.use(express.json());
app.use(cors());


//smaple api 
app.get('/api/message',(req, res)=>{
    res.json({reply : "this is msg form backend to frontned"});
})

app.listen(3000, function (){
    console.log("server is running on port 3000");
})