import express from 'express';
import { deleteContactById, getAllContact, getContactById, getContactByUserId, newContact, updateContactById } from '../Controllers/contact.js';
import { isAuthenticated } from '../Middlewares/Auth.js';

const router = express.Router();

// new Contact
// @api dsc : Creating Contact
// @api method : post
// @api endpoint : /api/contact/new
router.post('/new',isAuthenticated,newContact);


// get all Contact
// @api dsc : getting all Contact
// @api method : get
// @api endpoint : /api/contact/
router.get('/',getAllContact)


// get Contact by id
// @api dsc : getting Contact by id
// @api method : get
// @api endpoint : /api/contact/:id   (:=> important to give this colon as for dynamic route)
router.get('/:id',getContactById)


// update Contact by id
// @api dsc : updating Contact by id
// @api method : put
// @api endpoint : /api/contact/:id   (:=> important to give this colon as for dynamic route)
router.put('/:id',isAuthenticated,updateContactById)


// delete Contact by id
// @api dsc : delete Contact by id
// @api method : delete
// @api endpoint : /api/contact/:id   (:=> important to give this colon as for dynamic route)
router.delete('/:id',isAuthenticated,deleteContactById)

// get Contact by userid
// @api dsc : getting Contact by userid
// @api method : get
// @api endpoint : /api/contact/userid/:id   (:=> important to give this colon as for dynamic route)
router.get('/userid/:id',getContactByUserId)

export default router;