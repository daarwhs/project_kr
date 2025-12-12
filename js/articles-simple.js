// articles-simple.js — ЧИСТЫЙ РАЗДЕЛ СТАТЕЙ БЕЗ ФИЛЬТРОВ

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.getElementById('articlesGrid');

    try {
        const res = await fetch('../data/articles.json');
        const { articles } = await res.json();

        // Сортировка по дате (новые сверху)
        articles.sort((a, b) => new Date(b.date) - new Date(a.date));

        grid.innerHTML = articles.map(article => {
            // Определяем иконку по категории статьи (только для fallback, если нет изображения)
            const categoryIcons = {
                'stress': '😰',
                'burnout': '🔥',
                'myths': '💡',
                'help': '🤝',
                'mood': '😊'
            };
            const icon = categoryIcons[article.category] || '📄';
            
            // Очищаем контент от эмодзи в заголовках
            let cleanedContent = article.content;
            // Удаляем эмодзи из заголовков h2 (все возможные эмодзи)
            const emojiPattern = /[🔍🚫❶❷❸❹❺❻💡🔄🛡️🚨⏱️📝🔒]/g;
            cleanedContent = cleanedContent.replace(/<h2>([^<]*?)([🔍🚫❶❷❸❹❺❻💡🔄🛡️🚨⏱️📝🔒]+)\s*/g, '<h2>$1');
            cleanedContent = cleanedContent.replace(/<h2>\s*([🔍🚫❶❷❸❹❺❻💡🔄🛡️🚨⏱️📝🔒]+)\s*/g, '<h2>');
            
            return `
            <article class="article-card">
                <div class="article-card__image">
                    ${article.image && article.image !== '' 
                        ? `<img src="${article.image}" alt="${article.title}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'article-card__image-placeholder\\'>${icon}</div>'">`
                        : `<div class="article-card__image-placeholder">${icon}</div>`
                    }
                </div>
                <div class="article-card__content">
                    <h3 class="article-card__title">${article.title}</h3>
                    <p class="article-card__excerpt">${article.excerpt}</p>
                    <div class="article-card__meta">
                        <span>${formatDate(article.date)}</span> • ${article.readTime} мин чтения
                    </div>
                    
                    <!-- Кнопка раскрытия -->
                    <button class="article-card__toggle article-card__toggle--more" data-id="${article.id}">
                        Читать полностью ↓
                    </button>

                    <!-- Полный текст — скрыт -->
                    <div class="article-card__full" id="full-${article.id}" style="display:none;">
                        <div class="article-card__full-content">
                            ${cleanedContent}
                        </div>
                        <button class="article-card__toggle article-card__toggle--collapse" data-id="${article.id}">Свернуть</button>
                    </div>
                </div>
            </article>
        `;
        }).join('');

        // Обработчики кнопок
        document.querySelectorAll('.article-card__toggle--more').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const full = document.getElementById(`full-${id}`);
                full.style.display = 'block';
                
                // Удаляем эмодзи из заголовков после отображения
                setTimeout(() => {
                    const h2Elements = full.querySelectorAll('h2');
                    const emojiPattern = /[🔍🚫❶❷❸❹❺❻💡🔄🛡️🚨⏱️📝🔒]\s*/g;
                    h2Elements.forEach(h2 => {
                        let text = h2.innerHTML;
                        // Удаляем эмодзи из начала и середины текста
                        text = text.replace(emojiPattern, '');
                        // Убираем лишние пробелы
                        text = text.replace(/^\s+|\s+$/g, '').replace(/\s+/g, ' ');
                        h2.innerHTML = text;
                    });
                }, 100);
                
                full.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

        document.querySelectorAll('.article-card__toggle--collapse').forEach(btn => {
            btn.addEventListener('click', () => {
                const full = document.getElementById(`full-${btn.dataset.id}`);
                full.style.display = 'none';
                // Прокручиваем к карточке статьи
                btn.closest('.article-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });

    } catch (e) {
        grid.innerHTML = '<p style="text-align:center;color:#888;padding:4rem;">Не удалось загрузить статьи 😔</p>';
    }

    function formatDate(date) {
        return new Date(date).toLocaleDateString('ru-RU', { 
            day: 'numeric', month: 'long', year: 'numeric' 
        });
    }
});