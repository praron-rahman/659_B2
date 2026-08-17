const db = require("fs");

function more(){
    const queue = db.readFileSync("index.json", "utf-8");
        
    let newQ = [];
    try{
        newQ = JSON.parse(queue);//json format to arr
    }
    catch{
        newQ = [];
    }

    document.getElementById("board").innerHTML = 
    "<ul><li>" + newQ.slice(0,9).join("</li><li>") + "</li></ul>" ;
}

/*http.createServer((req, res)=>{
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

    });
});*/