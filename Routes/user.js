import express from "express";
import { register,login } from "../Controllers/user.js";


// building a router
const router = express.Router();


// user register
// @api dsc : user register
// @api method : post
// @api endpoint : /api/user/register
router.post('/register', register);

// user login
// @api dsc : user login
// @api method : post
// @api endpoint : /api/user/login
router.post('/login', login);

export default router;