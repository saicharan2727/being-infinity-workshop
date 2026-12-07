const express =require("express");
const app=express();
const port=process.env.PORT || 3000;

app.use(express.static("frontend"));

const users = [
    {
        "id":1,
        "name": "John Doe",
        "image": "611f40b384fe12b4aa6d6b925a3bc345.jpg",
        "gender": "Male",
    },
    {
        "id": 2,
        "name": "Jane Doe",
        "image": "440991250feffd793e951b1b656ef334.jpg",
        "gender": "Female",
    }
]

app.get("/api/users",function(req,res){
    
res.status(200).json(users);
});
app.listen(port,function(){
    console.log("server is running on port : http://localhost:"+port);
});