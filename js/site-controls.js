/**
 * ============================================
 * УПРАВЛЕНИЕ ТЕМОЙ И БЫСТРЫМ ВЫХОДОМ
 * ============================================
 */

(function() {
    'use strict';

    // ============================================
    // УПРАВЛЕНИЕ ТЕМОЙ
    // ============================================

    const ThemeManager = {
        STORAGE_KEY: 'mindcare-theme',
        DARK_THEME: 'dark',
        LIGHT_THEME: 'light',

        /**
         * Инициализация темы при загрузке страницы
         */
        init() {
            // Загружаем сохранённую тему или определяем системную
            const savedTheme = this.getSavedTheme();
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const theme = savedTheme || (prefersDark ? this.DARK_THEME : this.LIGHT_THEME);
            
            this.applyTheme(theme);
            this.bindEvents();
            
            console.log('ThemeManager: инициализирован, тема:', theme);
        },

        /**
         * Получить сохранённую тему
         */
        getSavedTheme() {
            try {
                return localStorage.getItem(this.STORAGE_KEY);
            } catch (e) {
                console.warn('ThemeManager: localStorage недоступен');
                return null;
            }
        },

        /**
         * Сохранить тему
         */
        saveTheme(theme) {
            try {
                localStorage.setItem(this.STORAGE_KEY, theme);
            } catch (e) {
                console.warn('ThemeManager: не удалось сохранить тему');
            }
        },

        /**
         * Применить тему
         */
        applyTheme(theme) {
            document.documentElement.setAttribute('data-theme', theme);
            this.updateToggleButtons(theme);
        },

        /**
         * Переключить тему
         */
        toggleTheme() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || this.LIGHT_THEME;
            const newTheme = currentTheme === this.DARK_THEME ? this.LIGHT_THEME : this.DARK_THEME;
            
            this.applyTheme(newTheme);
            this.saveTheme(newTheme);
            
            console.log('ThemeManager: тема изменена на', newTheme);
        },

        /**
         * Обновить состояние кнопок переключения темы
         */
        updateToggleButtons(theme) {
            const isDark = theme === this.DARK_THEME;
            
            // Обновляем все кнопки переключения темы
            document.querySelectorAll('.site-controls__btn--theme, .header__theme-toggle, [data-theme-toggle]').forEach(btn => {
                const icon = btn.querySelector('.site-controls__btn-icon, .header__theme-icon');
                if (icon) {
                    icon.textContent = isDark ? '☀️' : '🌙';
                } else {
                    btn.textContent = isDark ? '☀️' : '🌙';
                }
                btn.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
                btn.title = isDark ? 'Включить светлую тему' : 'Включить тёмную тему';
            });
        },

        /**
         * Привязать события
         */
        bindEvents() {
            // Слушаем изменения системной темы
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (!this.getSavedTheme()) {
                    this.applyTheme(e.matches ? this.DARK_THEME : this.LIGHT_THEME);
                }
            });
        }
    };

    // ============================================
    // БЫСТРЫЙ ВЫХОД
    // ============================================

    const QuickExit = {
        GOOGLE_URL: 'https://www.google.com',

        /**
         * Инициализация быстрого выхода
         */
        init() {
            this.bindEvents();
            console.log('QuickExit: инициализирован');
        },

        /**
         * Выполнить быстрый выход
         */
        performExit() {
            console.log('QuickExit: выполняется выход');
            
            // Немедленно перенаправляем на Google
            // Используем replace чтобы убрать страницу из истории браузера
            window.location.replace(this.GOOGLE_URL);
        },

        /**
         * Привязать события
         */
        bindEvents() {
            // Привязываем ко всем кнопкам быстрого выхода
            document.addEventListener('click', (e) => {
                const exitBtn = e.target.closest('.site-controls__btn--exit, #emergencyExit, [data-quick-exit]');
                if (exitBtn) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.performExit();
                }
            });

            // Привязываем клавиатурное сокращение (Escape + Shift)
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && e.shiftKey) {
                    e.preventDefault();
                    this.performExit();
                }
            });
        }
    };

    // ============================================
    // КНОПКА "НАВЕРХ"
    // ============================================

    const ScrollToTop = {
        /**
         * Инициализация
         */
        init() {
            this.bindEvents();
            console.log('ScrollToTop: инициализирован');
        },

        /**
         * Прокрутить наверх
         */
        scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        },

        /**
         * Обновить видимость кнопки
         */
        updateVisibility() {
            const scrollBtn = document.querySelector('.site-controls__btn--scroll-top, #scrollTopBtn');
            if (scrollBtn) {
                if (window.pageYOffset > 300) {
                    scrollBtn.classList.add('site-controls__btn--visible', 'visible');
                } else {
                    scrollBtn.classList.remove('site-controls__btn--visible', 'visible');
                }
            }
        },

        /**
         * Привязать события
         */
        bindEvents() {
            // Показывать/скрывать кнопку при прокрутке
            let ticking = false;
            window.addEventListener('scroll', () => {
                if (!ticking) {
                    window.requestAnimationFrame(() => {
                        this.updateVisibility();
                        ticking = false;
                    });
                    ticking = true;
                }
            });

            // Клик по кнопке
            document.addEventListener('click', (e) => {
                const scrollBtn = e.target.closest('.site-controls__btn--scroll-top, #scrollTopBtn');
                if (scrollBtn) {
                    e.preventDefault();
                    this.scrollToTop();
                }
            });
        }
    };

    // ============================================
    // СОЗДАНИЕ ПАНЕЛИ УПРАВЛЕНИЯ
    // ============================================

    const SiteControls = {
        /**
         * Создать панель управления сайтом
         */
        createControlPanel() {
            // Проверяем, нет ли уже панели
            if (document.querySelector('.site-controls')) {
                return;
            }

            const controlPanel = document.createElement('div');
            controlPanel.className = 'site-controls';
            controlPanel.innerHTML = `
                <!-- Кнопка наверх -->
                <button class="site-controls__btn site-controls__btn--scroll-top" 
                        aria-label="Наверх" 
                        title="Наверх">
                    <span class="site-controls__btn-icon">↑</span>
                </button>
                
                <!-- Переключатель темы -->
                <button class="site-controls__btn site-controls__btn--theme" 
                        aria-label="Переключить тему" 
                        title="Переключить тему"
                        data-theme-toggle>
                    <span class="site-controls__btn-icon">🌙</span>
                </button>
                
                <!-- Быстрый выход -->
                <button class="site-controls__btn site-controls__btn--exit" 
                        aria-label="Быстрый выход" 
                        title="Быстрый выход (Shift + Escape)"
                        data-quick-exit>
                    <span class="site-controls__btn-icon">🚪</span>
                    <span class="site-controls__btn-text">Выход</span>
                </button>
            `;

            document.body.appendChild(controlPanel);
            console.log('SiteControls: панель управления создана');
        },

        /**
         * Добавить переключатель темы в шапку
         */
        addThemeToggleToHeader() {
            const headerActions = document.querySelector('.header__actions');
            const menuToggle = document.querySelector('.header__menu-toggle');
            
            // Если нет контейнера для действий, создаём его
            if (!headerActions && menuToggle) {
                const actionsContainer = document.createElement('div');
                actionsContainer.className = 'header__actions';
                
                const themeBtn = document.createElement('button');
                themeBtn.className = 'header__theme-toggle';
                themeBtn.setAttribute('data-theme-toggle', '');
                themeBtn.setAttribute('aria-label', 'Переключить тему');
                themeBtn.title = 'Переключить тему';
                themeBtn.innerHTML = '<span class="header__theme-icon">🌙</span>';
                
                actionsContainer.appendChild(themeBtn);
                menuToggle.parentNode.insertBefore(actionsContainer, menuToggle);
            }
        },

        /**
         * Инициализация
         */
        init() {
            this.createControlPanel();
            this.addThemeToggleToHeader();
            this.bindEvents();
        },

        /**
         * Привязать события
         */
        bindEvents() {
            // Переключение темы
            document.addEventListener('click', (e) => {
                const themeBtn = e.target.closest('[data-theme-toggle], .site-controls__btn--theme, .header__theme-toggle');
                if (themeBtn) {
                    e.preventDefault();
                    ThemeManager.toggleTheme();
                }
            });
        }
    };

    // ============================================
    // ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ СТРАНИЦЫ
    // ============================================

    function init() {
        // Инициализируем тему до создания элементов
        ThemeManager.init();
        
        // Создаём элементы управления
        SiteControls.init();
        
        // Инициализируем остальные модули
        QuickExit.init();
        ScrollToTop.init();
        
        // Удаляем старую кнопку быстрого выхода с inline стилями
        const oldExitBtn = document.getElementById('emergencyExit');
        if (oldExitBtn && oldExitBtn.style.cssText.includes('position:fixed')) {
            oldExitBtn.remove();
        }
        
        console.log('Site Controls: все модули инициализированы');
    }

    // Запускаем при готовности DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Экспортируем для использования извне
    window.ThemeManager = ThemeManager;
    window.QuickExit = QuickExit;
    window.ScrollToTop = ScrollToTop;
    window.SiteControls = SiteControls;

})();


