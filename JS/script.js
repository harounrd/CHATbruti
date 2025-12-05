// DOM Elements
const mascot = document.getElementById('mascot');
const chatContainer = document.getElementById('chatContainer');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');
const currentMoodEl = document.getElementById('currentMood');

// Emotion Keywords for Detection


const sounds = {
  joie: new Audio('/static/audio/joie.mp3'),
  background: document.getElementById('background-music'), 
  tristesse: new Audio('/static/audio/tristesse.mp3'),
  surprise: new Audio('/static/audio/surprise.mp3'),
  peur: new Audio('/static/audio/peur.mp3'),
  colere: new Audio('/static/audio/colere.mp3'),
  degout: new Audio('/static/audio/degout.mp3'),
};
function showTypingIndicator() {
  const indicator = document.createElement('div');
  indicator.className = 'typing-indicator';
  indicator.id = 'typingIndicator';
  
  const dots = document.createElement('div');
  dots.className = 'typing-dots';
  
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('div');
    dot.className = 'typing-dot';
    dots.appendChild(dot);
  }
  
  indicator.appendChild(dots);
  chatContainer.appendChild(indicator);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

function hideTypingIndicator() {
  const indicator = document.getElementById('typingIndicator');
  if (indicator) {
    indicator.remove();
  }
}
// State Variables
let currentEmotion = 'neutral';
let isGrimacing = false;
let grimaceTimeout = null;
let typingTimeout = null;
let isBotTyping = false;

// Play Emotion Sound
function playEmotionSound(emotion) {
  if (emotion === 'joie') {
    sounds.joie.play(); 
  }
   else if (emotion === 'tristesse') {
    sounds.tristesse.play(); 
  } else if (emotion === 'surprise') {
    sounds.surprise.play(); 
  } else if (emotion === 'colere') {
    sounds.colere.play(); 
  }else if (emotion === 'degout') {
    sounds.degout.play(); 
  }else if (emotion === 'peur') {
    sounds.peur.play(); 
  }
}

// Detect Emotion based on user input
async function detectEmotion(message) {
  const response = await fetch('http://127.0.0.1:5000/emotion', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text: message })
  });

  const data = await response.json(); 
  playEmotionSound(data.emotion); 
  return data.emotion;
}
// Set Mascot's Emotion
function setMascotEmotion(emotion) {
  mascot.classList.remove('surprise', 'hungry', 'joie', 'tristesse', 'love', 'grimace','peur','colere','degout');
  
  if (emotion !== 'neutral') {
    mascot.classList.add(emotion); 
  }

  currentMoodEl.textContent = emotion;
  
  setTimeout(() => {
    mascot.classList.remove(emotion);
  }, 2200); 
}

// Handle Mascot's Mouse Rotation
document.addEventListener('mousemove', (e) => {
  const rect = mascot.getBoundingClientRect();
  const mascotCenterX = rect.left + rect.width / 2;
  const mascotCenterY = rect.top + rect.height / 2;

  const deltaX = e.clientX - mascotCenterX;
  const deltaY = e.clientY - mascotCenterY;

  const maxRotation = 15;
  const rotateY = Math.max(-maxRotation, Math.min(maxRotation, deltaX / 20));
  const rotateX = Math.max(-maxRotation, Math.min(maxRotation, -deltaY / 20));

  mascot.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});


userInput.addEventListener('input', () => {
  sendBtn.disabled = userInput.value.trim() === '' || isBotTyping;

  if (userInput.value.length > 0) {
    isGrimacing = true;
    setMascotEmotion('grimace'); 

    if (grimaceTimeout) {
      clearTimeout(grimaceTimeout);
    }

    grimaceTimeout = setTimeout(() => {
      isGrimacing = false;
      setMascotEmotion(currentEmotion); 
    }, 300); 
  }
});

function addMessage(text, isUser) {
  const wrapper = document.createElement('div');
  wrapper.className = `chat-bubble-wrapper ${isUser ? 'user' : 'bot'} animate-bubble`;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.textContent = text;

  wrapper.appendChild(bubble);
  chatContainer.appendChild(wrapper);

  chatContainer.scrollTop = chatContainer.scrollHeight;

  setTimeout(() => {
    wrapper.classList.remove('animate-bubble');
  }, 500);
}

// Async Function to Send Message and Get Response
async function sendMessage() {
  const text = userInput.value.trim();
  if (!text || isBotTyping) return;

  currentEmotion = await detectEmotion(text); // Await the emotion detection
  setMascotEmotion(currentEmotion); // Pass the resolved emotion string

  addMessage(text, true);

  userInput.value = '';
  sendBtn.disabled = true;

  isBotTyping = true;
  showTypingIndicator();
  setTimeout(async () => {
    const response = await fetch('http://127.0.0.1:5000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text: text })
    });

    const data = await response.json();
    addMessage(data.chat, false);
    hideTypingIndicator();
    currentEmotion = await detectEmotion(data.chat); 
    setMascotEmotion(currentEmotion);

    isBotTyping = false;
    userInput.disabled = false;
    userInput.focus();
  }, 1500);
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});


function init() {
  addMessage("Je suis... ahh... J'ai oublié mon nom...", false);
  userInput.focus();
}

init();
