const express = require ('express');
const { get } = require('mongoose');
const app = express();


//const mymiddleware= (req,res,next)=>{
//console.log{'my othermiddle ware'}
  //  next()
//}
//const myothermiddleware= (req,res,next)=>{
  //  const d = new Date()
//console.log('time :${d.gethours()} : ${d.getminute()}')
  //  next()
//}
//function ko call ki 
//app.use(mymiddleware)
//that shit we do agr hum chahty hain k middle ware kisi specific route pr chalay 
app.get('/', (req,res)=>{
    res.send(" <h1>home page </h1>   ")
})

app.get('/about', (req,res)=>{
    res.send(" <h1>about page </h1>   ")
})
//error base middlewear ma middlewear routes se nechy+4 parameter which
// agr user ksii aise page i request kr rh jo ha hi nhi tu 
app.use((req,res)=>{
res.send(" <h1> error 404 :page not found <\h1> ")
})
app.use((err,req,res,next)=>{
console.error(err.stack)
res.status(500).send("something broke")
    next()
})
app.listen(3000, () => {
    console.log('server running on port 3000');
});