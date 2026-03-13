const express = require("express");
const router = express.Router();
const User = require("../models/User");


router.post("/bulk-create", async (req,res)=>{
try{

const users = req.body;

if(!Array.isArray(users)){
return res.status(400).json({message:"Input must be array"});
}

const result = await User.insertMany(users,{ordered:false});

res.status(201).json({
message:"Users inserted",
count:result.length
});

}catch(error){

res.status(500).json({
error:error.message
});

}
});


router.put("/bulk-update", async (req,res)=>{
try{

const updates = req.body;

if(!Array.isArray(updates)){
return res.status(400).json({message:"Input must be array"});
}

const operations = updates.map(user=>({
updateOne:{
filter:{email:user.email},
update:{
$set:user.updateFields,
updatedAt:new Date()
}
}
}));

const result = await User.bulkWrite(operations,{ordered:false});

res.status(200).json({
message:"Users updated",
modified:result.modifiedCount
});

}catch(error){

res.status(500).json({
error:error.message
});

}
});

module.exports = router;