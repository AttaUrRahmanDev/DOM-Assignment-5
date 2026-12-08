// Task 1:Button Click Event 

const clickBtn=document.getElementById("clickBtn")
clickBtn.addEventListener("click",function(){
    alert("Button Clicked Successfully")
});

// Task 2:Change TextOn Click

const changeTextBtn=document.getElementById("changeTextBtn");
const message=document.getElementById("message");

changeTextBtn.addEventListener("click",function(){
    message.textContent="Text Updated Successfully"
});

// Task 3:Background Color Change

const backgroundBtn=document.getElementById("backgroundBtn");
backgroundBtn.addEventListener("click",function(){
    document.body.style.backgroundColor="lightgreen"
});

// Task 4:Input Event(Live Typing)
const textInput=document.getElementById("textInput");
const output=document.getElementById("output");
textInput.addEventListener("input",function(){
output.textContent=textInput.value;
});

// Task 5:Mouse Events
const hoverBox=document.getElementById("hoverBox");

hoverBox.addEventListener("mouseenter",function(){
    hoverBox.style.backgroundColor="orange";
});
hoverBox.addEventListener("mouseleave",function(){
    hoverBox.style.backgroundColor="lightblue";
});


// Task 6:Double Click Event

const doubleclickBtn=document.getElementById("doubleClickBtn");

doubleClickBtn.addEventListener("dblclick",function(){
    alert("Double Click Detected");
});