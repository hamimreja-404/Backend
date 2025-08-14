
const fs = require('fs');
const path = require('path')
const express = require('express');
const cors = require('cors')
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json({limit:"16kb"}))

const myTesti = path.join(__dirname,"data.json");


app.post("/testimonials",(req,res)=>{
    const {name, role, text, star} = req.body;
console.log(myTesti)
    let savedData = [];
    if (fs.existsSync(myTesti)) {
        savedData = JSON.parse(fs.readFileSync(myTesti, "utf8"));
    }
    console.log(savedData)
    const newEntry = {
        id: Date.now(),
        name,
        role,
        text,
        star,
        submittedAt: new Date().toISOString()
    }
    console.log(newEntry);
    savedData.push(newEntry);
    fs.writeFileSync(myTesti, JSON.stringify(savedData, null,2));
    res.json({success: true, entry:newEntry})
})
app.get("/data",(req,res)=>{
    if (!fs.existsSync(myTesti)) {
        return res.json([])
    }
    const data = JSON.parse(fs.readFileSync(myTesti,"utf8"))
    res.json(data)
})

app.listen(PORT,()=>{
    console.log(`Server is Running at Port: ${PORT}`)
})