const arrayContainer = document.getElementById('array-container');
let array = [];
const NUM_BARS = 25;
const DELAY = 25;

let isSorting = false; 

// sound generation
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(value) {
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(200 + value * 3, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.1);
}

// generate random array
function generateArray() {
  if (isSorting) return; 

  array = [];
  arrayContainer.innerHTML = '';
  for (let i = 0; i < NUM_BARS; i++) {
    const value = Math.floor(Math.random() * 300) + 10;
    array.push(value);
    const bar = document.createElement('div');
    bar.classList.add('bar');
    bar.style.height = `${value}px`;
    bar.style.width = `${100 / NUM_BARS}%`;
    arrayContainer.appendChild(bar);
  }
}

// helper to delay steps
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// update visual bar
async function updateBars(i, j) {
  const bars = document.getElementsByClassName('bar');
  if (bars[i]) bars[i].style.backgroundColor = 'red';
  if (bars[j]) bars[j].style.backgroundColor = 'yellow';

  playSound(array[i]);

  await sleep(DELAY);

  if (bars[i]) bars[i].style.height = `${array[i]}px`;
  if (bars[j]) bars[j].style.height = `${array[j]}px`;

  if (bars[i]) bars[i].style.backgroundColor = '#4CAF50';
  if (bars[j]) bars[j].style.backgroundColor = '#4CAF50';
}

// bubble Sort
async function bubbleSort() {
  if (isSorting) return; 
  isSorting = true;
  disableButtons(true);

  let n = array.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        await updateBars(j, j + 1);
      }
    }
  }

  isSorting = false;
  disableButtons(false);
}

// insertion Sort
async function insertionSort() {
  if (isSorting) return; 
  isSorting = true;
  disableButtons(true);

  let n = array.length;
  for (let i = 1; i < n; i++) {
    let key = array[i];
    let j = i - 1;
    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      await updateBars(j, j + 1);
      j = j - 1;
    }
    array[j + 1] = key;
    await updateBars(j + 1, i);
  }

  isSorting = false;
  disableButtons(false);
}


function disableButtons(disable) {
  document.querySelectorAll('button').forEach(btn => btn.disabled = disable);
}


// THEME TOGGLE 
const themeBtn = document.getElementById('theme-toggle');

// check saved theme on load
const savedTheme = localStorage.getItem('theme') || 'dark';
applyTheme(savedTheme);

themeBtn.addEventListener('click', () => {
  const current = document.body.classList.contains('dark') ? 'dark' : 'light';
  const newTheme = current === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  localStorage.setItem('theme', newTheme);
});

function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark');
    document.body.classList.remove('light');
    themeBtn.textContent = '🌙 ';
  } else {
    document.body.classList.add('light');
    document.body.classList.remove('dark');
    themeBtn.textContent = '☀️';
  }
}

//  LANGUAGE TOGGLE 
const langBtn = document.getElementById('lang-toggle');

// define text in English and Finnish
const texts = {
  en: {
    title: "Sorting Visualizer",
    generate: "Generate New Array",
    bubble: "Bubble Sort",
    insertion: "Insertion Sort"
  },
  fi: {
    title: "Lajittelun Visualisointi",
    generate: "Luo uusi taulukko",
    bubble: "Kuplalajittelu",
    insertion: "Lisäyslajittelu"
  }
};

// load saved language or default to English
let currentLang = localStorage.getItem('lang') || 'en';
applyLanguage(currentLang);

langBtn.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'fi' : 'en';
  applyLanguage(currentLang);
  localStorage.setItem('lang', currentLang);
});

function applyLanguage(lang) {
  // update button text
  langBtn.textContent = lang === 'en' ? '🇬🇧 English' : '🇫🇮 Suomi';
  
  // update page title and buttons
  document.querySelector('h1').textContent = texts[lang].title;
  const buttons = document.querySelectorAll('button');
  buttons.forEach(btn => {
    if (btn.onclick) {
      const funcName = btn.getAttribute('onclick');
      if (funcName.includes('generateArray')) btn.textContent = texts[lang].generate;
      if (funcName.includes('bubbleSort')) btn.textContent = texts[lang].bubble;
      if (funcName.includes('insertionSort')) btn.textContent = texts[lang].insertion;
    }
  });
}


// generate on load
generateArray();
