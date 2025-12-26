const express = require('express')

const Register = require('../model/registerModel')

const registerRoutings = express.Router()

registerRoutings.post('/register', async (req, res) => {
    try {
        const registerData = new Register(req.body)
        const result = await registerData.save()
        if (result) {
            res.send({ status: 'success', message: 'Record inserted successfully' })
        }
        else {
            res.send({ status: 'failed', message: 'Unable to insert the record' })
        }
    } catch (err) {
        res.send(err)
    }
})

registerRoutings.get('/register', async (req, res) => {
    try {
        const result = await Register.find()
        if (result.length > 0) {
            res.send(result)
        }
        else {
            res.send({ status: 'failed', message: 'unable uo fetch the data' })
        }
    } catch (err) {
        res.send(err)
    }
})

registerRoutings.get('/register/:eid', async (req, res) => {
    try {
        const eid = req.params.eid
        const result = await Register.findOne({ _id: eid })
        if (result.length > 0) {
            res.send(result)
        }
        else {
            res.send({ status: 'failed', message: 'unable to ftch the record' })
        }
    } catch (err) {
        res.send(err)
    }
})

registerRoutings.delete('/register/:eid', async (req, res) => {
    try {
        const eid = req.params.eid
        const result = await Register.deleteOne({ _id: eid })
        if(result.deletedCount>0){
            res.send({status:'success' , message:'REcord deleted Successfully'})
        }
        else{
            res.send({status:'failed' , message:'unable to delete the record'})
        }
    } catch (err) {
        res.send(err)
    }
})
registerRoutings.put('/registe/:eid'  ,async(req,res)=>{
    try {
        const eid = req.params.eid
        const result = await Register.updateOne({_id:eid},{$set: req.body})
        if(result.modifiedCount>0){
            res.send({status:'success',message:'recort updated successfully'})
        }
        else{
            res.send({status:'failed' , message:'unable to update the record'})
        }
    } catch (err) {
        res.send(err)
    }
})


module.exports = registerRoutings