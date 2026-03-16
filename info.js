// info.js
const infoOfTheDay = [
    "🌸 Життя коротке, але аніме нескінченне.",
    "🤣 Анекдот дня: Чому ніндзя не люблять каву? Бо вони завжди у спішці!",
    "💡 Цитата дня: 'Ніколи не здавайся, як би складно не було.'",
    "📚 Сьогодні вивчіть щось нове про улюблене аніме.",
    "🎯 Мотиваційний факт: Щодня дивіться хоча б один епізод аніме для гарного настрою."
];

function showRandomInfo(elementId) {
    const randomIndex = Math.floor(Math.random() * infoOfTheDay.length);
    const text = infoOfTheDay[randomIndex];
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = text;
    }
}