const express = require('express');
const mongoose = require('mongoose');
const enquiryModel = require('./models/enquiryModel');
require('dotenv').config();
let app = express();

app.use(express.json());

//create/insert data
app.post('/insert', (req, res)=>{
    let {sName, sEmail, sPhone, sMessage} = req.body;
    let enquiry = new enquiryModel({
        name: sName,
        email: sEmail,
        phone: sPhone,
        message: sMessage
    })
    enquiry.save().then(()=>{
        res.send({status:1, msg:'Enquiry Insert Successfully'});
    }).catch((err)=>{
         res.send({status:0, msg:"Error while saving Enquiry",error:err})
    })
})

//read/view data
app.get('/read',async (req, res)=>{
    let id = req.body;
    let enquiry = await enquiryModel.find();
    res.send({status:1, msg:'Enquiry List', enquiry})
})

//delete data
app.delete('/delete/:id', async (req, res)=>{
    let id = req.params.id;
    let deleteRes = await enquiryModel.deleteOne({_id: id});
    res.send({status:1, msg:"Enquiry Delete Successfully", deleteID: id, data : deleteRes});
})

//update data
app.put('/update/:id', async (req, res)=>{
    let id = req.params.id;
    let {sName, sEmail, sPhone, sMessage} = req.body;
    let updateObj = ({
        name: sName,
        email: sEmail,
        phone: sPhone,
        message: sMessage
    })
    let updateRes = await enquiryModel.updateOne({_id: id}, updateObj);
    res.send({status: 1, msg: 'Enquiry Update Successfully', data: updateRes});
})

//Connect to MongoDB
mongoose.connect(process.env.DBURL).then(()=>{
    console.log('Connected to mongoDB');
    app.listen(process.env.PORT, ()=>{
        console.log('Server is running on port :'+ process.env.PORT);
    })
});