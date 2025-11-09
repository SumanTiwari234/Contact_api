import { User } from '../Models/User.js';
import bcrypt from "bcrypt";    // to encrypt your information use bcrypt js
import jwt from 'jsonwebtoken';




export const register = async (req, res) => {
    const { name, email, password } = req.body;

    // check if asked blocks are empty or not
    if (name === '' || email === '' || password === '') {
        return res.json({ message: "All fields are required" })
    };

    //check if user is already existed in database or not
    let user = await User.findOne({ email })
    if (user) {
        return res.json({ message: "User Already exist....!", success: false })
    }
    // do hashing of information before user registration of that information
    const hashPassword = await bcrypt.hash(password, 10)

    // register the user
    user = await User.create({ name, email, password: hashPassword });
    res.json({ message: "user created successfully", success: true, user })

    //console.log('printing the data =',req.body)*/
    //res.json({message : "getting data from req.body",data:req.body})

};

export const login = async(req,res)=>{
    const {email,password} = req.body;

    // check if asked blocks are empty or not
    if ( email === '' || password === '') {
        return res.json({ message: "All fields are required" })
    };

    const user = await User.findOne({email});
    if(!user){
        return res.json({message:"User not exist",success :false})
    };
    // encryption of password
    const validPassword = await bcrypt.compare(password,user.password);

    if(!validPassword){
        return res.status(400).json({message :"Invalid password" ,success :false})
    };

    //create token that will store login information of user , so that user doesn't have to login again and again to a website

    const token = jwt.sign({userId :user._id} ,process.env.JWT);

    res.json({message :`welcome ${user.name}`,token,success :true}) // important to give token into response else you won't be able to login the user to a frontened every time
};