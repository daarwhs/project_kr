class TestManager {
    constructor() {
        this.tests = {
            anxiety: this.getAnxietyTest(),
            burnout: this.getBurnoutTest(),
            sleep:   this.getSleepTest()
        };
        this.currentTest = null;
        this.currentQuestion = 0;
        this.answers = [];
        this.init();
    }

    init() {
    // Запуск теста
    document.querySelectorAll('[data-test]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.startTest(e.currentTarget.dataset.test);
        });
    });

    this.renderHistory();

    // Очистка истории
    document.getElementById('clearTestHistory')?.addEventListener('click', () => {
        if (confirm('Удалить всю историю тестов? Это нельзя отменить.')) {
            localStorage.removeItem('mindcare_tests');
            this.renderHistory();
            utils.showNotification('История очищена', 'info');
        }
    });

    // ЭКСПОРТ ДАННЫХ — РАБОЧАЯ КНОПКА!
    document.getElementById('exportTestData')?.addEventListener('click', () => {
        const history = JSON.parse(localStorage.getItem('mindcare_tests') || '[]');
        
        if (history.length === 0) {
            utils.showNotification('Нет данных для экспорта', 'warning');
            return;
        }

        // Формируем красивые данные
        const exportData = history.map(item => ({
            'Дата': utils.formatDate(item.date, 'full'),
            'Тест': item.test,
            'Баллы': item.score,
            'Уровень': item.level
        }));

        // Предлагаем выбрать формат
        if (confirm('Экспорт в JSON — нажмите ОК\nЭкспорт в CSV — нажмите Отмена')) {
            utils.exportData(history, 'mindcare_тесты', 'json');
        } else {
            utils.exportData(exportData, 'mindcare_тесты', 'csv');
        }

        utils.showNotification('Данные экспортированы!', 'success');
    });
}

    // Твои три теста — оставь свои вопросы, только формат чуть упрощён
    getAnxietyTest() {
    return {
        id: "anxiety",
        title: "Тест на уровень тревожности",
        questions: [
            { text: "Чувство нервозности, тревоги или внутреннего напряжения", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Невозможность перестать или контролировать беспокойство", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Слишком сильное беспокойство по разным поводам", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Трудности с расслаблением", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Беспокойство настолько сильное, что трудно усидеть на месте", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Легко возникающее раздражение или вспыльчивость", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Чувство страха, будто должно случиться что-то ужасное", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Ощущение сердцебиения или учащённого пульса", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Головокружение или ощущение, будто сейчас упадёте в обморок", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Ощущение удушья или нехватки воздуха", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Дрожь в руках или теле", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] },
            { text: "Ощущение жара или приливов/озноба", values: [0,1,2,3], labels: ["Почти никогда", "Иногда", "Часто", "Постоянно"] }
        ],
        interpret(score) {
            if (score <= 7) return { level: "Минимальная", color: "#4CAF50", desc: "Всё в норме, вы спокойны большую часть времени" };
            if (score <= 15) return { level: "Лёгкая", color: "#FFEB3B", desc: "Есть некоторая тревога, но она не сильно мешает жизни" };
            if (score <= 25) return { level: "Умеренная", color: "#FF9800", desc: "Тревога заметно присутствует, уже влияет на настроение и сон, стоит обратить внимание" };
            if (score <= 36) return { level: "Выраженная", color: "#F44336", desc: "Тревога сильная, значительно снижает качество жизни" };
            return { level: "Тяжёлая", color: "#D32F2F", desc: "Может соответствовать тревожному расстройству, рекомендуется обратиться к специалисту" };
        }
    };
}


    getBurnoutTest() {
        return {
        id: "student-burnout",
        title: "Опросник учебного выгорания для студентов университета",
        description: "Оцени, как ты себя чувствовал(-а) за последний месяц обучения",
        questions: [
            { text: "Я чувствую себя эмоционально истощённым(-ой) от учёбы", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "После занятий я чувствую себя выжатым(-ой), как лимон", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Утром мне тяжело заставить себя идти на пары", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Мне всё равно, сдам я экзамен или нет", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Я стал(-а) относиться к одногруппникам и преподавателям более цинично", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Я ловлю себя на мысли, что учёба бессмысленна", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Я легко раздражаюсь на парах или при выполнении заданий", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Мне кажется, что я уже не способен(-на) учиться так же эффективно, как раньше", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Я почти не испытываю радости от успехов в учёбе", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Я часто откладываю учёбу и делаю всё в последний момент", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Мне трудно сосредоточиться на лекциях и учебниках", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Я чувствую усталость ещё до начала учебного дня", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Мне кажется, что я трачу силы впустую, даже когда стараюсь", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Я стал(-а) реже общаться с одногруппниками вне учёбы", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] },
            { text: "Когда думаю о следующем семестре — чувствую только усталость и апатию", values: [0,1,2,3,4,5,6], labels: ["Никогда", "Очень редко", "Редко", "Иногда", "Часто", "Очень часто", "Каждый день"] }
        ],
        scale: "0 = никогда, 1 = очень редко, 2 = редко, 4 = часто, 5 = очень часто, 6 = каждый день",
        interpret(score) {
            // Максимум 15 × 6 = 90 баллов
            if (score <= 24) return { level: "Выгорания нет или минимальное", color: "#4CAF50", desc: "Ты в хорошей форме, учёба тебя пока не истощает" };
            if (score <= 38) return { level: "Лёгкие признаки выгорания", color: "#FFEB3B", desc: "Есть усталость, но пока всё под контролем. Пора вводить отдых и заботу о себе" };
            if (score <= 52) return { level: "Умеренное выгорание", color: "#FF9800", desc: "Выгорание уже заметно влияет на учёбу и настроение. Нужно срочно что-то менять" };
            if (score <= 67) return { level: "Выраженное выгорание", color: "#F44336", desc: "Сильное истощение. Без изменений ситуация будет только хуже" };
            return { level: "Тяжёлое выгорание", color: "#D32F2F", desc: "Критический уровень. Настоятельно рекомендую обратиться к психологу университета или специалисту" };
        }
    }; 
}

    getSleepTest()   { 
        
  return {
    id: "student-sleep-quality",
    title: "Тест на качество сна для студентов",
    description: "Оцени свой сон за последний месяц. Отвечай честно — это поможет понять, насколько твой режим сна устойчив.",
    questions: [
        { 
            text: "Как часто ты засыпаешь позже, чем планировал(а) из-за учёбы, телефона или стресса?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто тебе сложно уснуть из-за мысленной гонки, переживаний или задач на завтра?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто ты просыпаешься ночью или слишком рано и не можешь легко заснуть снова?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто ты просыпаешься уставшим(-ой) и с ощущением, что сна было мало?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто тебе приходится спать менее 6 часов из-за нагрузки, дедлайнов или расписания?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто ты чувствуешь сонливость днём (на парах, в транспорте, за компьютером)?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто тебе приходится пить кофе/энергетики, чтобы держаться бодрым?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто учебный стресс или дедлайны ухудшают твой сон?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Как часто у тебя бывают кошмары, тревожные сны или слишком напряжённый сон?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        },
        { 
            text: "Насколько тебя беспокоят текущие проблемы со сном?",
            values: [0,1,2,3],
            labels: ["почти никогда", "иногда", "часто", "постоянно"]
        }
    ],
    scale: "0 = почти никогда, 1 = иногда, 2 = часто, 3 = постоянно",
    interpret(score) {
        // максимум 30 баллов
        if (score <= 5) return { 
            level: "Очень хорошее качество сна", 
            color: "#4CAF50", 
            desc: "Ты спишь стабильно хорошо, режим в порядке!" 
        };
        if (score <= 10) return { 
            level: "Хорошее качество сна", 
            color: "#8BC34A", 
            desc: "Сон в целом нормальный, но иногда бывают сбои — это нормально для учебной нагрузки." 
        };
        if (score <= 15) return { 
            level: "Умеренные проблемы со сном", 
            color: "#FF9800", 
            desc: "Стресс и нагрузки заметно влияют на сон. Стоит поработать над гигиеной сна." 
        };
        if (score <= 21) return { 
            level: "Плохое качество сна", 
            color: "#F44336", 
            desc: "Режим сна нарушен, что уже влияет на энергию и концентрацию. Попробуй восстановить рутину." 
        };
        return { 
            level: "Очень плохое качество сна", 
            color: "#D32F2F", 
            desc: "Есть серьёзные нарушения сна. Желательно обратиться к врачу или сомнологу." 
        };
    }
};


 }

    startTest(type) {
        this.currentTest = this.tests[type];
        this.currentQuestion = 0;
        this.answers = [];
        this.renderQuestion();
    }

    renderQuestion() {
        const area = document.getElementById('testArea');
        if (!area) return;

        const q = this.currentTest.questions[this.currentQuestion];
        const progressPercent = ((this.currentQuestion + 1) / this.currentTest.questions.length) * 100;
        
        // Получаем метки для вариантов ответов
        const labels = q.labels || ["Почти никогда", "Иногда", "Часто", "Постоянно"];
        const maxValue = Math.max(...q.values);
        const maxScore = this.currentTest.questions.reduce((sum, q) => sum + Math.max(...q.values), 0);

        // Восстанавливаем сохранённый ответ, если есть
        const savedAnswer = this.answers[this.currentQuestion];

        area.innerHTML = `
            <div class="test-active">
                <h3 class="test-active__title">${this.currentTest.title}</h3>
                <div class="test-active__progress">
                    <div class="test-active__progress-bar">
                        <div class="test-active__progress-fill" style="width: ${progressPercent}%"></div>
                    </div>
                    <div class="test-active__progress-text">
                        <span>Вопрос ${this.currentQuestion + 1} из ${this.currentTest.questions.length}</span>
                        <span>${Math.round(progressPercent)}%</span>
                    </div>
                </div>
                <p class="test-active__question">${q.text}</p>
                <div class="test-active__options">
                    ${labels.map((label, i) => {
                        const value = q.values[i];
                        const isSelected = savedAnswer === value ? 'test-active__option--selected' : '';
                        return `
                            <button class="test-active__option ${isSelected}" data-value="${value}">
                                ${label}
                            </button>
                        `;
                    }).join('')}
                </div>
                <div class="test-active__navigation">
                    ${this.currentQuestion > 0 ? `
                        <button class="test-active__button test-active__button--prev" id="testPrev">
                            ← Назад
                        </button>
                    ` : '<div></div>'}
                    <button class="test-active__button test-active__button--next" id="testNext" ${savedAnswer === undefined ? 'disabled' : ''}>
                        ${this.currentQuestion === this.currentTest.questions.length - 1 ? 'Завершить' : 'Далее →'}
                    </button>
                </div>
            </div>
        `;

        // Выбор ответа
        area.querySelectorAll('.test-active__option').forEach(btn => {
            btn.addEventListener('click', () => {
                area.querySelectorAll('.test-active__option').forEach(b => 
                    b.classList.remove('test-active__option--selected')
                );
                btn.classList.add('test-active__option--selected');
                this.answers[this.currentQuestion] = +btn.dataset.value;
                
                const nextBtn = document.getElementById('testNext');
                if (nextBtn) nextBtn.disabled = false;
            });
        });

        // Навигация
        const nextBtn = document.getElementById('testNext');
        const prevBtn = document.getElementById('testPrev');
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (this.answers[this.currentQuestion] === undefined) return;
                
                if (this.currentQuestion < this.currentTest.questions.length - 1) {
                    this.currentQuestion++;
                    this.renderQuestion();
                    // Прокрутка к началу вопроса
                    area.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    this.showResult();
                }
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                this.currentQuestion--;
                this.renderQuestion();
                area.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        }
    }

    showResult() {
        const area = document.getElementById('testArea');
        if (!area) return;
        
        const score = this.answers.reduce((a, b) => a + (b || 0), 0);
        const res = this.currentTest.interpret(score);
        const maxScore = this.currentTest.questions.reduce((sum, q) => sum + Math.max(...q.values), 0);

        // Определяем иконку в зависимости от уровня результата
        let resultIcon = '📊';
        if (score <= maxScore * 0.2) resultIcon = '✅';
        else if (score <= maxScore * 0.4) resultIcon = '👍';
        else if (score <= maxScore * 0.6) resultIcon = '⚠️';
        else if (score <= maxScore * 0.8) resultIcon = '🔔';
        else resultIcon = '🚨';

        area.innerHTML = `
            <div class="test-result">
                <div class="test-result__image">${resultIcon}</div>
                <h2 class="test-result__title">Готово!</h2>
                <div class="test-result__score">
                    <span class="test-result__number">${score}</span>
                    <span class="test-result__max"> / ${maxScore}</span>
                </div>
                <h3 class="test-result__level" style="color: ${res.color}; background-color: ${res.color}20;">
                    ${res.level}
                </h3>
                <p class="test-result__description">${res.desc}</p>
                <div class="test-result__warning">
                    ⚠️ <strong>Важно:</strong> Этот тест — не медицинская диагностика. 
                    При серьёзных проблемах обратитесь к специалисту.
                </div>
                <div class="test-result__actions">
                    <button id="saveResult" class="test-result__action-button test-result__action-button--save">
                        💾 Сохранить результат
                    </button>
                    <button id="again" class="test-result__action-button test-result__action-button--again">
                        🔄 Пройти заново
                    </button>
                </div>
            </div>
        `;

        // Прокрутка к результатам
        area.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Обработчики событий
        const saveBtn = document.getElementById('saveResult');
        const againBtn = document.getElementById('again');

        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                this.saveToStorage(score, res);
                saveBtn.disabled = true;
                saveBtn.textContent = '✅ Сохранено';
                saveBtn.classList.add('test-result__action-button--saved');
            });
        }

        if (againBtn) {
            againBtn.addEventListener('click', () => {
                this.startTest(this.currentTest.id);
            });
        }
    }
        // === СОХРАНЕНИЕ В LOCALSTORAGE (РАБОЧАЯ ВЕРСИЯ) ===
    saveToStorage(score, result) {
        let history = [];
        const saved = localStorage.getItem('mindcare_tests');
        if (saved) {
            try {
                history = JSON.parse(saved);
            } catch (e) {
                console.error('Ошибка парсинга истории тестов');
                history = [];
            }
        }

        history.push({
            test: this.currentTest.title,
            score: score,
            level: result.level,
            date: new Date().toISOString().split('T')[0],
            timestamp: Date.now()
        });

        localStorage.setItem('mindcare_tests', JSON.stringify(history));
        this.renderHistory(); // сразу обновляем
        utils.showNotification('Результат сохранён!', 'success');
    }

    // === КРАСИВАЯ ИСТОРИЯ (РАБОЧАЯ ВЕРСИЯ) ===
    renderHistory() {
        const list = document.getElementById('testsHistoryList');
        const empty = document.getElementById('testsHistoryEmpty');
        if (!list || !empty) return;

        let history = [];
        const saved = localStorage.getItem('mindcare_tests');
        if (saved) {
            try {
                history = JSON.parse(saved);
            } catch (e) {
                console.error('Ошибка чтения истории тестов');
            }
        }

        if (history.length === 0) {
            list.innerHTML = '';
            empty.style.display = 'block';
            return;
        }

        empty.style.display = 'none';
        list.innerHTML = history.slice().reverse().map(item => {
            const levelClass = `level-${item.level.toLowerCase().replace(/ /g, '-').replace(/[^a-z-]/g, '')}`;
            return `
                <div class="tests-history__item">
                    <div class="tests-history__item-header">
                        <div class="tests-history__item-title">${item.test}</div>
                        <div class="tests-history__item-level ${levelClass}">${item.level}</div>
                    </div>
                    <div class="tests-history__item-score">${item.score} баллов</div>
                    <div class="tests-history__item-date">
                        ${new Date(item.date).toLocaleDateString('ru-RU', { 
                            day: 'numeric', 
                            month: 'long', 
                            year: 'numeric' 
                        })}
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Запуск
document.addEventListener('DOMContentLoaded', () => {
    window.tests = new TestManager();
});