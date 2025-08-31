var express=require("express");
var mongoClient=require("mongodb").MongoClient;
var constring="mongodb://localhost:27017/";
var app=express();
app.get("/", (req, res)=>{
    res.send(`
        <h2>Home</h2>
        
        
    `);
});

app.get("/user",(req,res)=>{
    res.send("<h2>user home</h2>");
});
app.get("/admin",(req,res)=>{
    res.send("<h2>admin home</h2>");
});

app.get("/videos",(req,res)=>{
    res.send([{id:1,title:"react js"},{id:2,title:"angular 16"}]);
});

app.get("/details/:id/:title",(req,res)=>{
    res.send(`
           <h2>Videos Detalis</h2>
           Vidoe Id: ${req.params.id} <br>
           Title   :${req.params.title}
          
        `);
});

app.get("/categories",(req,res)=>{
    mongoClient.connect(constring).then((clientObj)=>{
        var database=clientObj.db("reactdb");
        database.collection("tblcategories").find({}).toArray().then((docs)=>{
            res.send(docs);
            res.end();
        });
    });
});

app.get("/category/:id",(req,res)=>{
    var id =parseInt(req.params.id);

    mongoClient.connect(constring).then((clientObj)=>{
      var database= clientObj.db("reactdb");
      database.collection("tblcategories").find({category_Id:id}).
      toArray().then((docs)=>{
        res.send(docs);
        res.end();
      });
    });
})



app.get("*",(req,res)=>{
  res.send("<h2>Not Found</h2><code>404: Requested path not found</code>");  
});

app.listen(4000);
console.log(`server started : http://127.0.0.1:4000`);