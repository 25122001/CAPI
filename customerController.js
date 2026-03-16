const express = require('express') // getting express package
const router = express.Router()  // calling express package

//http://localhost:3000/customerapi/customers/1  = paste url in browser


var customers = [   // json data declaration
    {
       "id":1,
       "name":"santhosh",
       "DOB": "20.1.2000"

    },
    {    
       "id":2,
       "name":'KUMAR',
       "DOB": "19.1.2000"
    }
]

var customer = [    //another json page is created with different variable name accessed by ID
{
    "id":1,
    "name":"santhosh",
    "DOB": "20.1.2000"

 }
   
]

router.get('/',(req,res)=> {res.send('CUSTOMER API')
})   // if localhost:2001 is written on web--> promise arrow function is awaked.

router.get("/customers",(req,res)=>{ // path  // now we created another response for each response we need to restart in terminal to overcome nodemon is installed 
    res.send(customers);    // respond customers page
    
})    // Note  : Actually we performed without middleware here,  if we need with middleware then you need to  "Express_prac"  folder ...

router.get("/customers/1",(req,res)=>{    // now we created another response page
    res.send(customer);    // respond customers 1 page
    
})

   module.exports = router;


