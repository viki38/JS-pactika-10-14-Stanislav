document.addEventListener('DOMContentLoaded', function() {
  const predictions = [
    { text: "Вас ждёт успех в делах!", type: 'good' },
    { text: "Будьте осторожны: возможны неудачи.", type: 'bad' },
    { text: "Скоро вас посетит вдохновение.", type: 'good' },
    { text: "Не стоит начинать новые проекты на этой неделе.", type: 'bad' },
    { text: "Встреча с давним другом принесёт радость.", type: 'good' }
  ];

  const timerDiv = document.getElementById('timer');
  const textDiv = document.getElementById('text');
  const startBtn = document.getElementById('start');
  const stopBtn = document.getElementById('stop');

  let timerId;
  let isRunning = false;

  function getRandomNumber(max) {
    return Math.floor(Math.random() * max) + 1;
  }

  startBtn.addEventListener('click', function() {
    if (isRunning) return;

    isRunning = true;
    startBtn.classList.remove('active');
    stopBtn.classList.add('active');

    timerId = setInterval(() => {
      const randomNum = getRandomNumber(predictions.length);
      timerDiv.textContent = randomNum;
    }, 100);
  });

  stopBtn.addEventListener('click', function() {
    if (!isRunning) return;

    isRunning = false;
    clearInterval(timerId);

    const predictionIndex = parseInt(timerDiv.textContent) - 1;
    const predictionText = predictions[predictionIndex];

    textDiv.textContent = predictionText.text;

    if (predictionText.type === 'good') {
      textDiv.classList.add('prediction-good');
    } else {
      textDiv.classList.add('prediction-bad');
    }
    startBtn.classList.remove('active');
    stopBtn.classList.remove('active');
  });
});
