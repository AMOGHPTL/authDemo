import mongoose from "mongoose";
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
    username: {
        type : String,
        required: [true, 'username cannot be empty']
    },
    password: {
        type: String,
        required: [true, 'password cannot be empty']
    }
})

userSchema.statics.findAndValidate = async function(username,password) {
    const foundUser = await this.findOne({username});
    const isValid = await bcrypt.compare(password, foundUser.password);
    return isValid? foundUser: false
}

userSchema.pre('save' , async function(next) {
    if(!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password,12)
    next();
})

const User = mongoose.model('User', userSchema);

export default User;