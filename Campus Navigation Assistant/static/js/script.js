/*==================================================
    DOM ELEMENTS
==================================================*/

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

const navigateBtn = document.getElementById("navigateBtn");
const sourceInput = document.getElementById("sourceInput");
const destinationInput = document.getElementById("destinationInput");
const navigationResult = document.getElementById("navigationResult");

const loader = document.getElementById("loader");
const toast = document.getElementById("toast");

const scrollTopBtn = document.getElementById("scrollTopBtn");
const floatingChat = document.getElementById("floatingChat");

/*==================================================
    LOADER
==================================================*/

window.addEventListener("load", () => {
    if(loader){
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }, 1000);
    }
});

/*==================================================
    TOAST
==================================================*/

function showToast(message){
    if(!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(()=>{
        toast.classList.remove("show");
    },3000);
}

/*==================================================
    CHAT FUNCTIONS
==================================================*/

function addMessage(message,type){

    const messageDiv = document.createElement("div");

    messageDiv.className =
    type==="user" ? "user-message" : "bot-message";

    messageDiv.innerHTML = message.replace(/\n/g,"<br>");

    chatMessages.appendChild(messageDiv);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping(){

    const typing = document.createElement("div");

    typing.className="typing";
    typing.id="typingIndicator";

    typing.innerHTML = `<span></span><span></span><span></span>`;

    chatMessages.appendChild(typing);
}

function removeTyping(){
    const typing = document.getElementById("typingIndicator");
    if(typing) typing.remove();
}

/*==================================================
    API HELPER
==================================================*/

async function postData(url,data){
    const response = await fetch(url,{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify(data)
    });
    return await response.json();
}

/*==================================================
    CHATBOT
==================================================*/

async function sendMessage(){

    const message = userInput.value.trim();

    if(message===""){
        showToast("Enter a message");
        return;
    }

    addMessage(message,"user");
    userInput.value="";
    showTyping();

    try{
        const data = await postData("/chat",{ message });
        removeTyping();
        addMessage(data.response,"bot");
    }
    catch(error){
        console.error(error);
        removeTyping();
        addMessage("Server error","bot");
    }
}

if(sendBtn){
    sendBtn.addEventListener("click",sendMessage);
}

if(userInput){
    userInput.addEventListener("keydown",(e)=>{
        if(e.key==="Enter"){
            e.preventDefault();
            sendMessage();
        }
    });
}



/*==================================================
    SCROLL TO TOP
==================================================*/

if(scrollTopBtn){

    window.addEventListener("scroll",()=>{
        scrollTopBtn.style.display =
        window.scrollY>300 ? "block":"none";
    });

    scrollTopBtn.addEventListener("click",()=>{
        window.scrollTo({top:0,behavior:"smooth"});
    });

}

/*==================================================
    FLOATING CHAT
==================================================*/

if(floatingChat){

    floatingChat.addEventListener("click",()=>{

        document.querySelector(".chatbot-panel")
        ?.scrollIntoView({behavior:"smooth"});

    });

}

/*==================================================
    AUTO SCROLL CHAT
==================================================*/

if(chatMessages){

    const observer = new MutationObserver(()=>{
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });

    observer.observe(chatMessages,{childList:true});
}

/*==================================================
    INITIAL MESSAGE
==================================================*/

window.addEventListener("DOMContentLoaded",()=>{

    if(chatMessages && chatMessages.children.length===0){

        addMessage(
`👋 Hello!

I can help you navigate campus.

Try:
• Navigate to Room 109
• Where is Computer Lab?
• Find route from 101 to 109`,
"bot"
        );
    }

});

/*==================================================
    FINAL LOG
==================================================*/

console.log("Campus Navigation Assistant Loaded Successfully");