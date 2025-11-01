document.addEventListener('DOMContentLoaded', () => {
    // 1. Funcionalidade do Botão "Carregar Mais"
    const loadMoreButton = document.getElementById('loadMoreBtn');
    const adGrid = document.querySelector('.ad-grid');

    loadMoreButton.addEventListener('click', () => {
        // Simulação de carregamento de novos anúncios (em um site real, viria de uma API)
        console.log('Carregando mais anúncios...');

        // Dados fictícios para simular novos anúncios
        const newAdsData = [
            { id: 4, type: 'perdido', title: '🚨 Perdido em Campinas', pet: 'Kika - Pinscher', desc: '**Sumida** desde ontem. Muito pequena e medrosa.', img: 'https://via.placeholder.com/300x200?text=Pinscher+Perdido' },
            { id: 5, type: 'encontrado', title: '✅ Encontrado no Setor Oeste', pet: 'Cão - Cocker Spaniel', desc: '**Encontrado** na rua, parece bem cuidado. Sem coleira.', img: 'https://via.placeholder.com/300x200?text=Cocker+Encontrado' }
        ];

        newAdsData.forEach(ad => {
            const adCard = document.createElement('article');
            adCard.classList.add('ad-card', ad.type);
            adCard.setAttribute('data-pet-id', ad.id);

            adCard.innerHTML = `
                <div class="ad-header">
                    <h3>${ad.title}</h3>
                    <span class="status-tag">${ad.type === 'perdido' ? 'Perdido' : 'Encontrado'}</span>
                </div>
                <div class="ad-body">
                    <img src="${ad.img}" alt="Foto do ${ad.pet}">
                    <h4>${ad.pet}</h4>
                    <p>${ad.desc}</p>
                </div>
                <div class="ad-footer">
                    <a href="#" class="btn-details">Ver Detalhes</a>
                </div>
            `;
            adGrid.appendChild(adCard);
        });

        // Simulação: Se não houver mais dados, desativa o botão
        if (adGrid.children.length >= 10) { // Exemplo: desativa após 10 anúncios
            loadMoreButton.textContent = 'Não há mais anúncios no momento.';
            loadMoreButton.disabled = true;
            loadMoreButton.style.opacity = '0.7';
        }
    });

    // 2. Funcionalidade dos botões de Detalhes
    document.querySelector('.ad-grid').addEventListener('click', (event) => {
        if (event.target.classList.contains('btn-details')) {
            event.preventDefault(); // Impede o link de navegar
            
            const adCard = event.target.closest('.ad-card');
            const petId = adCard.getAttribute('data-pet-id');
            const petType = adCard.classList.contains('perdido') ? 'Perdido' : 'Encontrado';

            alert(`Detalhes do Pet ${petType} (ID: ${petId}). Em um site real, isso abriria uma página dedicada ao anúncio.`);
        }
    });

    // 3. Funcionalidade dos botões de Cadastro (Exemplo)
    document.querySelector('.btn-cadastrar').addEventListener('click', () => {
        alert('Redirecionando para a página de Cadastro. Bem-vindo à BrazilianMiracle!');
    });

    document.querySelector('.btn-login').addEventListener('click', () => {
        alert('Abrindo modal de Login...');
    });
});