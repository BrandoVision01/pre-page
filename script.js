/**
 * TikTok Pre-Sell Page - Script
 * Função de redirecionamento para o site de destino
 */

function redirectToSite() {
    // URL de destino - MODIFIQUE AQUI COM SEU LINK
    const targetUrl = 'https://safe-choice.site/01/';
    
    // Redireciona para a URL
    window.location.href = targetUrl;
}

// Opcional: Adicionar tracking de eventos
document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('.cta-button');
    
    // Rastrear cliques no botão (se você usar Google Analytics ou similar)
    if (button) {
        button.addEventListener('click', function() {
            // Aqui você pode adicionar código de tracking
            // Exemplo com Google Analytics:
            // gtag('event', 'presell_button_click');
            
            console.log('Botão "Continuer" foi clicado');
        });
    }
});
