let display = document.getElementById("display")
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = null;

function getData(){
  display.textContent = localStorage.getItem("save")
}
getData()

function start() {
  let currentTime = Date.now();

  if (!isRunning) {
    startTime = currentTime - elapsedTime;
    timer = setInterval(update, 10);
    isRunning = true;
    updateData()
  }

}

function stop() {
   if (isRunning){
    clearInterval(timer);
    isRunning = false;
    updateData()
   } 
}
function reset(){
if (isRunning){
    clearInterval(timer);
    isRunning = false;
   } 
    startTime = 0;
    elapsedTime = 0;
    display.textContent = "00:00:00:00";
    updateData()
}

function update() {
    let currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
    let seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    let hoursStr = String(hours).padStart(2, '0')
    let minutesStr = String(minutes).padStart(2, '0')
    let secondsStr = String(seconds).padStart(2, '0')
    let millisecondsStr = String(milliseconds).padStart(2, '0')

    display.textContent = `${hoursStr}:${minutesStr}:${secondsStr}:${millisecondsStr}`;
    updateData()
}


// Copying ESO site scroll style (in body attribute in css change width : 5500px , height : 5500px)
let scrDown = document.querySelector(".down");
let scrUp = document.querySelector(".up");

scrUp.addEventListener("click",()=>{
  window.scrollTo({
    top : 0,
    right : 0,
    behavior : "smooth"

  })
})
scrDown.addEventListener("click",()=>{
  window.scrollTo({
    top: document.body.scrollHeight, // for scrolling down !! it doesn't accept bottom attribute 
    right : 0,
    behavior : "smooth"

  })
})
function updateData(){
  localStorage.setItem("save",display.textContent)

}

  
  
