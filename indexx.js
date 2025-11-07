const express =require("express")
const app=express();
const db=require("./database")
app.use(express.json());

// const student =[{id :1,name:"rohit",age:22}];
// app.get("/students",(request,response)=>{
// response.status(200).json(student);
// })

app.get("/students",(request,response)=>{
    db.query("SELECT * FROM student",(error,result)=>{
        if(error){
            response.status(500).json({message:"server internal error"});
        }
        else{
            response.status(200).json(result);
        }
    });
})

app.post("/students",(request,response)=>{
    const {name,age,gender,city}=request.body;
    db.query("INSERT INTO student(name,age,gender,city) VALUES (?,?,?,?)",[name,age,gender,city],(error,result)=>{
     if(error){
        response.status(500).json({message:"server internal error"+error});
     }
     else{
        response.status(201).json({id:result.insertId,name:name,age:age,gender:gender,city:city});
     }
    });
});
app.delete("/students/:id",(req,res)=>{
    const {id} = req.params;
    db.query("DELETE FROM student WHERE id = ?",[id],(error,result)=>{
      if(error){
        return res.status(500).json({message:"server internal error"+error});
     }
     if(result.affectedRows === 0){
         res.status(404).json({message:"page not found"});
     }
     res.status(200).json({message : "Delete successfully"});
    
    })

})

app.listen(5000,()=>{
    console.log("server us running 5000");
})


