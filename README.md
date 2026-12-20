# Site de reviews (Google Ads)

Site estático publicado no Render. Cada vez que um arquivo muda na branch `main`, o Render publica a nova versão sozinho em cerca de 1 minuto.

## Arquivos
- `index.html`: a review do Flexosamine (Guatemala).
- `privacidad.html` e `terminos.html`: política de privacidade e termos de uso.
- `img/flexosamine.webp`: foto do produto.

## Como editar um texto
1. Abra o arquivo aqui no GitHub e clique no ícone de lápis.
2. Use Ctrl+F para achar o texto, troque só as palavras entre as tags (`<p>...</p>`, `<h2>...</h2>`).
3. Clique em "Commit changes". Em cerca de 1 minuto o site atualiza.

O link de afiliado aparece 6 vezes no `index.html` (procure por `rel="sponsored`). Troque todos de uma vez.

## Parâmetros de rastreamento
Um script no fim do `index.html` lê `sub1` a `sub5` e `gclid` do endereço da página e os acrescenta aos links de afiliado quando o visitante clica. A página não redireciona sozinha.

Exemplo de URL final no Google Ads:
`https://guia-articular.onrender.com/?sub1={keyword}&sub2={gclid}&sub3={matchtype}`

## Páginas dos sitelinks
- `/ingredientes/` → `ingredientes/index.html`
- `/modo-de-uso/` → `modo-de-uso/index.html`
- `/precio/` → `precio/index.html`
- `/preguntas/` → `preguntas/index.html`

Cada uma tem os botões com o mesmo link de afiliado e o mesmo script de parâmetros.

## Tag do Google Ads
Todas as páginas têm a tag `AW-16629965630` no `<head>` e enviam o evento `clique_oferta` quando alguém clica num botão da oferta. Para isso contar como conversão no Google Ads, crie a ação de conversão e troque o evento por `gtag('event', 'conversion', {send_to: 'AW-16629965630/SEU_ROTULO'})`.

## Pasta nutri-notes
A pasta `nutri-notes/` é outro site estático no Render (nutri-notes), com reviews para a Europa. O Render publica esse site só a partir dessa pasta. Veja `nutri-notes/README.md`.
