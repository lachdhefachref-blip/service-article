const express = require ('express') ;
const app = express () ;
const PORT = 4000 ;
app.use(express.json());
app.get('/',(req,res)=>{
    res.status(200).send('<h1>Page d_ accueil de notre API de Blog !</h1>');
});

app.get('/api/articles',(req,res)=>{
    const articledata =req.body;
    console.log('donnees recues:',articledata);
    res.status(201).json({
        message:'article cree avec succes!',
        article:{id:Date.now(),...articledata}
    });
});
app.post('/student',(req,res)=>{
    const requestdata =req.body;
    console.log(requestdata);
    res.json({message:'datareceived successfully!'});
});
app.listen(PORT,()=>{
    console.log(`serveur demarre sur http://localnohost:${PORT}`)
});