const express = require('express');
const app = express();
app.use(express.json());
//DEFINE A ROUTE FOR THE ROOT URL

app.get('/' , (req,res) => {res.send('Hello World!!!')});
//DEFINE PORT NUMBER
const PORT=3000;
//START THE SERVER AND LISTEN ON THE DEFINED PORT
app.listen(PORT, () =>{
    console.log(`server is running on port ${PORT}`)
})
