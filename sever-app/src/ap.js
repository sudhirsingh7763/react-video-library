var express = require("express");
var mongoClient = require("mongodb").MongoClient;
var cors = require("cors");
var constring = "mongodb://localhost:27017/";
var app = express();

app.use(cors());
app.use(express.json());  // Handles JSON request body

app.get("/", (req, res) => {
    res.send("<h2>Home</h2>");
});

app.get("/categories", (req, res) => {
    mongoClient.connect(constring).then((clientObj) => {
        var database = clientObj.db("reactdb");
        database.collection("tblcategories").find({}).toArray().then((docs) => {
            res.send(docs);
            res.end();
        });
    });
});

/*app.post("/addcategory", (req, res) => {
    var category = {
        "Category_Id": parseInt(req.body.Category_Id),  // Ensure Category_Id is an integer
        "CategoryName": req.body.CategoryName
    };

    // Log request body for debugging
    console.log(req.body);

    mongoClient.connect(constring).then((clientObj) => {
        var database = clientObj.db("reactdb");
        database.collection("tblcategories").insertOne(category).then(() => {
            console.log(`Record Inserted ..`);
            res.redirect("/categories");
        }).catch((err) => {
            console.error("Insertion error:", err);
            res.status(500).send("Error inserting category");
        });
    }).catch((err) => {
        console.error("Connection error:", err);
        res.status(500).send("Database connection error");
    });
});*/

app.post("/addcategory", (req, res) => {
    var category = {
        "Category_Id": parseInt(req.body.Category_Id || req.query.Category_Id),
        "CategoryName": req.body.CategoryName || req.query.CategoryName
    };

    console.log(req.body);
    mongoClient.connect(constring).then((clientObj) => {
        var database = clientObj.db("reactdb");
        database.collection("tblcategories").insertOne(category).then(() => {
            console.log(`Record Inserted ..`);
            res.redirect("/categories");
        });
    });
});


app.listen(5000, () => {
    console.log(`server started: http://127.0.0.1:5000`);
});
