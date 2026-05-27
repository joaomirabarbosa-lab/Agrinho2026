// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', () => {
    
    // Animação de entrada da página
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    const cards = document.querySelectorAll('.card');
    const backToTopBtn = document.getElementById('backToTop');

    // Clique nas cards para destacar
    cards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove active de todas
            cards.forEach(c => c.classList.remove('active'));
            // Ativa a clicada
            card.classList.add('active');
        });
    });

    // Botão Voltar ao Topo
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    console.log('%c✅ JavaScript carregado com sucesso! Página Agrinho interativa.', 'color: #e0b0ff; font-size: 16px;');
});