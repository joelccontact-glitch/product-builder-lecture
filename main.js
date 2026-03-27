
const generateBtn = document.getElementById('generate');
const lottoNumbersDiv = document.querySelector('.lotto-numbers');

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
