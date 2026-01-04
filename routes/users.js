
const express=require('express');
const router=express.Router()
const db=require('../db')
router.get('/',(req,res)=>
{
db.query("select * from users",(err,result)=>{
    if(err)
        return res.status(500).send(err);
    res.json(result);

});
})

module.express=router;