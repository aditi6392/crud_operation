const controller=require('./controller');
const express=require('express');
const router=express.Router();

//1.POST 
router.post('/Createuser',controller.createUser);

//2.GET
router.get('/Getuser',controller.getUser);

// 3.PUT
router.put('/updateUser/:id',controller.updateUser);

//4.DELETE
router.delete('/deleteUser/:id',controller.deleteUser);

module.exports=router;
