import jwt from "jsonwebtoken";
import {User} from "../Models/User.js";

// it checks whether a user is login or not , if not ...won't be able to do any kind of changes or perform any CRUD operations

export const isAuthenticated = async (req, res, next) => {           // since it's a middleware that's why "next" is needed here
  // while doing logging user got a token, and we neede that token to check whether a user is already login or not
  // we could extract or get data from following ways ...(req.body,req.params,req.header('headerName'))
  const token = req.header('Auth');

  //console.log("check token",token)

  // if token not available
  if (!token) {
    return res.json({ message: "Login First" })
  };
  // verify whether token is correct or not (token,"secret Key")
  const decoded = jwt.verify(token, process.env.JWT);

  //console.log("token data = ",decoded)
  const id = decoded.userId;

  let user = await User.findById(id);

  if(!user){
    return res.json({message:"User not Found"})
  };
  // for saving the user use method,....req.name (req...,is needed to provide, but name could be anything you want) 

  req.user = user ;

  next();

};                 