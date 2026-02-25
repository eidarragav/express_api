const express = require("express");
const db = require("./firebase");

const app = express();

app.use(express.json());

app.post("/users", function(req, res){
    const ref = db.ref("users").push();
    ref.set({
        name: req.body.name,
        email: req.body.email,
        createdAt : Date.now(),
    }).then(function(){
        res.json("Guardado");
    }); 
});

app.put("/users/:id",
    function(req, res){
        db.ref("users/" + req.params.id)
        .update(req.body)
        .then(function(){
            res.json({msg: "OK"});
        });
    }
)

app.delete("/users/:id",
    function(req, res){
        db.ref("users/" + req.params.id)
        .remove()
        .then(function(){
            res.json({msg: "Ok"})
        })
    }
)

app.get("/users", function(req, res){
    db.ref("users")
        .once("value")
        .then(function(snapshot){
            res.json(snapshot.val())
        })
    
})


app.listen(3000, function(){
    console.log("Servior en 3000");
})