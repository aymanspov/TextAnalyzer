let textBox = document.getElementById("textInput");
let noSpaces = document.getElementById("excludeSpaces");
let charNum = document.getElementById("charCount");
let wordNum = document.getElementById("wordCount");
let sentenceNum = document.getElementById("sentenceCount");
let densityArea = document.getElementById("densityList");
let readTime = document.getElementById("readingTime");
let toggleBtn = document.getElementById("toggleBtn");

let allLetters = [];
let showAll = false;

textBox.addEventListener("input", countEverything);
noSpaces.addEventListener("change", countEverything);
toggleBtn.addEventListener("click", toggleList);

function countEverything() {
  let text = textBox.value;
  let cleanText = text.trim();
  
  let chars;
  if (noSpaces.checked) {
    let withoutSpaces = cleanText.replace(/\s+/g, "");
    chars = withoutSpaces.length;
  } else {
    chars = cleanText.length;
  }

  let wordsArr = cleanText.split(/\s+/);
  let words = 0;
  for (let i = 0; i < wordsArr.length; i++) {
    if (wordsArr[i] !== "") {
      words++;
    }
  }

  let sentenceArr = cleanText.split(/[.!?]+/);
  let sentences = 0;
  for (let j = 0; j < sentenceArr.length; j++) {
    if (sentenceArr[j].trim().length > 0) {
      sentences++;
    }
  }

  let time = Math.ceil(words / 200);
  charNum.textContent = (chars < 10 ? "0" + chars : chars);
  wordNum.textContent = (words < 10 ? "0" + words : words);
  sentenceNum.textContent = (sentences < 10 ? "0" + sentences : sentences);
  readTime.textContent = "Approx. reading time: " + time + " minute" + (time !== 1 ? "s" : "");

  if (chars === 0) {
    densityArea.textContent = "No characters found. Start typing to see letter density.";
    toggleBtn.style.display = "none";
    return;
  }

  let lettersOnly = cleanText.replace(/[^a-zA-Z]/g, "").toUpperCase();
  let counts = {};

  for (let i = 0; i < lettersOnly.length; i++) {
    let l = lettersOnly[i];
    if (counts[l]) {
      counts[l]++;
    } else {
      counts[l] = 1;
    }
  }

  let tempArr = [];
  for (let key in counts) {
    tempArr.push([key, counts[key]]);
  }

  tempArr.sort(function(a, b) {
    return b[1] - a[1];
  });

  allLetters = tempArr;
  showAll = false;
  showLetters();

  if (tempArr.length > 5) {
    toggleBtn.style.display = "block";
  } else {
    toggleBtn.style.display = "none";
  }
}

function showLetters() {
  let list = showAll ? allLetters : allLetters.slice(0, 5);
  densityArea.innerHTML = "";
  let total = 0;

  for (let k = 0; k < allLetters.length; k++) {
    total += allLetters[k][1];
  }

  for (let i = 0; i < list.length; i++) {
    let letter = list[i][0];
    let count = list[i][1];
    let percent = ((count / total) * 100).toFixed(2);
    let line = "<div>" + letter + " (" + count + ") - " + percent + "%</div>";
    let bar = "<div class='bar' style='width:" + percent + "%;'></div>";
    densityArea.innerHTML += line + bar;
  }

  toggleBtn.textContent = showAll ? "See less ↑" : "See more ↓";
}

function toggleList() {
  showAll = !showAll;
  showLetters();
}
