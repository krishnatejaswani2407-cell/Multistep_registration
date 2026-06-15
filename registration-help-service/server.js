const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const helpRoutes = require("./routes/helpRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
"mongodb://admin:admin123@ac-kgraiyq-shard-00-00.aisw58k.mongodb.net:27017,ac-kgraiyq-shard-00-01.aisw58k.mongodb.net:27017,ac-kgraiyq-shard-00-02.aisw58k.mongodb.net:27017/multistepdb?ssl=true&replicaSet=atlas-8s4ocy-shard-0&authSource=admin&appName=Cluster0"
)
.then(() => {
    console.log("MongoDB Atlas Connected");
})
.catch((err) => {
    console.log("MongoDB Error:");
    console.log(err);
});

app.use("/help", helpRoutes);

app.listen(5000, () => {
    console.log("Node Server Running On Port 5000");
});