const mongoose = require('mongoose')

const conurl = 'mongodb+srv://prasadbathula9390_db_user:pO4UfhkjcCpJhReA@doctorconnect.nn1pevq.mongodb.net/?appName=DoctorConnect/crudoperations'

mongoose.connect(conurl)
.then((res)=>{
    console.log('Connected')
})
.catch((err)=>{
    console.log(err)
})