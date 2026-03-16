/*

1) Before starting this we need to start from startfrom1 folder ....


*/

// EXPRESS DOCUMENT :  https://expressjs.com/en/5x/api.html#app.use


const express = require('express') // getting express package
const app = express()  // calling express package
const port = 3000  // any server name we can give


const productRouter = require('./productController')
const customerRouter = require('./customerController')
app.use('/productsapi', productRouter)
app.use('/customerapi',customerRouter)

// NOTE : First you need to enter into either productsapi or customerapi then enter into respective module and get the datas



    app.listen(port,()=>
    {console.log(`server port 3000 is running on ${port} now `) // respond in console port for our clarification
})


