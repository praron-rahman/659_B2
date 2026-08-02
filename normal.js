 const fs = require("fs");
 
 function scanTkt(){
    const test = fs.readFileSync(
        "New Text Document.txt", "utf-8"
    );
    //alert("test");
    console.log(test);
}

scanTkt();
module.export = scanTkt;