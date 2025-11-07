const express = require("express")
const app = express();
 app.use(express.json());
const students = [{ name: "rohit", age: 22, id: 1 }];

app.get('/student', (request, response) => {
    response.status(200).json(students);
})

app.post('/student', (request, response) => {
    const {name,age}=request.body
    const newstudent={id:students.length+1,name,age}
   //const newData= students.push({ name: request.body.name, age: request.body.age, id: students.length +1,});
     students.push(newstudent)
    response.status(201).json(newstudent);
})

app.put('/student/:id', (request, response) => {
    const {id}=request.params
    const {name,age}=request.body
    const newstudent ={name,age,id}
    const studentindex =students.findIndex(e=>e.id==id)
    students[studentindex]=newstudent
    response.status(200).json(newstudent);
})

app.delete('/student/:id', (request, response) => {
    const {id}=request.params
   // const {name,age}=request.body
   // const newstudent ={name,age,id}
    const studentindex =students.findIndex(e=>e.id==id)
    //students[studentindex]=newstudent
    students.splice(studentindex,1)

    response.status(200).json(id);
})

app.listen(1000, () => {
    console.log("/server is running 1000");
})
