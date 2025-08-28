import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    _id:{ type :String , requited: true},
    name:{ type :String , requited: true},
    email:{ type :String , requited: true},
    image:{ type :String , requited: true},
})

const user = mongoose.model("user", userSchema);
export default user;