const textInput = document.getElementById("text");
const voiceSelect = document.getElementById("voiceSelect");
const speakBtn = document.getElementById("speakBtn");
const stopBtn = document.getElementById("stopBtn");
const rate = document.getElementById("rate");
const pitch = document.getElementById("pitch");
const rateValue = document.getElementById("rateValue");
const pitchValue = document.getElementById("pitchValue");

let voices = [];

// Load voices dynamically
function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  voiceSelect.innerHTML = '';
  voices.forEach((voice, i) => {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = `${voice.name} (${voice.lang})`;
    voiceSelect.appendChild(option);
  });
}

window.speechSynthesis.onvoiceschanged = loadVoices;

// Speak function
function speak() {
  const text = textInput.value.trim();
  if (!text) {
    alert("Please enter some text!");
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const selectedVoice = voices[voiceSelect.value];
  utterance.voice = selectedVoice;
  utterance.rate = rate.value;
  utterance.pitch = pitch.value;

  window.speechSynthesis.cancel(); // Stop any ongoing speech before starting a new one
  window.speechSynthesis.speak(utterance);
}

// Stop speaking
function stop() {
  window.speechSynthesis.cancel();
}

// Event listeners
speakBtn.addEventListener("click", speak);
stopBtn.addEventListener("click", stop);

// Update slider values
rate.addEventListener("input", () => (rateValue.textContent = rate.value));
pitch.addEventListener("input", () => (pitchValue.textContent = pitch.value));
