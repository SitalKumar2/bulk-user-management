const express = require("express");
const mongoose = require("mongoose");

const userRoutes = require("./routes/userRoutes");

const app = express();

// Increase request body size limit (important for 5000 users JSON)
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/bulkUserDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/api/users", userRoutes);

const PORT = 3001;

app.listen(PORT, () => {
 console.log("Server running on port " + PORT);
});