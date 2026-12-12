console.log("end")
import fs from "fs"
import { pid, ppid,cwd ,argv} from "process"
import { threadId } from "worker_threads"
import { dir } from "console"
import { Http2ServerRequest } from "http2"
import http from "http"

// console.log(threadId)
console.log(pid,ppid)
console.log(cwd())
// console.log(dir())
let n = argv.length
for(let i=0;i<n;i++)
{
    console.log(argv[i]+"\t")
}
// console.log(Array.isArray([1,2,3]))
// Http2ServerRequest.Duplex(Http2ServerRequest,)




function errr()
{
    console.log("something surely went wrong")
}
Promise.resolve().then(()=>
{
    throw new Error("cool")
    console.log("it is done");
}).catch(errr)
.finally(()=>
{
    console.log("its done bro")
})
// how is it handling all this even with out async await for file read , settimeout are they default somehow
// const server = http.createServer((req,res)=>{
//     if(req.url=="/slow")
//     {
//         setTimeout(()=>
//         {
//             res.end("something")
//         },5000);
//     }
//     else if(req.url=="/fast")
//     {
//         res.end("done")
//     }
// })
fs.readFile("app.js",'utf8',(err,data)=>

    {
        // console.log(threadId)
        if(err) throw err
        // console.log(pid)
        // console.log("file read")
    })
fs.readFile("app.js",'utf8',(err,data)=>
    {
        // console.log(threadId)
        if(err) throw err
        // console.log(pid)
        // console.log("file read")
    })
        

// const func =async()=>
// {

//     await fs.readFile("app.js",'utf8',(err,data)=>
//     {
//         if(err) throw err
//         console.log("file read",data)
//     })
        
// }
// func()
console.log("start")



// server.listen(3000)