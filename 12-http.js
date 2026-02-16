const http = require('http');

const server = http.createServer((req,res)=>{
    
if (req.url ==='/'){
    res.end('here is the home page of our system');
}

if (req.url == '/about'){
    res.end('here is  the about page');
}

res.end(`
    <h1>Oops something went wrong</h1>
    `)
    
})

server.listen(5000);