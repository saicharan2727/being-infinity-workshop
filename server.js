const express =require("express");
const app=express();
const port=process.env.PORT || 3000;

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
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

function findIndex(id){
    return users.findIndex(function(U){
        return U.id==id;
    });
}
app.get("/api/users",function(req,res){

res.status(200).json(users);
});
app.get("/api/users/randomuser",function(req,res){

    
});
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index = findIndex(id);
    if(index==-1){
        return res.status(404).json({"message":"user not found"});
    }
    return res.status(200).json(users[index]);
});

app.post("/api/users",function(req,res){
    const body = req.body || {};
    const name=req.body.name;
    const gender=req.body.gender;
    const image=req.body.image;

    if (!name || !gender) {
        return res.status(400).json({ message: "name and gender are required" });
    }

    const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;


    const newUser={
        "id": newId,
        "name": name,
        "gender":gender,
        "image":image
    };
    users.push(newUser);
    return res.status(201).json({
        "message":"User created successfully",
        newUser
    });
});

app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(404).json({
            "message":"User Not Found"
        });
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }

    return res.status(200).json({
        "message":"User updated successfully",
        "updated user":users[index]
    });
});

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(404).json({
            "message":"User Not Found"
        });
    }
    var deletedUser=users.splice(index,1)[0];

    return res.status(200).json({
        "message":"User deleted successfully",
        "deledtedUser":deletedUser
    });

});




app.listen(port,function(){
    console.log("server is running on port : http://localhost:"+port);
});