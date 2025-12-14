require('dotenv').config();
const express = require('express');
//or import express from "express"
const app = express();
const port = 300;

app.get('/',(req,res)=> {
    res.send('Hello World');
})
app.get('/Srijith',(req,res)=> {
    res.send('Srijith Loves Sreeleela');
})

app.listen(process.env.PORT,()=>{
    console.log("Example app listening on port"+process.env.PORT);
})