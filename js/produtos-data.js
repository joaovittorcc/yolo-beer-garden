/**
 * CARDÁPIO - Yolo Beer Garden
 *
 * FORMATO DE CADA PRODUTO:
 * {
 *   id, categoria (cervejas|drinks|petiscos), nome, descricao, preco,
 *   imagem: "https://..." ou null,
 *   destaque: false,
 *   exemplo: true          // true = item de demonstração
 * }
 *
 * IMPORTANTE: Todos os itens abaixo são EXEMPLOS (exemplo: true). A pesquisa
 * do cliente (prompt_design_stitch.md) não confirmou nenhuma seção de
 * cardápio real nem preço real — "Cervejas Artesanais", "Drinks Autorais" e
 * "Petiscos" são a estrutura genérica de beer garden usada no prompt de
 * design, não uma lista validada com o Yolo.
 *
 * O que veio pronto no export do Stitch:
 * - A tela desktop do cardápio (card_pio_yolo_beer_garden) desenhou 3 cards
 *   completos só pra "Cervejas Artesanais": Neon Haze IPA, Botanical Pilsner
 *   e Citrus Wit, com foto real gerada por IA (hotlink lh3.googleusercontent.com
 *   mantido como veio) e preço em R$. Usada aqui como base, igual ao padrão
 *   do projeto irmão (Posto 15).
 * - A tela mobile do cardápio gerou 3 cervejas DIFERENTES pra mesma seção
 *   (Hazy Pale Ale, Dry Stout, Classic Pilsner, com fotos e preços próprios)
 *   — descartadas aqui pra não duplicar/confundir a categoria; ficou só o
 *   conjunto da tela desktop.
 * - As telas "home" (desktop e mobile) geraram uma prévia de 3 itens
 *   ("Curated Pairings": Yolo Hazy IPA, Midnight Stout, Botanical Spritz),
 *   só que em inglês e com preço em DÓLAR (ex.: "$8", "$22") — sinal de
 *   template dos EUA usado por baixo do Stitch, mesmo o prompt de design
 *   pedindo explicitamente português do Brasil. "Botanical Spritz" (gin,
 *   elderflower, limão) é o único desses 3 que não é cerveja — aproveitado
 *   aqui pra dar um item real de "Drinks Autorais" (com foto), já que essa
 *   categoria não tinha NENHUM card pronto no export (só a aba de navegação
 *   vazia). Preço convertido para um placeholder redondo em R$, nunca o
 *   valor em dólar do export.
 * - "Petiscos" também não tinha nenhum card pronto — só a aba vazia. Os 3
 *   itens abaixo usam os nomes de prato que apareceram como legenda de
 *   harmonização nos cards de "Curated Pairings" (Spicy Jalapeño Poppers,
 *   Smoked Brisket Sliders, Truffle Fries), traduzidos pro português; como
 *   nunca existiu uma foto dedicada só do petisco (as fotos do export
 *   mostram taça/copo de bebida com o petisco desfocado ao fundo), esses 3
 *   itens ficam sem foto (imagem: null), no mesmo padrão visual dos itens
 *   sem-foto do Posto 15.
 * - Todos os textos em inglês foram traduzidos pro português; todos os
 *   preços foram arredondados e marcados como exemplo — nenhum é preço real
 *   do Yolo Beer Garden.
 */

window.CATEGORIAS = {
    'cervejas': { titulo: 'Cervejas Artesanais', icone: 'sports_bar', descricao: 'Rótulos autorais do jardim, sempre bem geladas.' },
    'drinks': { titulo: 'Drinks Autorais', icone: 'local_bar', descricao: 'Criações do bar pra fechar a noite com estilo.' },
    'petiscos': { titulo: 'Petiscos', icone: 'restaurant', descricao: 'Pra acompanhar o drink e render a night.' }
};

window.PRODUTOS = [
    {
        id: 'neon-haze-ipa',
        categoria: 'cervejas',
        nome: 'Neon Haze IPA',
        descricao: 'Notas cítricas intensas com final amargo equilibrado. Lupulada a seco com Citra e Mosaic no nosso jardim urbano.',
        preco: 32.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSMrWaxgGmw5WUg5w49of9_S0S_dT-4_Igmup_KRDUo2l23SjQS-Nz_btPDklahTpzlwRTzV3ndx_ZSyiswWKmsc-cbdCIU_wnQGKNC7bKH6mz_W6K8TpN9y2hx1tzCqooVuRoJy-P-29KeOFGJEU4U4pWdcdQ8OwKpE8xA8eXJXB3x3MOJf98AGdKJWEo7CEy2UdZsjvqRmfk72HQTGhHr0yg1u2cmnl7CRDu7DnwTHnOaAmcbpxn',
        destaque: true,
        exemplo: true
    },
    {
        id: 'botanical-pilsner',
        categoria: 'cervejas',
        nome: 'Botanical Pilsner',
        descricao: 'Leve, limpa e refrescante. Fabricada com lúpulos nobres tradicionais, aroma floral equilibrado.',
        preco: 26.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiVG5Uxl5QuiJF1JJkv-MMQNphh5K_bFU-t7dnI-rA_7FXOpy5tk4X_HVqTjCF9RmGfUSE8eoH91HLfsokQrCGeLcTF7oGcPB5wFHsfFRlxF3a_PaVTJfBoxYKuz-ON4abEYiHXgwhtFrnwnZ3zPb1-GJ_XotY1GHwtb4k3GsfPOSCQjHq5S3l5YDnI-RKu3gm9msA3rIuEj_ApQO75-tAav-stGPV0oVYdNC5N2hZYFlMyjIokKRM',
        destaque: false,
        exemplo: true
    },
    {
        id: 'citrus-wit',
        categoria: 'cervejas',
        nome: 'Citrus Wit',
        descricao: 'Cerveja de trigo estilo belga com casca de laranja e coentro. Leve, turva e perfeita pra noites quentes.',
        preco: 28.00,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDbfJQYc_l7JROzgMFDf4hFBXhMp7_gQV7wCd_MqKG6g_CLdvRv7soIZWek6-gJUwuseeXIK3l-6FMQLVRweJ6sPTZbHGx5B1_vg7oxOYD_4uRnWIS08FbMPhwKzU4k9WwuLY3B3TciuUtRx_9KkvwetruBj3psgbu2Chn4O5idvbs6u3-Z5ycpb8F7-6kDrvS1xbYJXvpAioqoz7LcOXVBZonM3Wz2EE5RV_Fy9IudVU1o2X2NXV31',
        destaque: false,
        exemplo: true
    },
    {
        id: 'botanical-spritz',
        categoria: 'drinks',
        nome: 'Botanical Spritz',
        descricao: 'Gin, elderflower e limão fresco, com toque botânico do jardim. A criação autoral que dá nome ao drink do Yolo.',
        preco: 24.90,
        imagem: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOAsrVcvi0Wb-jLnpFogabl0MjHS0CsdmhfaqIV7q0s2jHpg--oUzM05kNq_gYZkjTo3ZwwUNNB9z2XYIaZYwOxRherFfraVgwasPuVoVmP0oY7XIyvpo2Z4VE3P2qkH6DtieOzDAlSpQgGuo2w_frWFbGXzwZIwBx4_DfddmTVVwr4D8j_NObVBXP_n6M22JNLbT5XpCcLlEda37zitd2rEpQumiRY3BEtdzQANAAaOU5wjoYziJd',
        destaque: true,
        exemplo: true
    },
    {
        id: 'drink-autoral-do-bar',
        categoria: 'drinks',
        nome: 'Drink Autoral do Bar',
        descricao: 'Criação exclusiva da equipe de bar, muda conforme a estação e o clima da noite.',
        preco: 22.90,
        imagem: null,
        destaque: false,
        exemplo: true
    },
    {
        id: 'jalapeno-poppers',
        categoria: 'petiscos',
        nome: 'Jalapeño Poppers Apimentados',
        descricao: 'Pimentas jalapeño empanadas e recheadas, servidas bem quentes. Pede uma cerveja gelada do lado.',
        preco: 28.90,
        imagem: null,
        destaque: true,
        exemplo: true
    },
    {
        id: 'brisket-sliders',
        categoria: 'petiscos',
        nome: 'Mini Sanduíches de Brisket Defumado',
        descricao: 'Pão brioche, brisket defumado lento e molho da casa. Trio pra compartilhar.',
        preco: 34.90,
        imagem: null,
        destaque: false,
        exemplo: true
    },
    {
        id: 'batata-trufada',
        categoria: 'petiscos',
        nome: 'Batata Frita Trufada',
        descricao: 'Batatas crocantes finalizadas com azeite trufado e parmesão ralado na hora.',
        preco: 29.90,
        imagem: null,
        destaque: false,
        exemplo: true
    }
];
