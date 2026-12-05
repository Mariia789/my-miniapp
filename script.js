const QUEST_TASKS = [
  "Знайди загублений компас у туманному лісі до заходу сонця.",
  "Переправся через бурхливу річку і дістанься старої вежі.",
  "Розгадай загадку кам'яного стража біля входу в печеру.",
  "Збери три світлячки, щоб освітити шлях у темному каньйоні.",
  "Достав повідомлення провідника до табору на скелястому перевалі.",
];

const INVENTORY_POOL = [
  "Старий компас",
  "Мотузка з вузлами",
  "Ліхтар мандрівника",
  "Фляга з джерельною водою",
  "Потерта мапа",
  "Кремнієве кресало",
];

const MOOD_PHRASES = [
  "Сповнений енергії та готовий підкорювати гори!",
  "Задумливо дивлюся на зоряне небо...",
  "Трохи втомився біля багаття, але чекаю на похід.",
  "Прислухаюся до шепоту вітру в кронах старих дерев.",
  "У чудовому гуморі — навіть дощ не зіпсує нашу мандрівку!",
];

const questText = document.getElementById("quest-text");
const questButton = document.getElementById("quest-button");
const inventoryList = document.getElementById("inventory-list");
const inventoryButton = document.getElementById("inventory-button");
const moodText = document.getElementById("mood-text");
const moodButton = document.getElementById("mood-button");

questButton.addEventListener("click", () => {
  const index = Math.floor(Math.random() * QUEST_TASKS.length);
  questText.textContent = QUEST_TASKS[index];
});

inventoryButton.addEventListener("click", () => {
  const pool = INVENTORY_POOL.slice();
  const picked = [];

  while (picked.length < 3) {
    const index = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(index, 1)[0]);
  }

  inventoryList.textContent = "";

  picked.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    inventoryList.appendChild(listItem);
  });
});

moodButton.addEventListener("click", () => {
  const index = Math.floor(Math.random() * MOOD_PHRASES.length);
  moodText.textContent = MOOD_PHRASES[index];
});