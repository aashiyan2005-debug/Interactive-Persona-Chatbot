function talk(){

let input = document.getElementById("userInput").value.toLowerCase()
let chatbox = document.getElementById("chatbox")

chatbox.innerHTML += "<div class='user'>" + input + "</div>"

let response = "Sorry, I don't understand that yet."

if(input.includes("who are you")){
response = "Hi! I'm Aarav Sharma, a 22 year old college student from Delhi."
}

else if(input.includes("what do you do")){
response = "I'm a college student and I also do freelance graphic design."
}

else if(input.includes("goals")){
response = "My goal is to build a successful digital career and stay connected with people online."
}

else if(input.includes("frustrat")){
response = "I get frustrated when apps are slow or confusing to navigate."
}

else if(input.includes("apps")){
response = "I mostly use Instagram, WhatsApp, Snapchat, and Google Drive."
}

else if(input.includes("devices")){
response = "I mainly use my smartphone and laptop."
}

else if(input.includes("motivat")){
response = "Convenience and staying socially connected motivates me to use apps."
}

else if(input.includes("problem")){
response = "Too many features and cluttered UI make apps difficult to use."
}

else if(input.includes("tech")){
response = "I'm very comfortable with technology and learn new apps quickly."
}

else if(input.includes("need")){
response = "I need simple navigation, fast performance, and clean design."
}

else if(input.includes("personality")){
response = "I'm social, tech savvy, and I prefer fast and efficient apps."
}

else if(input.includes("routine")){
response = "I start my day checking messages, attend classes, work on assignments, and spend time on social media."
}

else if(input.includes("social media")){
response = "I like sharing stories, chatting with friends, and discovering new content."
}

else if(input.includes("dislike")){
response = "I dislike apps that are cluttered, slow, or require too many steps."
}

else if(input.includes("about")){
response = "I'm Aarav, a student who relies on mobile apps for communication, learning, and entertainment."
}

chatbox.innerHTML += "<div class='bot'>" + response + "</div>"

document.getElementById("userInput").value = ""

chatbox.scrollTop = chatbox.scrollHeight
}
