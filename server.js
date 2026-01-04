const express=require('express')
const cors=require('cors')
const bodyParser=require('body-parser')
const app=express();
app.use(cors());
app.use(bodyParser.json());
const userRoutes=require('./routes/user');
app.use('/users',usersroute);
app.listen(5000,()=>{
    console.log('server running on http://localhost:5000');
}
);
