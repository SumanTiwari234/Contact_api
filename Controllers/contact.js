import {Contact} from '../Models/Contact.js';


//get all contact
export const getAllContact = async(req,res)=>{
    const userContact = await Contact.find();
   
    // if contact doesn't available
    if(!userContact){
        return res.json({message:"No Contact Exist",success:false})
    };
    // if contact is available
    return res.json({message:"All Contact Fetched",success:true,userContact})

}
//create new contact
export const newContact = async(req,res)=>{
    const {name,email,phone,type} = req.body;

    //if any field is blank
    if(name ===''|| email ===''|| phone ===''|| type ===''){
        return res.json({message:"All fields are Required",success:false})
    };

    // if all field are available
    let saveContact = await Contact.create({
        name,
        email,
        phone,
        type,
        user : req.user
    })
    res.status(201).json({message:"Contact saved Successfully...!",success:true,saveContact})
}

//update contact by id (needed to give id plus data in the url)
export const updateContactById = async(req,res)=>{
    //to get the id from url(req.params.id) got used
    const id= req.params.id;
    const {name,email,phone,type} = req.body;

    let updatedContact = await Contact.findByIdAndUpdate(id,{
        name,
        email,
        phone,
        type
    },
    {new:true}
  );

   // if updated contact isn't available
   if(!updatedContact){
    return res.json({message :"No Contact Exist",success:false})
   };
   // if updated contact is available
    return res.json({message :"Contact Updated Successfully....!",success:true,updatedContact})

}

//update contact by id (needed to give id plus data in the url)
export const deleteContactById = async(req,res)=>{
    //to get the id from url(req.params.id) got used
    const id= req.params.id;
    

    let deleteContact = await Contact.findByIdAndDelete(id);
  

   // if updated contact isn't available
   if(!deleteContact){
    return res.json({message :"No Contact Exist",success:false})
   };
   // if updated contact is available
    return res.json({message :"Contact deleted Successfully....!",success:true,deleteContact})

}

// get contact by id 

export const getContactById = async(req,res)=>{
    //to get the id from url(req.params.id) got used
    const id= req.params.id;

    //find whether given id is in database or not
    const userContact = await Contact.findById(id);
    //if contact isn't available
    if(!userContact){
        return res.json({message:"No Contact find",success:true})
    };
    //if contact is available
    res.json({message:"Contact Fetched",userContact,success:true})
};

// get contact by Userid 

export const getContactByUserId = async(req,res)=>{
    //to get the id from url(req.params.id) got used
    const id= req.params.id;

    //find whether given id is in database or not
    const userContact = await Contact.find({user:id});
    //if contact isn't available
    if(!userContact){
        return res.json({message:"No Contact find",success:true})
    };
    //if contact is available
    res.json({message:"User Specific Contact Fetched",userContact,success:true})
};