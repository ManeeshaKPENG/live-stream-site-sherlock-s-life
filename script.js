// Fake Viewer Count
let viewers = 1024;
setInterval(() => {
  viewers += Math.floor(Math.random() * 10);
  document.getElementById("viewers").innerText = viewers + " watching";
}, 3000);


// Fake Live Chat
const messages = [
  "Hello everyone!",
  "Nice stream 🔥",
  "Where are you from?",
  "This is awesome!",
  "Love this content ❤️",
  "Keep going!",
  "Wow amazing!"
];

function addMessage() {
  const chatBox = document.getElementById("chat-box");
  const msg = document.createElement("div");
  msg.className = "message";
  msg.innerText = messages[Math.floor(Math.random() * messages.length)];

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

setInterval(addMessage, 2000);


// Streaming Timer
let seconds = 0;
setInterval(() => {
  seconds++;
  let mins = Math.floor(seconds / 60);
  let secs = seconds % 60;

  document.getElementById("timer").innerText =
    `Live for ${mins}:${secs < 10 ? '0' : ''}${secs}`;
}, 1000);