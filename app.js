const http = require("http");
const server =http.createServer((req,res)=>{
  if(req.url =="/about"){
    res.end("the about page");
  }
  else if(req.url =="/profile"){
    res.end("the profile page");
  }
  else if(req.url == "/"){
    res.end("the home page");
  }
  else{
     res.end("404 Page Not Found");
  }
});
server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
