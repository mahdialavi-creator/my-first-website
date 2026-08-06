// ========== ۱. گرفتن عناصر از HTML ==========
const btn = document.getElementById("testBtn");
const message = document.getElementById("message");

const scoreDisplay = document.getElementById("score");
const scoreBtn = document.getElementById("scoreBtn");

const questBtn = document.getElementById("questBtn");
const questMsg = document.getElementById("questMsg");

const congratsMsg = document.getElementById("congratsMsg");

const scoreDisplay2 = document.getElementById("score2");

const xpInner = document.querySelector(".xp-inner");

const levelUpMsg = document.getElementById("levelUpMsg");

// ۱. لیست کوئست‌ها — هرکدوم یه شیء (object) با چند تا مشخصه
const quests = [
  { text: "یه فایل HTML بساز", xp: 10, done: false },
  { text: "یه رنگ به صفحه‌ت اضافه کن", xp: 15, done: false },
  { text: "یه دکمه بساز که کلیک‌پذیر باشه", xp: 20, done: false },
];

const questListEl = document.getElementById("questList");


// ========== ۲. متغیرها و state ==========
let playerName = "مهدی";
let playerLevel = 14;

let score = localStorage.getItem("myScore") || 0;
score = Number(score); // چون localStorage همه‌چیز رو به‌صورت متن ذخیره می‌کنه
scoreDisplay.innerText = score;

let questCompleted = false;

let level = 1;

// ========== ۳. توابع ==========
function greetPlayer() {
  console.log("سلام " + playerName + "! سطح فعلیت " + playerLevel + " هست.");
}

function checkMilestone() {
  if (score >= 100) {
    congratsMsg.innerText = "🎉 تبریک! به لول دو رسیدی!";
  }
}

function updateXPBar(percent) {
  xpInner.style.width = percent + "%";
}

function checkLevelUp() {
  const newLevel = Math.floor(score / 100) + 1;

  if (newLevel > level) {
    level = newLevel;
    levelUpMsg.innerText = "🎉 لول‌آپ! رسیدی به سطح " + level;
    levelUpMsg.classList.add("show");

    setTimeout(function() {
      levelUpMsg.classList.remove("show");
    }, 2500);
  }
}

// ۲. تابعی که کل لیست رو رو صفحه رسم می‌کنه
function renderQuests() {
  questListEl.innerHTML = ""; // اول همه‌چیز رو پاک کن

  quests.forEach(function(quest, index) {
    const row = document.createElement("div");
    row.className = "quest-card";

    row.innerHTML = `
      <p style="${quest.done ? 'text-decoration: line-through; opacity: 0.5;' : ''}">
        ${quest.text} (${quest.xp} XP)
      </p>
      <button ${quest.done ? 'disabled' : ''}>
        ${quest.done ? 'انجام شد ✅' : 'تمام کردم'}
      </button>
    `;

    const btn = row.querySelector("button");
    btn.addEventListener("click", function() {
      completeQuest(index);
    });

    questListEl.appendChild(row);
  });
}

// ۳. تابعی که یه کوئست خاص رو کامل می‌کنه
function completeQuest(index) {
  if (quests[index].done) return; // اگه قبلاً انجام شده، کاری نکن

  quests[index].done = true;
  score = score + quests[index].xp;
  scoreDisplay.innerText = score;
  localStorage.setItem("myScore", score);

  updateXPBar(score % 100);
  checkLevelUp();
  renderQuests(); // دوباره لیست رو رسم کن تا تغییرات دیده بشن
}

// ۴. اولین بار که صفحه لود می‌شه، لیست رو رسم کن
renderQuests();

// ========== ۴. رویدادها ==========
greetPlayer();

btn.addEventListener("click", function() {
  message.innerText = "50 سکه دریافت کردی 🎉";
});


questBtn.addEventListener("click", function() {
  if (questCompleted) {
    return;
  }
  score = score + 10;
  scoreDisplay.innerText = score;
  localStorage.setItem("myScore", score);
  questMsg.innerText = "۱۰ XP دریافت کردی! ✅";
  questCompleted = true;
  questBtn.disabled = true;
  checkMilestone();
});

scoreBtn.addEventListener("click", function() {
  score = score + 10;
  scoreDisplay.innerText = score;
  localStorage.setItem("myScore", score);

  let percent = (score % 100);
  updateXPBar(percent);

  checkLevelUp();
  checkMilestone();
});


