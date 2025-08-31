var mongoClient=require("mongodb").MongoClient;
var constring="mongodb://localhost:27017";
mongoClient.connect((constring).then((clientObject)=>{
    var database =clientObject.db("reactdb");
    database.connection("tblcategories").find({}).toArray()
    .then((docs)=>{
        console.log(docs);
    });
}));