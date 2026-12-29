const surpriseButton = document.getElementById("surpriseButton");
const surpriseResult = document.getElementById("surpriseResult");
// Lista de surpresas
const surprises = [
    "✨ Ele é tímido na primeira impressão.",
    "🚀 Ele é MC de batalha de rima.",
    "🎧 Seu cantor favorito é o Daniel Ceasar.",
    "💡 Esse é o segundo site que ele programa na vida.",
    "🎯 O sonho dele desde criança é ser pai de um casal.",
    "🌌 Curiosidade: São necessáiras 42 dobras em uma folha de papel para chegar a lua!",
    "🎨 Enzo gosta muito da arte do graffiti e pratica também.",
    "🔥 Enzo quer fazer sua própria batalha de rima em Waterford."
];
let lastSurprise = -1;
// Evento de clique
surpriseButton.addEventListener("click", function() {

    let randomIndex;

    // Evita repetir a surpresa anterior
    do {
        randomIndex = Math.floor(Math.random() * surprises.length);
    } while (randomIndex === lastSurprise);

    lastSurprise = randomIndex;

    // Atualiza o resultado
    surpriseResult.textContent = surprises[randomIndex];

    // Reinicia a animação
    surpriseResult.classList.remove("show");
    void surpriseResult.offsetWidth;
    surpriseResult.classList.add("show");

});
/* =================================
   ANIMAÇÕES DURANTE A ROLAGEM
================================= */
// Seleciona as seções que terão animação
const sections = document.querySelectorAll(
    ".content-section, .surprise-section"
);
// Adiciona a classe de animação
sections.forEach(function(section) {
    section.classList.add("reveal");
});
// Observa quando as seções aparecem na tela
const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // Para de observar depois que aparece
                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);
// Inicia a observação
sections.forEach(function(section) {
    observer.observe(section);
});