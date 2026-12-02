/* =========================================================
   Лабораторна робота №8. Растрова графіка на полотні <canvas>
   Автор: Іванійчук Максим Іванович, група 241б, варіант 19
   Сайт: аптека «ФармаЛайф»
   ========================================================= */

var canvas, context;
var xm, ym, xc, yc;      // розміри полотна та його центр
var koef = 50;           // масштаб: 1 одиниця = 50 пікселів

// Стан фігур, які можна змінювати подіями
var rectAngle = Math.PI / 5;   // кут повороту прямокутника
var triangleScale = 1;         // масштаб трикутника
var crossX = 0, crossY = 0;    // зсув хреста аптеки (стрілки клавіатури)
var pillX = 80;                // положення «пігулки» під час анімації
var pillStep = 3;              // крок руху пігулки
var pillAngle = 0;             // кут обертання пігулки
var animationId = null;        // номер анімації (щоб її зупинити)
var rhombs = [];               // ромби, додані кліком мишею
var extraFigure = false;       // чи додано фігуру кнопкою


/* ---------- Запуск після завантаження сторінки ---------- */
window.onload = function () {
  canvas = document.getElementById("drawingCanvas");
  context = canvas.getContext("2d");

  xm = canvas.width;  xc = xm / 2;
  ym = canvas.height; yc = ym / 2;

  // подія миші на полотні: клік додає ромб у місці кліку
  canvas.addEventListener("mousedown", doMouseDown, false);

  // подія клавіатури: стрілки переміщують хрест
  document.addEventListener("keydown", moveCross, false);

  drawScene();
};


/* ---------- Малюємо всю сцену з нуля ---------- */
function drawScene() {
  context.clearRect(0, 0, xm, ym);   // очищаємо полотно

  drawAxes();
  drawTriangle();
  drawRotatedTriangle();
  drawCircle();
  drawRotatedRect();
  drawEllipse();
  drawCross();
  drawPill();
  drawTitle();

  if (extraFigure) {
    drawExtraFigure();
  }

  // ромби, які користувач додав кліком
  for (var i = 0; i < rhombs.length; i++) {
    drawRhomb(rhombs[i].x, rhombs[i].y);
  }
}


/* ---------- 1. Осі координат зі стрілками і поділками ---------- */
function drawAxes() {
  context.beginPath();
  context.lineWidth = 2;
  context.strokeStyle = "#455a64";

  // вісь X
  context.moveTo(10, yc);
  context.lineTo(xm - 10, yc);
  context.lineTo(xm - 15, yc - 5);
  context.moveTo(xm - 10, yc);
  context.lineTo(xm - 15, yc + 5);

  // вісь Y
  context.moveTo(xc, ym - 10);
  context.lineTo(xc, 10);
  context.lineTo(xc - 5, 15);
  context.moveTo(xc, 10);
  context.lineTo(xc + 5, 15);

  // поділки на осі X
  var nx = xc / koef;
  for (var i = 1; i < nx; i++) {
    context.moveTo(xc + i * koef, yc + 5);
    context.lineTo(xc + i * koef, yc - 5);
    context.moveTo(xc - i * koef, yc + 5);
    context.lineTo(xc - i * koef, yc - 5);
  }

  // поділки на осі Y
  var ny = yc / koef;
  for (var j = 1; j < ny; j++) {
    context.moveTo(xc + 5, yc + j * koef);
    context.lineTo(xc - 5, yc + j * koef);
    context.moveTo(xc + 5, yc - j * koef);
    context.lineTo(xc - 5, yc - j * koef);
  }
  context.stroke();

  // підписи осей
  context.font = "bold 14px Arial";
  context.fillStyle = "#455a64";
  context.fillText("X", xm - 20, yc - 12);
  context.fillText("Y", xc + 10, 22);
  context.fillText("0", xc + 6, yc + 16);
}


/* ---------- 2. Трикутник (заливка + контур), можна збільшувати ---------- */
function drawTriangle() {
  var xe = xc + 2 * koef;
  var ye = yc - 1 * koef;
  var k = koef * triangleScale;

  context.beginPath();
  context.moveTo(xe, ye);
  context.lineTo(xe + 2 * k, ye);
  context.lineTo(xe + 1 * k, ye - 1.5 * k);
  context.closePath();

  context.fillStyle = "#ab47bc";        // заливка
  context.fill();
  context.lineWidth = 3;
  context.strokeStyle = "#1b5e20";      // контур
  context.stroke();
}


/* ---------- 3. Повернутий трикутник (translate + rotate) ---------- */
function drawRotatedTriangle() {
  var xe = xc + 2 * koef;
  var ye = yc + 2 * koef;

  context.save();                        // запам'ятовуємо налаштування
  context.translate(xe, ye);             // переносимо початок координат
  context.rotate(Math.PI / 3);           // повертаємо на 60°

  context.beginPath();
  context.moveTo(0, 0);
  context.lineTo(2 * koef, 0);
  context.lineTo(1 * koef, -1 * koef);
  context.closePath();
  context.fillStyle = "#ffee58";
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = "#f57f17";
  context.stroke();

  context.restore();                     // повертаємо налаштування
}


/* ---------- 4. Коло з радіальним градієнтом ---------- */
function drawCircle() {
  var xe = xc - 3 * koef;
  var ye = yc - 2 * koef;

  var gradient = context.createRadialGradient(xe - 15, ye - 15, 5, xe, ye, koef);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(1, "#43a047");

  context.beginPath();
  context.arc(xe, ye, 1 * koef, 0, 2 * Math.PI);
  context.fillStyle = gradient;
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = "#1b5e20";
  context.stroke();
}


/* ---------- 5. Напівпрозорий прямокутник, який можна обертати ---------- */
function drawRotatedRect() {
  var xe = xc - 3 * koef;
  var ye = yc + 1 * koef;

  context.save();
  context.translate(xe, ye);
  context.rotate(rectAngle);

  context.beginPath();
  // малюємо прямокутник навколо центру, щоб він обертався «на місці»
  context.rect(-1.5 * koef, -0.5 * koef, 3 * koef, 1 * koef);
  context.fillStyle = "rgba(255, 193, 7, 0.6)";
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = "#e65100";
  context.stroke();

  context.restore();
}


/* ---------- 6. Еліпс з пунктирним контуром ---------- */
function drawEllipse() {
  var xe = xc + 6 * koef;
  var ye = yc - 3 * koef;

  context.beginPath();
  context.ellipse(xe, ye, 1.2 * koef, 0.6 * koef, Math.PI / 8, 0, 2 * Math.PI);
  context.fillStyle = "rgba(33, 150, 243, 0.4)";
  context.fill();
  context.setLineDash([8, 4]);           // пунктир
  context.lineWidth = 2;
  context.strokeStyle = "#0d47a1";
  context.stroke();
  context.setLineDash([]);               // повертаємо суцільну лінію
}


/* ---------- 7. Хрест аптеки (рухається стрілками клавіатури) ---------- */
function drawCross() {
  var xe = xc + 5 * koef + crossX;
  var ye = yc + 2 * koef + crossY;
  var s = 20;

  context.fillStyle = "#2e7d32";
  context.fillRect(xe - s / 2, ye - 1.5 * s, s, 3 * s);   // вертикальна частина
  context.fillRect(xe - 1.5 * s, ye - s / 2, 3 * s, s);   // горизонтальна частина

  context.lineWidth = 2;
  context.strokeStyle = "#1b5e20";
  context.strokeRect(xe - 1.5 * s - 6, ye - 1.5 * s - 6, 3 * s + 12, 3 * s + 12);
}


/* ---------- 8. «Пігулка» (рухається в анімації) ---------- */
function drawPill() {
  var ye = ym - 40;

  context.save();
  context.translate(pillX, ye);
  context.rotate(pillAngle);

  // ліва половина - червона
  context.beginPath();
  context.arc(-15, 0, 15, Math.PI / 2, 3 * Math.PI / 2);
  context.lineTo(0, -15);
  context.lineTo(0, 15);
  context.closePath();
  context.fillStyle = "#e53935";
  context.fill();

  // права половина - біла
  context.beginPath();
  context.arc(15, 0, 15, -Math.PI / 2, Math.PI / 2);
  context.lineTo(0, 15);
  context.lineTo(0, -15);
  context.closePath();
  context.fillStyle = "#ffffff";
  context.fill();

  // контур пігулки
  context.beginPath();
  context.arc(-15, 0, 15, Math.PI / 2, 3 * Math.PI / 2);
  context.lineTo(15, -15);
  context.arc(15, 0, 15, -Math.PI / 2, Math.PI / 2);
  context.closePath();
  context.lineWidth = 2;
  context.strokeStyle = "#424242";
  context.stroke();

  context.restore();
}


/* ---------- 9. Назва на полотні (текст) ---------- */
function drawTitle() {
  context.font = "bold 20px Arial";
  context.textAlign = "left";
  context.fillStyle = "#1b5e20";
  context.fillText("ФармаЛайф", 20, 30);

  context.font = "14px Arial";
  context.strokeStyle = "#66bb6a";
  context.lineWidth = 1;
  context.strokeText("растрова графіка", 20, 50);
}


/* ---------- 10. Додаткова фігура (кнопка «Додати фігуру») ---------- */
function drawExtraFigure() {
  var xe = xc - 6 * koef;
  var ye = yc + 2 * koef;

  // п'ятикутник
  context.beginPath();
  for (var i = 0; i < 5; i++) {
    var angle = -Math.PI / 2 + i * 2 * Math.PI / 5;
    var px = xe + 40 * Math.cos(angle);
    var py = ye + 40 * Math.sin(angle);
    if (i === 0) {
      context.moveTo(px, py);
    } else {
      context.lineTo(px, py);
    }
  }
  context.closePath();
  context.fillStyle = "rgba(255, 0, 0, 0.3)";
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = "orange";
  context.stroke();
}


/* ---------- 11. Ромб з лінійним градієнтом (клік мишею) ---------- */
function drawRhomb(xe, ye) {
  var k = 30;

  context.beginPath();
  context.moveTo(xe, ye - k);
  context.lineTo(xe + k, ye);
  context.lineTo(xe, ye + k);
  context.lineTo(xe - k, ye);
  context.closePath();

  var gradient = context.createLinearGradient(xe - k, ye, xe + k, ye);
  gradient.addColorStop(0, "yellow");
  gradient.addColorStop(1, "blue");
  context.fillStyle = gradient;
  context.fill();
  context.lineWidth = 2;
  context.strokeStyle = "orange";
  context.stroke();
}


/* =========================================================
   ПОДІЇ: трансформація та переміщення фігур
   ========================================================= */

// Клік мишею по полотну - новий ромб у точці кліку
function doMouseDown(event) {
  var rect = canvas.getBoundingClientRect();
  var xe = event.clientX - rect.left;
  var ye = event.clientY - rect.top;

  rhombs.push({ x: xe, y: ye });
  drawScene();
  showInfo("Додано ромб у точці (" + Math.round(xe) + ", " + Math.round(ye) + ")");
}

// Кнопка «Додати фігуру»
function addFigure() {
  extraFigure = true;
  drawScene();
  showInfo("Додано п'ятикутник");
}

// Кнопка «Повернути прямокутник» - +15°
function rotateRect() {
  rectAngle += Math.PI / 12;
  drawScene();
  showInfo("Прямокутник повернуто, кут = " + Math.round(rectAngle * 180 / Math.PI) + "°");
}

// Кнопка «Збільшити трикутник» - масштаб від 1 до 2
function scaleTriangle() {
  triangleScale += 0.2;
  if (triangleScale > 2) {
    triangleScale = 1;
  }
  drawScene();
  showInfo("Масштаб трикутника: " + triangleScale.toFixed(1));
}

// Стрілки клавіатури - рух хреста
function moveCross(event) {
  var step = 10;
  if (event.key === "ArrowLeft")       crossX -= step;
  else if (event.key === "ArrowRight") crossX += step;
  else if (event.key === "ArrowUp")    crossY -= step;
  else if (event.key === "ArrowDown")  crossY += step;
  else return;                         // інші клавіші ігноруємо

  event.preventDefault();              // щоб сторінка не прокручувалась
  drawScene();
  showInfo("Хрест переміщено: зсув (" + crossX + ", " + crossY + ")");
}

// Один кадр анімації - пігулка котиться і відбивається від країв
function animatePill() {
  pillX += pillStep;
  pillAngle += pillStep / 15;

  if (pillX > xm - 40 || pillX < 40) {
    pillStep = -pillStep;              // змінюємо напрямок
  }

  drawScene();
  animationId = requestAnimationFrame(animatePill);
}

// Кнопка «Старт / Стоп анімації»
function toggleAnimation() {
  var button = document.getElementById("anim-button");

  if (animationId === null) {
    animatePill();
    button.textContent = "Зупинити анімацію";
    showInfo("Анімація запущена");
  } else {
    cancelAnimationFrame(animationId);
    animationId = null;
    button.textContent = "Запустити анімацію";
    showInfo("Анімація зупинена");
  }
}

// Кнопка «Скинути» - повертаємо все як було
function resetScene() {
  if (animationId !== null) {
    toggleAnimation();
  }
  rectAngle = Math.PI / 5;
  triangleScale = 1;
  crossX = 0;
  crossY = 0;
  pillX = 80;
  pillStep = 3;
  pillAngle = 0;
  rhombs = [];
  extraFigure = false;
  drawScene();
  showInfo("Полотно повернуто до початкового стану");
}

// Рядок з інформацією під полотном
function showInfo(text) {
  var info = document.getElementById("canvas-info");
  if (info) {
    info.textContent = text;
  }
  console.log(text);
}
