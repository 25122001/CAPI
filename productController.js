const express = require('express') // getting express package
const router = express.Router()  // calling express package


//http://localhost:3000/productsapi/products/1  ==> pasteurl in browser


var products = [   // json data declaration
    {
       "id":1,
       "name":"IPHONE",
       "price": 1000

    },
    {    
       "id":2,
       "name":'android',
       "price": 2000
    }
]

var product = [    //another json page is created with different variable name accessed by ID
    {
       "id":1,
       "name":"IPHONE",
       "price": 1000

    }
   
]

router.get('/',(req,res)=> {res.send('PRODUCT API')
})   // if localhost:2001 is written on web--> promise arrow function is awaked.

router.get("/products",(req,res)=>{   // now we created another response for each response we need to restart in terminal to overcome nodemon is installed 
    res.send(products);    // respond products page
    
})

router.get("/products/1",(req,res)=>{    // now we created another response page
    res.send(product);    // respond respond page
    
})

module.exports = router;


    


