// exercises.js — УЛУЧШЕННЫЕ УПРАЖНЕНИЯ С ТАЙМЕРАМИ И ЗВУКОВЫМ СИГНАЛОМ

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('exercisesGrid');

    const exercises = [
        {
            id: "breathing-478",
            title: "Дыхание 4-7-8",
            description: "Мощная техника для быстрого снятия тревоги",
            duration: 4,
            steps: [
                { action: "Вдох", duration: 4, color: "#9CAF88", sound: "in" },
                { action: "Задержка", duration: 7, color: "#B4A7D6", sound: "hold" },
                { action: "Выдох", duration: 8, color: "#8AA2A9", sound: "out" }
            ],
            instruction: "Вдох через нос на 4 секунды → Задержка дыхания на 7 секунд → Медленный выдох через рот на 8 секунд"
        },
        {
            id: "square-breathing",
            title: "Квадратное дыхание",
            description: "Помогает успокоиться и сосредоточиться",
            duration: 4,
            steps: [
                { action: "Вдох", duration: 4, color: "#9CAF88", sound: "in" },
                { action: "Задержка", duration: 4, color: "#B4A7D6", sound: "hold" },
                { action: "Выдох", duration: 4, color: "#8AA2A9", sound: "out" },
                { action: "Задержка", duration: 4, color: "#B4A7D6", sound: "hold" }
            ],
            instruction: "Дышите по квадрату: вдох → задержка → выдох → задержка. По 4 секунды на каждую фазу."
        },
        {
            id: "grounding-54321",
            title: "Техника заземления 5-4-3-2-1",
            description: "Быстро возвращает в «здесь и сейчас» при панике",
            duration: 30,
            steps: [
                { action: "5 вещей, которые вы видите", duration: 30, color: "#9CAF88", sound: "step" },
                { action: "4 вещи, которые можете потрогать", duration: 24, color: "#B4A7D6", sound: "step" },
                { action: "3 звука, которые слышите", duration: 18, color: "#8AA2A9", sound: "step" },
                { action: "2 запаха", duration: 12, color: "#9CAF88", sound: "step" },
                { action: "1 вкус", duration: 6, color: "#B4A7D6", sound: "complete" }
            ],
            instruction: "Назови по очереди: 5 вещей, которые видишь → 4, которые можешь потрогать → 3 звука → 2 запаха → 1 вкус"
        }
    ];

    grid.innerHTML = exercises.map(ex => {
        const icons = {
            "breathing-478": "🌬️",
            "square-breathing": "🟦",
            "grounding-54321": "🌍"
        };
        const images = {
            "breathing-478": "../assets/images/упражнение 1.jpg",
            "square-breathing": "../assets/images/упражнение 2.jpg",
            "grounding-54321": "../assets/images/упражнение 3.jpg"
        };
        const hasImage = images[ex.id];
        return `
        <div class="exercise-card" data-id="${ex.id}">
            <div class="exercise-card__image-wrapper ${hasImage ? 'exercise-card__image-wrapper--has-image' : ''}">
                ${hasImage 
                    ? `<img src="${images[ex.id]}" alt="${ex.title}" loading="lazy" class="exercise-card__image" onerror="this.parentElement.classList.remove('exercise-card__image-wrapper--has-image'); this.remove();">`
                    : ''
                }
            </div>
            <h3 class="exercise-card__title">${ex.title}</h3>
            <p class="exercise-card__description">${ex.description}</p>
            <button class="exercise-card__button">Начать упражнение</button>

            <!-- Таймер — скрыт по умолчанию -->
            <div class="exercise-card__timer" hidden>
                <div class="exercise-card__timer-circle">
                    <svg viewBox="0 0 100 100" class="exercise-card__timer-svg">
                        <circle cx="50" cy="50" r="45" class="exercise-card__timer-bg"/>
                        <circle cx="50" cy="50" r="45" class="exercise-card__timer-progress" id="progress-${ex.id}"/>
                    </svg>
                    <div class="exercise-card__timer-display">
                        <div class="exercise-card__timer-phase" id="phase-${ex.id}">Готовимся...</div>
                        <div class="exercise-card__timer-seconds" id="seconds-${ex.id}">0</div>
                    </div>
                </div>
                <p class="exercise-card__timer-instruction" id="instruction-${ex.id}">${ex.instruction}</p>
                <button class="exercise-card__timer-stop">Стоп</button>
            </div>
        </div>
    `;
    }).join('');

    // Запуск упражнения
    document.querySelectorAll('.exercise-card__button').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.exercise-card');
            const timer = card.querySelector('.exercise-card__timer');
            const exercise = exercises.find(e => e.id === card.dataset.id);
            
            card.querySelector('.exercise-card__button').style.display = 'none';
            timer.hidden = false;
            
            startExercise(exercise, card);
        });
    });
});

// Функция для воспроизведения звукового сигнала
function playSound(type = 'tick') {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Настройки звука в зависимости от типа
        switch(type) {
            case 'in':
                oscillator.frequency.value = 400; // Более низкий тон для вдоха
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
            case 'out':
                oscillator.frequency.value = 300; // Ещё ниже для выдоха
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.4);
                break;
            case 'hold':
                oscillator.frequency.value = 350;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
            case 'step':
                oscillator.frequency.value = 500;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
            case 'complete':
                // Приятный завершающий аккорд
                [523.25, 659.25, 783.99].forEach((freq, i) => {
                    const osc = audioContext.createOscillator();
                    const gain = audioContext.createGain();
                    osc.connect(gain);
                    gain.connect(audioContext.destination);
                    osc.frequency.value = freq;
                    osc.type = 'sine';
                    gain.gain.setValueAtTime(0.1, audioContext.currentTime + i * 0.1);
                    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5 + i * 0.1);
                    osc.start(audioContext.currentTime + i * 0.1);
                    osc.stop(audioContext.currentTime + 0.5 + i * 0.1);
                });
                break;
            default: // tick
                oscillator.frequency.value = 800;
                oscillator.type = 'sine';
                gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
        }
    } catch (error) {
        // Если Web Audio API не поддерживается, просто игнорируем
        console.log('Звук недоступен:', error);
    }
}

function startExercise(exercise, card) {
    let stepIndex = 0;
    let timeLeft = exercise.steps[stepIndex].duration;
    const progress = card.querySelector(`#progress-${exercise.id}`);
    const phaseEl = card.querySelector(`#phase-${exercise.id}`);
    const secondsEl = card.querySelector(`#seconds-${exercise.id}`);
    const instructionEl = card.querySelector(`#instruction-${exercise.id}`);
    const stopBtn = card.querySelector('.exercise-card__timer-stop');

    const totalDuration = exercise.steps.reduce((a, b) => a + b.duration, 0);
    let elapsed = 0;
    let timerInterval = null;

    // Инициализация SVG круга
    const circumference = 2 * Math.PI * 45; // радиус = 45
    progress.style.strokeDasharray = circumference;
    progress.style.strokeDashoffset = circumference;
    progress.style.stroke = exercise.steps[stepIndex].color || '#9CAF88';
    progress.style.transition = 'stroke-dashoffset 0.3s ease, stroke 0.3s ease';

    // Обновление фазы
    const updatePhase = () => {
        const step = exercise.steps[stepIndex];
        phaseEl.textContent = step.action;
        phaseEl.style.color = step.color || '#9CAF88';
        progress.style.stroke = step.color || '#9CAF88';
        
        // Воспроизведение звука при смене фазы
        if (step.sound) {
            playSound(step.sound);
        }
    };

    updatePhase();

    timerInterval = setInterval(() => {
        // Обновляем прогресс круга
        elapsed++;
        const percent = (elapsed / totalDuration) * 100;
        const offset = circumference - (circumference * percent / 100);
        progress.style.strokeDashoffset = offset;

        // Обновляем секунды
        secondsEl.textContent = timeLeft;
        
        // Воспроизводим тикающий звук на последней секунде каждого шага
        if (timeLeft === 1 && stepIndex < exercise.steps.length - 1) {
            playSound('tick');
        }

        if (--timeLeft < 0) {
            stepIndex++;
            if (stepIndex >= exercise.steps.length) {
                clearInterval(timerInterval);
                phaseEl.textContent = "Готово! Вы молодец ✨";
                secondsEl.textContent = "0";
                progress.style.strokeDashoffset = 0;
                stopBtn.textContent = "Закрыть";
                stopBtn.onclick = () => {
                    card.querySelector('.exercise-card__timer').hidden = true;
                    card.querySelector('.exercise-card__button').style.display = 'block';
                    stopBtn.textContent = "Стоп";
                    stopBtn.onclick = null;
                };
                
                // Воспроизводим завершающий звук
                playSound('complete');
                return;
            }
            timeLeft = exercise.steps[stepIndex].duration;
            updatePhase();
        }
    }, 1000);

    // Кнопка стоп
    stopBtn.onclick = () => {
        clearInterval(timerInterval);
        card.querySelector('.exercise-card__timer').hidden = true;
        card.querySelector('.exercise-card__button').style.display = 'block';
        stopBtn.onclick = null;
    };
}
