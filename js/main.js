// Yolo Beer Garden — vitrine digital (sem carrinho, sem sacola, sem cupom,
// sem cálculo de frete). Vitrine estática de apresentação, não delivery.
//
// ATENÇÃO — WHATSAPP NÃO CONFIRMADO (mais grave que o caso do Posto 15):
// a pesquisa do cliente (prompt_design_stitch.md) não encontrou NENHUM
// telefone público do Yolo Beer Garden — nem fixo, nem celular, nem
// duvidoso. Diferente do Posto 15 (que ao menos tinha um número de linha
// fixa pra usar com ressalva), aqui não existe contato nenhum pra colocar
// num link wa.me. Por isso a função pedirPeloWhatsapp() abaixo NÃO monta
// nenhum link de WhatsApp — ela mostra um aviso explicando que o contato
// ainda está "a confirmar" e sugere o Instagram como canal disponível hoje.
// O rodapé do site também mostra o texto literal "WhatsApp: a confirmar",
// nunca um número ou link falso.
//
// QUANDO O CLIENTE CONFIRMAR UM NÚMERO: defina WHATSAPP_NUMBER (formato
// 55DDDNUMERO, só dígitos) e troque pedirPeloWhatsapp()/abrirWhatsappGenerico()
// para montar o link `https://wa.me/${WHATSAPP_NUMBER}?text=...`, no mesmo
// padrão usado em js/main.js do projeto "boteco posto 15". Atualize também
// o rodapé em index.html pra virar um link real.
const WHATSAPP_NUMBER = null; // a confirmar com o cliente — NÃO preencher com número não verificado
const INSTAGRAM_URL = 'https://instagram.com/yolobeergarden';

const WHATSAPP_ICON_SVG = '<svg aria-hidden="true" class="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path></svg>';

// Chamada pelo botão de cada card do cardápio. NÃO abre WhatsApp de verdade
// (não existe número confirmado) — só explica a pendência pro visitante.
function pedirPeloWhatsapp(produtoId) {
    const produto = (window.PRODUTOS || []).find((p) => p.id === produtoId);
    const nome = produto ? produto.nome : 'esse item';
    avisarWhatsappIndisponivel(`o pedido de "${nome}"`);
}

// Usada pelos outros pontos de contato do site (nav, botão do header) que no
// padrão dos outros projetos do lote abririam o WhatsApp genérico da casa.
function abrirWhatsappGenerico() {
    avisarWhatsappIndisponivel('a sua mensagem');
}

function avisarWhatsappIndisponivel(contexto) {
    alert(
        'O WhatsApp do Yolo Beer Garden ainda não foi confirmado com o cliente — ' +
        'assim que o número for validado, ' + (contexto || 'esse contato') + ' vai abrir direto no WhatsApp. ' +
        'Por enquanto, fale com a casa pelo Instagram @yolobeergarden.'
    );
}

function abrirInstagram() {
    window.open(INSTAGRAM_URL, '_blank', 'noopener');
}

function irParaContato() {
    const footer = document.getElementById('footer-contato');
    if (footer) footer.scrollIntoView({ behavior: 'smooth' });
}

function irParaMenu() {
    const menu = document.getElementById('menu-container');
    if (menu) menu.scrollIntoView({ behavior: 'smooth' });
}

function irParaAgenda() {
    const agenda = document.getElementById('agenda');
    if (agenda) agenda.scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    renderMenu();

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => renderMenu(e.target.value));
    }

    const categoryLinks = document.querySelectorAll('.cat-link');
    categoryLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
            categoryLinks.forEach((l) => {
                l.classList.remove('bg-primary-container', 'text-on-primary-container');
                l.classList.add('bg-surface-container-high', 'text-on-surface-variant');
            });
            e.currentTarget.classList.remove('bg-surface-container-high', 'text-on-surface-variant');
            e.currentTarget.classList.add('bg-primary-container', 'text-on-primary-container');
        });
    });
});

function formatPreco(preco) {
    return `R$ ${preco.toFixed(2).replace('.', ',')}`;
}

function renderMenu(termoBusca) {
    if (!window.PRODUTOS || !window.CATEGORIAS) {
        console.error('Dados do cardápio não carregados (produtos-data.js)');
        return;
    }
    const menuContainer = document.getElementById('menu-container');
    if (!menuContainer) return;
    menuContainer.innerHTML = '';
    const termo = (termoBusca || '').trim().toLowerCase();

    Object.keys(window.CATEGORIAS).forEach((catKey) => {
        const cat = window.CATEGORIAS[catKey];
        let produtos = window.PRODUTOS.filter((p) => p.categoria === catKey);
        if (termo) {
            produtos = produtos.filter((p) =>
                (p.nome || '').toLowerCase().includes(termo) ||
                (p.descricao || '').toLowerCase().includes(termo)
            );
        }
        if (produtos.length === 0) return;

        const section = document.createElement('section');
        section.id = catKey;
        section.className = 'scroll-mt-32';
        section.innerHTML = `
            <div class="mb-6 flex items-center gap-4">
                <div>
                    <h2 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary-container">${cat.icone}</span>
                        ${cat.titulo}
                    </h2>
                    <p class="font-body-md text-body-md text-on-surface-variant mt-1">${cat.descricao}</p>
                </div>
                <div class="hidden md:block h-px flex-1 bg-gradient-to-r from-white/15 to-transparent"></div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="${catKey}-grid"></div>
        `;
        menuContainer.appendChild(section);
        const grid = section.querySelector(`#${catKey}-grid`);
        produtos.forEach((produto) => grid.appendChild(produto.imagem ? createCardComFoto(produto) : createCardSemFoto(produto)));
    });

    if (menuContainer.children.length === 0) {
        menuContainer.innerHTML = `
            <div class="flex flex-col items-center justify-center text-center py-16 opacity-70">
                <span class="material-symbols-outlined text-5xl mb-3 text-outline">search_off</span>
                <p class="text-on-surface-variant mb-4">Nenhum item encontrado. Tente outra busca.</p>
                <button onclick="document.getElementById('search-input').value=''; renderMenu();" class="text-primary-container underline font-bold">Limpar busca</button>
            </div>
        `;
    }
}

function createCardComFoto(produto) {
    const card = document.createElement('article');
    card.className = 'glass-panel rounded-xl overflow-hidden flex flex-col border border-white/5 hover:border-primary-container/40 transition-colors duration-300';
    card.innerHTML = `
        <div class="relative h-48 w-full bg-surface-container-lowest">
            <img class="w-full h-full object-cover" src="${produto.imagem}" alt="${produto.nome}" loading="lazy">
            <div class="absolute top-3 right-3 bg-primary-container text-on-primary-container font-label-sm text-label-sm px-3 py-1 rounded-full shadow-sm">${formatPreco(produto.preco)}</div>
            ${produto.destaque ? '<div class="absolute top-3 left-3 bg-secondary-container/90 text-on-secondary-container font-label-sm text-label-sm px-2 py-1 rounded-md text-[10px] uppercase tracking-wider backdrop-blur-sm">Destaque</div>' : ''}
        </div>
        <div class="p-5 flex flex-col flex-grow">
            <h3 class="font-menu-item text-menu-item text-primary mb-1">${produto.nome}</h3>
            <p class="font-body-md text-body-md text-on-surface-variant/80 text-sm mb-5 flex-grow">${produto.descricao}</p>
            <button onclick="pedirPeloWhatsapp('${produto.id}')" class="w-full flex items-center justify-center gap-2 border border-white/15 hover:border-primary-container/60 text-on-surface hover:text-primary-container font-label-sm text-label-sm uppercase tracking-wider py-3 rounded-lg transition-all">
                ${WHATSAPP_ICON_SVG}
                WhatsApp: em breve
            </button>
        </div>
    `;
    return card;
}

function createCardSemFoto(produto) {
    const card = document.createElement('article');
    card.className = 'glass-panel rounded-xl p-5 flex flex-col border border-white/5 hover:border-primary-container/40 transition-colors duration-300';
    card.innerHTML = `
        <div class="flex justify-between items-start gap-3 mb-1">
            <h3 class="font-menu-item text-menu-item text-primary">${produto.nome}</h3>
            <span class="shrink-0 bg-primary-container text-on-primary-container font-label-sm text-label-sm px-3 py-1 rounded-full shadow-sm whitespace-nowrap">${formatPreco(produto.preco)}</span>
        </div>
        ${produto.destaque ? '<span class="inline-block w-max mb-2 bg-secondary-container/20 text-secondary-container font-label-sm text-label-sm px-2 py-1 rounded-md text-[10px] uppercase tracking-wider">Destaque</span>' : ''}
        <p class="font-body-md text-body-md text-on-surface-variant/80 text-sm mb-5 flex-grow">${produto.descricao}</p>
        <button onclick="pedirPeloWhatsapp('${produto.id}')" class="w-full flex items-center justify-center gap-2 border border-white/15 hover:border-primary-container/60 text-on-surface hover:text-primary-container font-label-sm text-label-sm uppercase tracking-wider py-3 rounded-lg transition-all">
            ${WHATSAPP_ICON_SVG}
            WhatsApp: em breve
        </button>
    `;
    return card;
}
