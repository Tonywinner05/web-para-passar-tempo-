// Função para a Contagem Regressiva do Natal
function countdownToChristmas() {
    const christmasDate = new Date("December 25, " + new Date().getFullYear() + " 00:00:00").getTime();
    const now = new Date().getTime();
    const distance = christmasDate - now;

    if (distance < 0) { // Se o Natal já passou este ano, conta para o próximo
        const nextYear = new Date().getFullYear() + 1;
        const nextChristmasDate = new Date("December 25, " + nextYear + " 00:00:00").getTime();
        const nextDistance = nextChristmasDate - now;
        updateCountdown(nextDistance);
    } else {
        updateCountdown(distance);
    }
}

function updateCountdown(distance) {
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const countdownElement = document.getElementById("countdown");
    if (countdownElement) {
        if (distance < 0) {
            countdownElement.innerHTML = "Feliz Natal!";
        } else {
            countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
    }
}

// Chamar a contagem regressiva a cada segundo
setInterval(countdownToChristmas, 1000);
// Chamar uma vez para exibir imediatamente
countdownToChristmas();


// Efeito de Neve
const snowflakesContainer = document.querySelector('.snowflakes');
const numberOfSnowflakes = 50; // Quantidade de flocos de neve

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');
    snowflake.innerHTML = '❅'; // Ou '❆'

    // Posição inicial aleatória (largura da tela)
    snowflake.style.left = `${Math.random() * 100}vw`;

    // Tamanho aleatório
    snowflake.style.fontSize = `${Math.random() * 0.8 + 0.6}em`; // Entre 0.6em e 1.4em

    // Duração da animação aleatória (velocidade da queda)
    const animationDuration = Math.random() * 10 + 5; // Entre 5s e 15s
    snowflake.style.animationDuration = `${animationDuration}s`;

    // Atraso de animação aleatório (para não caírem todas juntas)
    snowflake.style.animationDelay = `${Math.random() * 5}s`;

    snowflakesContainer.appendChild(snowflake);

    // Remover o floco de neve depois que ele cair para evitar acúmulo no DOM
    snowflake.addEventListener('animationend', () => {
        snowflake.remove();
        // E criar um novo para um efeito contínuo
        createSnowflake();
    });
}

// Cria os flocos de neve iniciais
for (let i = 0; i < numberOfSnowflakes; i++) {
    createSnowflake();
}