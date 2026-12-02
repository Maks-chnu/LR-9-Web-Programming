/* =========================================================
   Лабораторна робота №9. Бібліотека аудіо- та відеоресурсів
   Автор: Іванійчук Максим Іванович, група 241б, варіант 19
   Сайт: аптека «ФармаЛайф»
   ========================================================= */


/* ---------- Вибір формату, який підтримує браузер ----------
   canPlayType повертає "probably", "maybe" або "" (не підтримує) */
function audioFile(name) {
  var test = document.createElement("audio");
  if (test.canPlayType("audio/mpeg") !== "") {
    return "media/audio/" + name + ".mp3";
  }
  return "media/audio/" + name + ".ogg";
}

function videoFile(name) {
  var test = document.createElement("video");
  if (test.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"') !== "") {
    return "media/video/" + name + ".mp4";
  }
  return "media/video/" + name + ".webm";
}


/* ---------- Аудіо: вибір треку зі списку ---------- */
function set_arec() {
  var by_sel = document.getElementById("issel");
  var my_a = document.getElementById("mypl");
  var my_v = document.getElementById("myVideo1");

  my_a.src = audioFile(by_sel.value);
  my_a.play();
  my_v.pause();      // щоб не грало одночасно

  var title = by_sel.options[by_sel.selectedIndex].text;
  document.getElementById("audio-caption").textContent = "Зараз грає: " + title;
}


/* ---------- Відео: вибір ролика зі списку ---------- */
function set_vrec() {
  var by_sel = document.getElementById("is_v_sel");
  var my_a = document.getElementById("mypl");
  var my_v = document.getElementById("myVideo1");

  my_v.src = videoFile(by_sel.value);
  my_v.poster = "media/video/" + by_sel.value + ".jpg";
  my_v.play();
  my_a.pause();

  var title = by_sel.options[by_sel.selectedIndex].text;
  document.getElementById("video-caption").textContent = "Відео: " + title;
}


/* ---------- Кнопки керування ---------- */

// який плеєр зараз обрано перемикачем (radio)
function currentPlayer() {
  var isVideo = document.getElementById("type-video").checked;
  return isVideo ? document.getElementById("myVideo1")
                 : document.getElementById("mypl");
}

function playMedia() {
  currentPlayer().play();
}

function pauseMedia() {
  currentPlayer().pause();
}

function stopMedia() {
  var player = currentPlayer();
  player.pause();
  player.currentTime = 0;      // повертаємо на початок
}

// гучність з повзунка (input type="range" від 0 до 100)
function setVolume() {
  var value = document.getElementById("volume").value;
  document.getElementById("mypl").volume = value / 100;
  document.getElementById("myVideo1").volume = value / 100;
  document.getElementById("volume-value").textContent = value + "%";
}

// повтор (checkbox)
function setLoop() {
  var loop = document.getElementById("loop").checked;
  document.getElementById("mypl").loop = loop;
  document.getElementById("myVideo1").loop = loop;
}

// вимкнути звук (checkbox)
function setMuted() {
  var muted = document.getElementById("muted").checked;
  document.getElementById("mypl").muted = muted;
  document.getElementById("myVideo1").muted = muted;
}

// швидкість відтворення (select)
function setSpeed() {
  var speed = parseFloat(document.getElementById("speed").value);
  document.getElementById("mypl").playbackRate = speed;
  document.getElementById("myVideo1").playbackRate = speed;
}


/* ---------- Перевірка підтримки відео (як у прикладі методички) ---------- */
function checkVideo() {
  var result = document.getElementById("checkVideoResult");

  if (!document.createElement("video").canPlayType) {
    result.innerHTML = "Вибачте. Браузер не підтримує тег video.";
    return;
  }

  var vidTest = document.createElement("video");
  var mp4Test = vidTest.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"');
  var webmTest = vidTest.canPlayType('video/webm; codecs="vp8, vorbis"');
  var oggTest = vidTest.canPlayType('video/ogg; codecs="theora, vorbis"');

  result.innerHTML =
    "MP4 (H.264): " + answer(mp4Test) + "<br>" +
    "WebM (VP8): " + answer(webmTest) + "<br>" +
    "OGG (Theora): " + answer(oggTest);
}

// переводимо відповідь canPlayType на українську
function answer(value) {
  if (value === "probably") return "Так!";
  if (value === "maybe") return "Частково підтримує";
  return "Не підтримує";
}
