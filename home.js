//const scanTkt = require("./normal.js");

/*document.getElementById("ride").addEventListener("change", function(){
    const elm = this.value;

    if(elm){        window.location.href = elm;    }
});*/

//scanTkt();
//console.log(scanTkt.scanTkt);

// variable for queue length (seconds)
let qlen = ${qlen * 5 - 5}; 

const timerDisplay = document.getElementById("timer");//done 
timerDisplay.textContent = qlen;

const countdown = setInterval( () => {
    qlen--;
    timerDisplay.textContent = qlen;

    if (qlen <= 0) {
    clearInterval(countdown);
    timerDisplay.textContent = "Time's up!";
    }
}, 1000);
