import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const ItemSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:[true,"Please Enter a Full Name:"],
        trim:true,
        minlength:[4,"fullName must atleast be 4 characters long: "],
        maxlength:[50,"fullName must be below 50 characters"]
    },
    userName:{
        type:String,
        required:[true,"Please Enter a Username"],
        minlength:[4,"Username must atleast be 4 characters long:"],
        maxlength:[50,"Username must be less than 50 characters"],
        unique:true
    },
    gender:{
        type:String,
        enum:["male","female","other","prefer not to say","Male","Female","Other","Prefer not to say"],
        required:[true,"Please Enter your gender"],
    },
    contact:{
        type:String,
        required:[true,"Please Enter your Phone Number:"],
        match:[/^[0-9]{10}$/,"Please provide a 10 digit Number:"],
        unique:true
    },
    email:{
        type:String,
        required:[true,"Please Enter your email: "],
        match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,"Please Enter a Valid email ex abc@gmail.com"],
        unique:true
    },
    password:{
        type:String,
        required:[true,"Please Enter a Password"],
        minlength:[6,"Password Must be atleast 6 charcter"]
    }
})
ItemSchema.pre("save",async function(){
    const item = this;
    if(!item.isModified("password"))
        return;
    try{
        const salt = await bcrypt.genSalt(10);
        item.password = await bcrypt.hash(item.password,salt);
    }
    catch(error){
        throw error
    }
})
const Item = mongoose.model("Item",ItemSchema);

export default Item;