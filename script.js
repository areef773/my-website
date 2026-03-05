function buy(){

alert("Product Added To Cart")

}


function toggleDark(){

document.body.classList.toggle("dark")

}


function addTask(){

let task=document.getElementById("task").value

let li=document.createElement("li")

li.textContent=task

document.getElementById("list").appendChild(li)

localStorage.setItem("task",task)

}


let box=document.getElementById("box")
let target=document.getElementById("target")

box.addEventListener("dragstart",drag)

target.addEventListener("dragover",allow)

target.addEventListener("drop",drop)


function drag(e){

e.dataTransfer.setData("text","box")

}

function allow(e){

e.preventDefault()

}

function drop(e){

e.preventDefault()

target.appendChild(box)

}


let canvas=document.getElementById("canvas")

let ctx=canvas.getContext("2d")

canvas.addEventListener("mousemove",draw)


function draw(e){

ctx.fillRect(e.offsetX,e.offsetY,5,5)

}