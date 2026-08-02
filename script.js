const socket = io();

const input = document.getElementById("input");
const button = document.getElementById("send");
const messages = document.getElementById("messages");

button.onclick = () => {

    if(input.value.trim()=="") return;

    socket.emit("chat message", input.value);

    input.value="";
};

socket.on("chat message",(msg)=>{

    const li=document.createElement("li");

    li.textContent=msg;

    messages.appendChild(li);

    messages.scrollTop=messages.scrollHeight;

});

input.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        button.click();

    }

});