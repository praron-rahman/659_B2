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
        res.writeHead(200, {"content-type":"text/html"});
        res.end(
        `
        <!DOCTYPE html>
        <html lang="en">
        <head>
        <meta charset="UTF-8">
        <title>QMS Timer</title>
        <style>
            body {
            font-family: Arial, sans-serif;
            text-align: center;
            margin-top: 50px;
            background: #f0f0f0;
            }
            #timer {
            font-size: 3em;
            color: #007bff;
            padding: 20px;
            border: 2px solid #007bff;
            border-radius: 10px;
            display: inline-block;
            background: #fff;
            }
        </style>
        </head>
        <body>
        <div id="timer"></div>

        <script>
            // variable for queue length (seconds)
            let qlen = ${qlen}; // change this value as needed

            const timerDisplay = document.getElementById("timer");
            timerDisplay.textContent = qlen;

            const countdown = setInterval(() => {
            qlen--;
            timerDisplay.textContent = qlen;

            if (qlen <= 0) {
                clearInterval(countdown);
                timerDisplay.textContent = "Time's up!";
            }
            }, 1000);
        </script>
        </body>
        </html>
        `
        ); 
    });
}).listen(3000);