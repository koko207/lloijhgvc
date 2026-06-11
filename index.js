const express=require("express");
const cors=require("cors");
const mysql=require("mysql2");
const app=express();
app.use(cors());
app.use(express.json());

let con=mysql.createConnection({
user:"sql12830050",
password:"EUXeF5cZTM",
host:"sql12.freesqldatabase.com",
database:"sql12830050"





});


app.post("/find",(req,res)=>{

let sql="insert into studente(name,company,ctc) values(?,?,?)";
let data=[req.body.name,req.body.company,req.body.ctc];
con.execute(sql,data,(error,response)=>{

if(error)
    res.send(error);

else
    res.send(response);


})








})



app.listen(9000,()=>{
    console.log("ready at 9000");
});



























