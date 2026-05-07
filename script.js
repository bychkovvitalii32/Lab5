// 1. Збереження інформації про систему в localStorage
const osData = {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    timestamp: new Date().toLocaleString()
};
localStorage.setItem('userSystemInfo', JSON.stringify(osData));

// Відображення інформації у футері
const storageDisplay = document.getElementById('storage-info');
const savedData = JSON.parse(localStorage.getItem('userSystemInfo'));
if (savedData) {
    storageDisplay.innerHTML = `
        <p><strong>Браузер:</strong> ${savedData.userAgent}</p>
        <p><strong>Платформа:</strong> ${savedData.platform}</p>
        <p><strong>Мова:</strong> ${savedData.language}</p>
    `;
}

// 2. Отримання коментарів для Варіанту №2
const variantNumber = 2;
const commentsContainer = document.getElementById('comments-container');

async function fetchComments() {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`);
        const comments = await response.json();
        commentsContainer.innerHTML = ''; 
        comments.forEach(comment => {
            const card = document.createElement('div');
            card.className = 'comment-card';
            card.innerHTML = `
                <h4>${comment.name}</h4>
                <p><em>Email: ${comment.email}</em></p>
                <p>${comment.body}</p>
            `;
            commentsContainer.appendChild(card);
        });
    } catch (error) {
        commentsContainer.innerText = 'Помилка при завантаженні коментарів.';
    }
}
fetchComments();

// 3. Модальне вікно (з'являється через 60 секунд)
const modal = document.getElementById('modal-overlay');
const closeBtn = document.getElementById('close-modal');

setTimeout(() => {
    modal.classList.remove('hidden');
}, 60000); // 1 хвилина

closeBtn.onclick = () => modal.classList.add('hidden');

// 4. Перемикач тем
const themeToggle = document.getElementById('theme-toggle');

function checkAutoTheme() {
    const hour = new Date().getHours();
    // Денна тема від 07:00 до 21:00
    if (hour >= 7 && hour < 21) {
        document.body.className = 'light-theme';
    } else {
        document.body.className = 'dark-theme';
    }
}

themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('light-theme')) {
        document.body.className = 'dark-theme';
    } else {
        document.body.className = 'light-theme';
    }
});

// Автоматичне перемикання при завантаженні
checkAutoTheme();