const mongoose = require("mongoose");

const deviceInfoSchema = new mongoose.Schema({
  ipAddress: String,
  deviceType: {
    type: String,
    enum: ["Mobile", "Desktop"]
  },
  os: {
    type: String,
    enum: ["Android", "iOS", "Windows", "macOS"]
  }
},{_id:false});

const userSchema = new mongoose.Schema({

  fullName:{
    type:String,
    required:true,
    trim:true,
    minlength:3
  },

  email:{
    type:String,
    required:true,
    lowercase:true,
    unique:true,
    match:/^\S+@\S+\.\S+$/
  },

  phone:{
    type:String,
    required:true,
    unique:true,
    match:/^\d+$/
  },

  walletBalance:{
    type:Number,
    default:0,
    min:0
  },

  isBlocked:{
    type:Boolean,
    default:false
  },

  kycStatus:{
    type:String,
    enum:["Pending","Approved","Rejected"],
    default:"Pending"
  },

  deviceInfo:deviceInfoSchema

},{timestamps:true});

userSchema.index({email:1},{unique:true});
userSchema.index({phone:1},{unique:true});
userSchema.index({createdAt:-1,isBlocked:1});

module.exports = mongoose.model("User",userSchema);