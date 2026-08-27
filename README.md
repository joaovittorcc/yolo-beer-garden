# Yolo Beer Garden — Cardápio Digital (Vitrine)

Site demo de vitrine digital para pitch. Construído a partir de export do Google Stitch, com dados reais confirmados via pesquisa (`prompt_design_stitch.md`). Não é um site de delivery: não existe carrinho, sacola, cupom ou cálculo de frete — cada card do cardápio tem um botão no lugar do "Peça pelo WhatsApp" (ver pendência crítica abaixo).

## ⚠️ PENDÊNCIA CRÍTICA — WhatsApp NÃO confirmado (bloqueio principal)

**A pesquisa do cliente não encontrou NENHUM telefone público do Yolo Beer Garden — nem fixo, nem celular, nem duvidoso.** Isso é mais grave do que o caso do projeto irmão "Boteco Posto 15" (que ao menos tinha um número de linha fixa pra usar com ressalva): aqui não existe contato nenhum disponível pra colocar num link de WhatsApp.

Por causa disso:

- `js/main.js` define `WHATSAPP_NUMBER = null` e a função `pedirPeloWhatsapp(produtoId)` **não monta nenhum link `wa.me`**. Ela existe (a estrutura pedida foi mantida), mas só mostra um aviso explicando que o contato ainda está "a confirmar" e sugere o Instagram @yolobeergarden como canal disponível hoje.
- Os botões de cada card do cardápio mostram **"WhatsApp: em breve"** em vez de "Peça pelo WhatsApp", com estilo visual mais discreto (outline, não o CTA neon sólido) — pra deixar claro que esse contato ainda não está ativo, sem quebrar o padrão visual do card.
- O rodapé mostra o texto literal **"WhatsApp: a confirmar"**, nunca um número ou link falso.
- **Antes de qualquer uso real deste site**, o cliente precisa confirmar um número de WhatsApp. Quando isso acontecer: defina `WHATSAPP_NUMBER` em `js/main.js` (formato `55DDDNUMERO`, só dígitos) e troque `pedirPeloWhatsapp()`/`abrirWhatsappGenerico()` para montar `https://wa.me/${WHATSAPP_NUMBER}?text=...`, no mesmo padrão já usado em `js/main.js` do projeto "boteco posto 15". Atualize também o link do rodapé em `index.html`.

## Cardápio Demonstrativo

Todos os produtos e preços estão marcados com `exemplo: true` em `js/produtos-data.js`, e o site mostra um aviso fixo no topo: "CARDÁPIO DEMONSTRATIVO". A seção "Agenda de DJs" também é ilustrativa — ver detalhes abaixo.

## Dados reais confirmados

- Nome: Yolo Beer Garden
- Bairro: Setor Sul, Goiânia-GO
- Endereço: R. 107, Q F32, 280 - St. Sul, Goiânia - GO, 74085-060
- Instagram: [@yolobeergarden](https://instagram.com/yolobeergarden) — 46,5 mil seguidores
- Formato: beer garden com DJ, drinks e petiscos, ambiente jovem/vibrante
- Entrada: R$ 5,00 até às 20h
- **Telefone/WhatsApp: NÃO confirmado** (ver pendência crítica acima)
- Estrutura de cardápio (Cervejas Artesanais / Drinks Autorais / Petiscos): **não confirmada em fonte pública** — usada aqui como estrutura genérica de beer garden, conforme o próprio prompt de design orientava até validação

## O que o export do Stitch trouxe certo/errado e o que foi ajustado

- **Sem carrinho/sacola/checkout**: o export não trazia carrinho de verdade, mas a tela mobile do cardápio e a home tinham ícones de `shopping_cart` no header/nav e botões "Add" / "Order to Table" que sugeriam fluxo de pedido acumulado — removidos/trocados por um único botão de WhatsApp por card, mantendo o padrão de vitrine (sem checkout).
- **Preço em dólar**: as telas "home" (desktop e mobile) geraram uma prévia de 3 itens ("Curated Pairings") com preço em **dólar** (ex.: "$8", "$22") e texto em **inglês**, mesmo o prompt de design pedindo explicitamente português do Brasil — sinal de que o template usado por baixo do Stitch é americano. Todo texto foi traduzido pro português e nenhum preço em dólar foi usado; os preços finais são placeholders redondos em R$, marcados como exemplo.
- **Badge "Open Now until 3AM" com status ao vivo fabricado**: a hero da home mostrava um indicador pulsante "Open Now until 3AM" sem nenhum controle de horário real por trás — removido. Como a pesquisa não confirmou horário de funcionamento (só a entrada de R$ 5,00 até às 20h), o rodapé diz "Demais horários de funcionamento a confirmar com a casa" em vez de inventar um horário ou alegar que está aberto agora.
- **"Live Now" com DJ Kryptonite tocando "agora"**: a home também tinha um card "Live Now · Main Stage — DJ KRYPTONITE" com "Join Guestlist", implicando um show acontecendo no momento — removido. Não existe forma de confirmar isso em tempo real numa vitrine estática, e afirmar isso seria uma mentira ao vivo.
- **Agenda de DJs com nomes de artistas reais e famosos**: a tela "agenda_de_djs_yolo_beer_garden" usou nomes de DJs internacionais reais e conhecidos (ANNA, Vintage Culture, Mochakk) como se estivessem escalados pra tocar no Yolo em datas específicas — isso é enganoso e potencialmente problemático (associa artistas reais a um evento que eles não confirmaram). Substituído por nomes claramente fictícios/temáticos ("DJ Verde Elétrico", "Selva Sound System", "DJ Lua Cheia"), cada card rotulado "(exemplo)", com um aviso explícito de que a agenda real e atualizada está sempre no Instagram @yolobeergarden.
- **"Secure Your Spot" / "Book a Table" / "Reserve" / "Join Guestlist"**: vários CTAs de reserva/lista de convidados apareciam nas telas, implicando um sistema de reservas funcionando — removidos. Sem WhatsApp confirmado nem sistema de reservas real, manter esses botões seria prometer uma função que não existe; o CTA do header agora é só "Mais informações" (rola até o rodapé/contato).
- **Preços fabricados de cerveja em R$ na tela desktop do cardápio**: a única seção com cards completos no export ("Cervejas Artesanais": Neon Haze IPA, Botanical Pilsner, Citrus Wit) já veio com preço em R$ e descrição em inglês — usada como base (preços mantidos como exemplo, arredondados; descrições traduzidas pro português).
- **Divergência de itens entre desktop e mobile na mesma seção**: a tela mobile do cardápio gerou 3 cervejas **diferentes** (Hazy Pale Ale, Dry Stout, Classic Pilsner, com fotos e preços próprios) pra mesma seção "Cervejas Artesanais" da tela desktop (Neon Haze IPA, Botanical Pilsner, Citrus Wit). Seguindo o mesmo critério do Posto 15, a tela desktop foi definida como base; o conjunto da tela mobile foi descartado pra não duplicar/confundir a categoria.
- **"Drinks Autorais" e "Petiscos" sem nenhum card no export**: essas duas categorias existiam só como abas de navegação vazias em todas as telas do cardápio. "Drinks Autorais" ganhou um item real do export (Botanical Spritz, que apareceu com foto nas "Curated Pairings" da home) mais um item genérico sem foto no mesmo padrão visual. "Petiscos" usou os nomes de prato que apareceram como legenda de harmonização nos cards de pairing (Spicy Jalapeño Poppers, Smoked Brisket Sliders, Truffle Fries), traduzidos pro português — como nunca existiu uma foto dedicada só do petisco (as fotos do export mostram taça de bebida com o petisco desfocado ao fundo), esses itens ficaram sem foto, no mesmo padrão sem-foto do Posto 15.
- **Ícone errado no menu lateral do export**: todas as 3 telas do export usavam o ícone `transcribe` (documento/texto) pra "Cervejas Artesanais" — claramente um bug de mapeamento de ícone do Stitch. Trocado por `sports_bar`, mais coerente com o conteúdo.
- **borderRadius do DESIGN.md não bate com o embutido nas telas**: o `DESIGN.md` do export declara uma escala de `rounded` (`sm/DEFAULT/md/lg/xl/full`), mas as 3 telas HTML embutiam uma escala diferente e incompleta (`DEFAULT: 0.25rem, lg: 0.5rem, xl: 0.75rem, full: 9999px`, sem `sm`/`md`) — provavelmente outro bug do exportador. O `tailwind.config.js` final segue a escala documentada no `DESIGN.md`, por ser a fonte de verdade do design system.
- **Imagens**: as fotos de produto usadas (cervejas, drink, DJ) são fotografia de comida/bebida gerada por IA com a sinalização neon "YOLO"/"BEER GARDEN" da própria marca ao fundo, sem barra de navegação, ícone de carrinho ou UI de concorrente "queimada" na imagem — hotlinks `lh3.googleusercontent.com` mantidos como vieram no export. **Exceção corrigida na auditoria de 2026-08-26**: a imagem do hero tinha UI fabricada queimada nela; ver seção "Auditoria de bugs" abaixo — hoje é um arquivo local (`img/hero-beer-garden.jpg`), não mais o hotlink original.
- **Botão "Fazer Pedido" sem link real**: os botões de card não tinham função nenhuma no export — ligados a `pedirPeloWhatsapp(produtoId)`, que hoje mostra o aviso "a confirmar" (ver pendência crítica no topo deste README).
- **Sem carrinho/sacola/cupom/frete**: nenhuma dessas funções existe em lugar nenhum do site — é vitrine, não delivery.

## Rodando localmente

```bash
npm install
npm run dev
```

Sobe o Tailwind em modo watch + live-server na porta **4115**.

Para gerar o CSS de produção sem subir servidor:

```bash
npm run build:css
```

## Teste ao vivo (confirmado)

O site foi testado ao vivo num servidor local (porta 4115) via browser automatizado:

- `npm install` e `npm run build:css` rodaram limpos, gerando `dist/output.css` de verdade (~18 KB minificado), sem CSS escrito à mão.
- `index.html` carrega `js/produtos-data.js` e `js/main.js` via `<script src>` de verdade (conferido na aba de rede: ambos retornam 200 OK) e `window.PRODUTOS`/`window.CATEGORIAS` alimentam o cardápio renderizado dinamicamente — 8 itens em 3 categorias, todos aparecendo na página.
- Sem erros no console do navegador.
- As 6 imagens do cardápio/hero/agenda (hotlinks do export do Stitch) carregam com sucesso (`naturalWidth` > 0 em todas).
- Testado em viewport mobile (375px) e desktop: **sem scroll horizontal** em nenhum dos dois.
- Nav desktop (`hidden md:flex`) e nav inferior mobile (`md:hidden`) alternam corretamente conforme o breakpoint — mesmo conteúdo em ambos, sem divergência de texto/dados entre versão mobile e desktop (é um único HTML responsivo, não duas seções de conteúdo separadas).
- Busca nenhuma ocorrência de "carrinho", "sacola", "cupom", "frete" ou ícone de carrinho em qualquer lugar do site renderizado.
- `pedirPeloWhatsapp('neon-haze-ipa')` testado diretamente: **não abre nenhum link `wa.me`**, apenas mostra o aviso de "a confirmar" — confirmado via interceptação de `window.open`/`window.alert`.
- Rodapé confirmado mostrando o texto literal "WhatsApp: a confirmar" (sem link `wa.me`), link do Instagram funcional (`https://instagram.com/yolobeergarden`) e endereço real.
- Clique nos chips de categoria (Cervejas/Drinks/Petiscos) alterna o estado ativo corretamente.

## Auditoria de bugs (2026-08-26)

Auditoria independente com olhos frescos, feita lendo o código real (não confiando nas afirmações antigas deste README) e testando ao vivo num servidor local (`npm run serve`, porta 4115), em desktop e em viewport mobile (375px), com o console do navegador aberto.

**Confirmado como verdadeiro (o README antigo batia com o código):**
- `index.html` carrega `js/produtos-data.js` e `js/main.js` via `<script src>` real (não são arquivos órfãos) e `#menu-container` é renderizado 100% via JS a partir de `window.PRODUTOS`/`window.CATEGORIAS` — sem nenhum card hardcoded no HTML.
- `js/main.js` nunca monta um link `wa.me` em lugar nenhum, nem em caminho alternativo — `WHATSAPP_NUMBER = null` e `pedirPeloWhatsapp()`/`abrirWhatsappGenerico()` só chamam `alert()`. Confirmado por grep no projeto inteiro (só aparece `wa.me` em comentários explicando o que fazer quando o número for confirmado) e por teste ao vivo clicando o botão "WhatsApp: em breve" de um card: o clique dispara um `alert()` nativo bloqueante (nenhuma navegação, nenhum `window.open` para WhatsApp) — confirmado dessa vez sem precisar de interceptação, o próprio `alert()` travou a aba até ser fechado, prova direta de que é mesmo um diálogo nativo e não um link disfarçado.
- Nenhum nome de DJ real (ANNA, Vintage Culture, Mochakk) aparece em `index.html` ou `js/` — só existem dentro de `stitch-export/` (export bruto, não usado em produção).
- Sem carrinho/sacola/cupom/frete/checkout em lugar nenhum do site renderizado.
- `<meta name="robots" content="noindex, nofollow">` presente no `<head>`.
- Todos os 8 produtos têm `exemplo: true`.
- Nenhum `href="#"` morto: todos os hrefs são âncoras reais para seções que existem (`#cervejas`, `#drinks`, `#petiscos`, `#agenda`), o link real do Instagram, ou o `<link>` de CSS/fontes.
- Busca por texto, filtro por categoria (chips) e todos os botões de navegação (`irParaMenu`, `irParaAgenda`, `irParaContato`, `abrirInstagram`) testados clicando/disparando de verdade, não só lendo o `onclick` — todos fazem o que prometem.
- `npm install` roda limpo; `npm run build:css` gera `dist/output.css` de verdade via Tailwind (18 KB minificado, testado apagando o arquivo e regerando do zero) — não é CSS escrito à mão.
- `tailwind.config.js` bate com a escala `rounded` documentada em `stitch-export/.../electric_botanical/DESIGN.md`.
- Sem divergência de conteúdo entre desktop/mobile — é um único `index.html` responsivo (nav superior `hidden md:flex` / nav inferior `md:hidden`), não duas versões de conteúdo.

**Bug real encontrado e corrigido:**
- **Imagem do hero com UI fabricada queimada nos pixels.** A imagem hotlinkada usada no header (`https://lh3.googleusercontent.com/aida-public/AB6AXuAoWv2DD_...`, a mesma que o export do Stitch usava na tela `home_yolo_beer_garden`) não é uma foto limpa: tem uma barra de título falsa no topo ("‹ Home - Yolo Beer Garden", como um cabeçalho de visualizador de foto/app) e um rodapé de EXIF de câmera fabricado no canto inferior direito ("f/1.8 · 1/60s · ISO 6400") queimados na própria imagem. Isso contradizia a afirmação anterior deste README (linha "Imagens", acima) de que todas as fotos tinham sido conferidas e estavam livres de UI queimada — essa verificação não pegou esse caso. Baixando e inspecionando visualmente as 17 imagens únicas do export (não só as 6 usadas no site final), ficou claro que esse lote de URLs do Google (`aida-public`) mistura fotografia de produto limpa com renders de prévia que incluem chrome de UI: a mesma imagem-tema usada na tela mobile da home tinha um botão "Total" queimado, e duas outras imagens do export (não usadas no site) são screenshots completos de um app fictício, com barra de status de celular e nav inferior — uma delas com um ícone estilo sacola de compras. Nenhuma dessas outras (com defeito pior) está no site publicado, mas a do hero estava.
  - **Correção**: baixei a imagem do hero, recortei as faixas queimadas do topo (~16% da altura) e do canto inferior direito (~14% da altura), preservando o letreiro de neon "YOLO"/"BEER GAARDEN" e as pessoas nas mesas, e salvei o resultado localmente em `img/hero-beer-garden.jpg` (novo). `index.html` agora referencia esse arquivo local em vez do hotlink do Google só para essa imagem — as outras 5 imagens do site continuam hotlinkadas normalmente, sem alteração.
  - **Reteste ao vivo pós-correção**: hero recarregado em desktop e em 375px mobile, sem texto de UI visível em nenhum dos dois (confirmado por inspeção com zoom nos quatro cantos da imagem, não só olhando a tela inteira) e sem scroll horizontal. Como a correção remove o defeito do arquivo-fonte (em vez de só recortar via CSS em alguns breakpoints), o resultado é limpo em qualquer proporção de tela, não só nas testadas.

**Não encontrado (itens do checklist confirmados sem problema):** nenhum outro bug identificado nesta auditoria.
