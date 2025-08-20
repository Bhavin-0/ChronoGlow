let hrs = document.getElementById('hrs');
let min = document.getElementById('min');
let sec = document.getElementById('sec');
const toggleMode = document.getElementById('toggleMode');
const formatLabel = document.getElementById('formatLabel');

//To create the time period (AM/PM)
let period = document.createElement('span');
period.id = "period";
document.querySelector('.clock').appendChild(period);

let use12HFormat = true;

function updateTime(){
    let currentTime = new Date();

   let h = currentTime.getHours();
   let m = currentTime.getMinutes();
   let s = currentTime.getSeconds();
   let ampm = "";

   //verifying then switching the time-Format
   if(toggleMode.checked){
    ampm = (h>=12)? "PM" : "AM";
    h = h%12 || 12;

    period.textContent = ampm;
    formatLabel.textContent = "12H";
   }else{
    period.textContent = "";
    formatLabel.textContent = "24H";
   }

   hrs.textContent = String(h).padStart(2,'0');
   min.textContent = String(m).padStart(2,'0');
   sec.textContent = String(s).padStart(2,'0');

   
}

//date day month and year extraction 
function setDate(){
    
    let now = new Date();
    let options = { weekday:'long', day:'2-digit', month:'long', year:'numeric'};
    let formattedDate = new Intl.DateTimeFormat('en-US',options).format(now);

    document.getElementById('date').textContent = formattedDate;
}

function setGreeting(){
    let hour = new Date().getHours();
    const greet = document.getElementById('greetings');

    if(hour < 12){
        greet.textContent = "☀️ Good Morning!";

    }else if(hour < 18){
        greet.textContent = "🌞 Good Afternoon!";
    }else{
        greet.textContent = "🌙 Good Evening!";
    }
}

setDate();
setGreeting();

updateTime();
setInterval(updateTime,1000);

//update the time after toggle switch
toggleMode.addEventListener('change',updateTime);