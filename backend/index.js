const express = require('express');
const path  = require('path');

const app = express();
const Port  = process.env.Port || 2345;

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

// Testing the API with backend to frontend:- api/test
app.get('/api/test', (req,res)=>{
    
    return res.json({messege:'Hii from backend'});

})
user = {};
app.post('/api/check', async (req,res)=>{
    let handel = req.body.handle;
    let api = `https://codeforces.com/api/user.info?handles=${handel}`;
    let data = await fetch(api);
    let data2 = await data.json();

    console.log(data2);
    return res.json({g: handel});
})


app.listen(Port, ()=>{
    console.log(`Server is running on port ${Port}`);
})