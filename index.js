const express = require('express');
const fs = require('fs');
const path = require('path');
 const app = express();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
     fs.readdir('./files', (err, files) => {
          // console.log(files)
          res.render('index',{files:files});
     })
})
app.post('/create', (req, res) => {
     fs.writeFile(`./files/${req.body.title.split(' ').join('')}.txt`,req.body.desc ,(err)=>console.log(err))
     res.redirect('/')
})

app.get('/files/:filename', (req, res) => {
     fs.readFile(`./files/${req.params.filename}`,'utf-8',(err, data) => {
          if(err){
               return res.send("File not found")
        }  
        res.render('show',{filename:req.params.filename, filedata:data})
     })
})

app.get('/edit/:filename', (req, res) => {
     res.render('edit',{filename:req.params.filename})
})
app.post('/edit', (req, res) => {
     // console.log(req.body)
     fs.rename(`./files/${req.body.title}`, `./files/${req.body.newTitle}`,(err) => {
          res.redirect("/");
     })
          
})
 
 app.listen(3000, () => {
     console.log("Server is running on ", 3000)
 })