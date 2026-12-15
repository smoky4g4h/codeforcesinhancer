const express = require('express');
const path  = require('path');

const app = express();
const Port  = process.env.Port || 2345;

app.use(express.json());


app.get('/', (req,res)=>{
    
    res.send('Hii from backend');

})


app.listen(Port, ()=>{
    console.log(`Server is running on port ${Port}`);
})