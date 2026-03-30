
const generateBtn = document.getElementById('generate');
const lottoNumbersDiv = document.querySelector('.lotto-numbers');
const themeToggle = document.getElementById('theme-toggle');

// Theme switching logic
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'dark') {
        themeToggle.textContent = '☀️ Light Mode';
    }
}

themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙 Dark Mode';
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️ Light Mode';
        localStorage.setItem('theme', 'dark');
    }
});

generateBtn.addEventListener('click', () => {
    const numbers = new Set();
    while (numbers.size < 6) {
        numbers.add(Math.floor(Math.random() * 45) + 1);
    }

    const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);
    const numberSpans = lottoNumbersDiv.querySelectorAll('.number');

    numberSpans.forEach((span, index) => {
        span.textContent = sortedNumbers[index];
        span.style.transform = 'scale(0)';
        setTimeout(() => {
            span.style.transform = 'scale(1)';
        }, 100 * (index + 1));
    });
});
