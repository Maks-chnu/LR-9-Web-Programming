/* =========================================================
   Лабораторна робота №7. JavaScript-сценарії
   Автор: Іванійчук Максим Іванович, група 241б, варіант 19
   Сайт: аптека «ФармаЛайф»
   ========================================================= */


/* ---------- Допоміжна функція: показати повідомлення ----------
   Повідомлення з'являється в блоці «Журнал подій» внизу сторінки
   і дублюється в консоль браузера (F12 → Console). */
function showMessage(text) {
  console.log(text);

  var log = document.getElementById("event-log");

  // якщо блоку ще немає - створюємо його
  if (!log && document.body) {
    log = document.createElement("div");
    log.id = "event-log";
    log.innerHTML = "<b>Журнал подій</b>";
    document.body.appendChild(log);
  }
  if (!log) return;

  var time = new Date().toLocaleTimeString();
  var line = document.createElement("p");
  line.textContent = time + " – " + text;

  // нове повідомлення - зверху, показуємо тільки останні 6
  log.insertBefore(line, log.children[1] || null);
  while (log.children.length > 7) {
    log.removeChild(log.lastChild);
  }
}


/* =========================================================
   ЗАВДАННЯ 1. Події головного вікна (тег <body>)
   ========================================================= */

function pageLoaded() {
  showMessage("onload: сторінку повністю завантажено");
}

function pageUnload() {
  // під час виходу alert не працює, тому пишемо в консоль
  console.log("onunload: користувач залишає сторінку");
}

function beforePrint() {
  showMessage("onbeforeprint: зараз сторінка буде надрукована");
}

function afterPrint() {
  showMessage("onafterprint: друк завершено");
}

function windowBlur() {
  showMessage("onblur: вікно втратило фокус");
}

function windowFocus() {
  showMessage("onfocus: вікно знову отримало фокус");
}

function windowResize() {
  showMessage("onresize: новий розмір вікна " + window.innerWidth + " × " + window.innerHeight);
}

function goOffline() {
  showMessage("onoffline: зник інтернет, сторінка в автономному режимі");
}

function goOnline() {
  showMessage("ononline: інтернет знову є");
}

function pageShow() {
  showMessage("onpageshow: сторінка стала видимою");
}

function pageHide() {
  console.log("onpagehide: сторінка прихована");
}

function hashChanged() {
  showMessage("onhashchange: змінилась адреса після # → " + location.hash);
}

function historyChanged() {
  showMessage("onpopstate: змінилась історія вікна (кнопка «Назад»/«Вперед»)");
}

function storageChanged() {
  showMessage("onstorage: змінились дані localStorage в іншій вкладці");
}

function messageReceived(event) {
  showMessage("onmessage: отримано повідомлення «" + event.data + "»");
}

function pageError() {
  showMessage("onerror: на сторінці сталася помилка");
}

// Кнопка, яка надсилає повідомлення сама собі (щоб перевірити onmessage)
function sendTestMessage() {
  window.postMessage("Привіт від ФармаЛайф!", "*");
}


/* =========================================================
   ЗАВДАННЯ 2. Події для заголовків та тексту
   ========================================================= */

// клік - змінюємо колір заголовка
function headingClick(el) {
  el.style.color = (el.style.color === "red") ? "#1b5e20" : "red";
  showMessage("onclick: змінено колір заголовка «" + el.textContent.trim() + "»");
}

// подвійний клік - збільшуємо шрифт
function headingDblClick(el) {
  var size = parseInt(window.getComputedStyle(el).fontSize);
  el.style.fontSize = (size + 4) + "px";
  showMessage("ondblclick: розмір шрифту став " + (size + 4) + "px");
}

// навели мишку - жовтий фон
function headingOver(el) {
  el.style.backgroundColor = "#fff9c4";
  showMessage("onmouseover: мишку наведено на «" + el.textContent.trim() + "»");
}

// прибрали мишку - фон зникає
function headingOut(el) {
  el.style.backgroundColor = "";
  showMessage("onmouseout: мишку прибрано з елемента");
}

// натиснули кнопку миші - рамка
function headingDown(el) {
  el.style.outline = "2px dashed #43a047";
  showMessage("onmousedown: натиснуто кнопку миші");
}

// відпустили кнопку миші - рамка зникає
function headingUp(el) {
  el.style.outline = "";
  showMessage("onmouseup: кнопку миші відпущено");
}

// рух мишки - показуємо координати (без журналу, бо подія дуже часта)
function textMouseMove(event) {
  var box = document.getElementById("mouse-coords");
  if (box) {
    box.textContent = "onmousemove: X = " + event.offsetX + ", Y = " + event.offsetY;
  }
}

// колесо миші
function wheelUsed(event) {
  var direction = event.deltaY > 0 ? "вниз" : "вгору";
  showMessage("onwheel (onmousewheel): колесо миші прокручено " + direction);
}

// прокручування блоку
function boxScrolled(el) {
  var info = document.getElementById("scroll-info");
  if (info) {
    info.textContent = "onscroll: прокручено на " + el.scrollTop + "px";
  }
}

// ---- Перетягування (drag & drop) ----

function dragStart(event) {
  event.dataTransfer.setData("text", event.target.id);
  event.target.style.opacity = "0.5";
  showMessage("ondragstart: почали перетягувати елемент");
}

function dragging(event) {
  // подія дуже часта - просто змінюємо курсор, без журналу
  event.target.style.cursor = "grabbing";
}

function dragEnd(event) {
  event.target.style.opacity = "1";
  showMessage("ondragend: перетягування завершено");
}

function dragEnter(event) {
  event.target.style.backgroundColor = "#c8e6c9";
  showMessage("ondragenter: елемент над зоною падіння");
}

function dragOver(event) {
  event.preventDefault();   // без цього ondrop не спрацює
}

function dragLeave(event) {
  event.target.style.backgroundColor = "";
  showMessage("ondragleave: елемент залишив зону падіння");
}

function dropItem(event) {
  event.preventDefault();
  var id = event.dataTransfer.getData("text");
  var item = document.getElementById(id);
  var zone = document.getElementById("drop-zone");
  zone.appendChild(item);
  zone.style.backgroundColor = "#e8f5e9";
  showMessage("ondrop: елемент «" + item.textContent + "» відпущено в зоні");
}


/* =========================================================
   ЗАВДАННЯ 4. Події миші для малюнків
   ========================================================= */

// навели - міняємо картинку на іншу
function imageOver(img) {
  img.src = img.getAttribute("data-hover");
  showMessage("Малюнок: onmouseover – картинку замінено");
}

// прибрали - повертаємо початкову
function imageOut(img) {
  img.src = img.getAttribute("data-normal");
  img.style.transform = "";
  showMessage("Малюнок: onmouseout – повернуто початкову картинку");
}

// натиснули - зменшуємо
function imageDown(img) {
  img.style.transform = "scale(0.9)";
}

// відпустили - повертаємо розмір
function imageUp(img) {
  img.style.transform = "";
}

// клік - рамка
function imageClick(img) {
  img.classList.toggle("selected-image");
  showMessage("Малюнок: onclick – " + img.alt);
}

// подвійний клік - збільшуємо
function imageDblClick(img) {
  img.width = (img.width === 150) ? 220 : 150;
  showMessage("Малюнок: ondblclick – ширина " + img.width + "px");
}


/* =========================================================
   ЗАВДАННЯ 3 (варіант 3.8). Вміст масиву links однієї з форм
   ========================================================= */

function runTask() {
  var form = document.forms["links-form"];     // наша форма
  var formLinks = form.getElementsByTagName("a");   // посилання всередині форми
  var result = "";

  result += "Завдання 3.8. Вміст масиву links форми «" + form.name + "»\n";
  result += "Кількість посилань у формі: " + formLinks.length + "\n";
  result += "Усього посилань на сторінці (document.links.length): " + document.links.length + "\n";
  result += "----------------------------------------\n";

  for (var i = 0; i < formLinks.length; i++) {
    var link = formLinks[i];
    result += "[" + i + "] " + link.textContent + "\n";
    result += "    href:     " + link.href + "\n";
    result += "    protocol: " + link.protocol + "\n";
    result += "    host:     " + (link.host || "(локальний файл)") + "\n";
    result += "    pathname: " + link.pathname + "\n";
    result += "    hash:     " + (link.hash || "(немає)") + "\n";
    result += "    target:   " + (link.target || "(немає)") + "\n";
  }

  document.getElementById("task-result").value = result;   // у textarea
  console.log(result);                                       // у консоль
  alert("Знайдено посилань у формі: " + formLinks.length);   // повідомлення
}


/* =========================================================
   ЗАВДАННЯ 6 (варіант 6.4). Масив В з від'ємних елементів масиву А
   ========================================================= */

// заповнити поле випадковими числами від -50 до 50
function fillRandom() {
  var n = parseInt(document.getElementById("array-size").value);
  if (isNaN(n) || n < 1) {
    alert("Введіть розмір масиву N (ціле число більше 0)");
    return;
  }

  var A = [];
  for (var i = 0; i < n; i++) {
    A.push(Math.floor(Math.random() * 101) - 50);
  }
  document.getElementById("array-input").value = A.join(", ");
}

function arrayTask() {
  var text = document.getElementById("array-input").value;

  // перетворюємо рядок "5, -3, 8" у масив чисел
  var A = text.split(",")
              .map(function (x) { return x.trim(); })
              .filter(function (x) { return x !== ""; })
              .map(Number);

  if (A.length === 0 || A.some(isNaN)) {
    alert("Введіть числа через кому, наприклад: 5, -3, 8, -1");
    return;
  }

  // будуємо масив B: беремо тільки від'ємні елементи
  var B = [];
  for (var i = 0; i < A.length; i++) {
    if (A[i] < 0) {
      B.push(A[i]);
    }
  }

  var result = "Завдання 6.4\n";
  result += "Масив A (N = " + A.length + "): [" + A.join(", ") + "]\n";
  result += "Масив B (від'ємні елементи): [" + B.join(", ") + "]\n";
  result += "Кількість елементів у B: " + B.length;

  if (B.length === 0) {
    result += "\nУ масиві A немає від'ємних елементів.";
  }

  document.getElementById("array-result").value = result;
  console.log(result);
}


/* =========================================================
   ЗАВДАННЯ 5. Пошук у тексті за допомогою регулярних виразів
   ========================================================= */

function searchInfo() {
  var text = document.getElementById("search-text").value;
  var pair = document.getElementById("letters").value;    // наприклад "к-о"
  var first = pair.split("-")[0];
  var last = pair.split("-")[1];

  if (text.trim() === "") {
    alert("Введіть текст для пошуку");
    return;
  }

  // 5.1 Слова: послідовності українських або латинських букв (з апострофом)
  var wordRegex = /[A-Za-zА-Яа-яІіЇїЄєҐґ'’]+/g;
  var words = text.match(wordRegex) || [];

  // 5.2 Слова, що починаються з букви first і закінчуються буквою last
  var letterRegex = new RegExp("^" + first + ".*" + last + "$", "i");
  var foundWords = words.filter(function (w) {
    return w.length > 1 && letterRegex.test(w);
  });

  // 5.3 Цифри: кожен окремий символ 0-9
  var digits = text.match(/\d/g) || [];

  // 5.4 Цілі числа: беремо всі числа і залишаємо ті, де немає крапки чи коми
  var allNumbers = text.match(/-?\d+([.,]\d+)?/g) || [];
  var integers = allNumbers.filter(function (num) {
    return /^-?\d+$/.test(num);
  });

  var result = "";
  result += "5.1. Кількість слів: " + words.length + "\n\n";
  result += "5.2. Слова на «" + first + "…" + last + "»: " + foundWords.length + "\n";
  result += "     " + (foundWords.join(", ") || "(не знайдено)") + "\n\n";
  result += "5.3. Цифр: " + digits.length + "\n";
  result += "     " + (digits.join(" ") || "(не знайдено)") + "\n\n";
  result += "5.4. Цілих чисел: " + integers.length + "\n";
  result += "     " + (integers.join(", ") || "(не знайдено)");

  document.getElementById("search-result").value = result;
  console.log(result);
}

// Приклад тексту, щоб швидко перевірити роботу
function fillExample() {
  document.getElementById("search-text").value =
    "Аптека ФармаЛайф працює з 2020 року. Какао і кіно не ліки, " +
    "а парацетамол коштує 35 грн. Партія вітамінів і олія евкаліпта вже в продажу. " +
    "Шафа та шапка біля входу. Температура 36.6, тиск 120 на 80, знижка -20%. " +
    "Гарячі напої, рука фармацевта і рецепт від лікаря.";
}
