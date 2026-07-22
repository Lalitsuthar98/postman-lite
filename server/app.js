import express from "express"
import cors from "cors";

const app = express();
app.use(
    cors({
        origin: "http://localhost:5173",
        exposedHeaders: [
            "X-Response-Time",
            "X-Response-Size"
        ]
    })
);
app.use(express.json());

app.get("/",(req,res)=>{
    res.end("get is working");
});

app.post("/api/request", async (req,res)=>{

    if(!req.body.url){
        return res.status(400).json({
            success:false,
            message:"URL is required"
        });
    }
    if(!req.body.method){
        return res.status(400).json({
            success: false,
            message:"Method is reqired"
        });
    }
    const allowedMethods = [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "QUERY"
     ];

    if (!allowedMethods.includes(req.body.method.toUpperCase())) {
    return res.status(400).json({
        success: false,
        message: "Invalid HTTP Method"
    });
    }

    try {
       const options = {
           method: req.body.method.toUpperCase(),
           headers: {
        "Content-Type": "application/json",
        ...(req.body.headers || {})
    }
    };

    const methodsWithBody = ["POST", "PUT", "PATCH"];

    if (
    methodsWithBody.includes(req.body.method) &&
    req.body.body !== undefined
) {
    options.body = JSON.stringify(req.body.body);
}
const startTime = Date.now();
const response = await fetch(req.body.url, options);
 const endTime = Date.now();
 const diff = endTime - startTime;

 const contentType = response.headers.get("content-type");
     let data;
    if(contentType && contentType.includes("application/json")){
        data = await response.json();
    }else{
        data = await response.text();
    }
    let responseSize;
    if(typeof data == "string"){
        responseSize = Buffer.byteLength(data);
    }else{
        responseSize = Buffer.byteLength(
            JSON.stringify(data)
        );
    }
    const skipHeaders = [
    "content-encoding",
    "content-length"
    ];

    for (const [key, value] of response.headers) {

    if (skipHeaders.includes(key)) {
        continue;
    }

    res.setHeader(key, value);
    }
    res.setHeader(
    "X-Response-Time",
    `${diff} ms`
    );
    res.setHeader(
        "X-Response-Size",
        `${responseSize} bytes`
    );
    res.status(response.status).send(data);
    } catch (error){
        res.status(500).json({
            success:false,
            message:"Failed to fetch Api",
            error:error.message
        });
    }
    
})

app.listen(3000,()=>{
    console.log("server is listeing at port 3000");
});
