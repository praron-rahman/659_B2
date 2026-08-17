const http = require("http");
const db = require("fs");

http.createServer((req, res)=>{
    let id = "";

    req.on("data", (chunk) => {
        id += chunk;
    });
    
    //turn data into json for db
    //process ID and give serial

    req.on("end", () => {
        //raw > object
        //object > string
        const data = Object.fromEntries(new URLSearchParams(id));
        const newId = data.ticketId;
        //read json file
        const queue = db.readFileSync("index.json", "utf-8");
        
        let newQ = [];
        try{
            newQ = JSON.parse(queue);//json format to arr
        }
        catch{
            newQ = [];
        }

        //process timing and people before me
        let qlen = newQ.length;

        newQ.push(newId);//arr enlarging + arr > JSON
        db.writeFileSync("index.json", JSON.stringify(newQ));
        //responsing with qlen and time
        res.writeHead(200, {"content-type":"text/javascript"});
        res.end(
            `<script>
            document.getElementById("peopleBefore").textContent=${qlen-1};
            </script>`
        );
        
    });
    
}).listen(3000);