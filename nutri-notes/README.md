# Nutri Notes (site de reviews para a Europa)

Site estático publicado no Render. Cada produto fica numa pasta própria, no idioma do país:

- `/pl/mellow-zen/`: review do Mellow Zen (Polônia, em polonês), com as páginas dos sitelinks `sklad/`, `jak-stosowac/`, `dla-kogo/`, `jak-zamowic/` e `pytania/`.
- `/pl/polityka-prywatnosci/` e `/pl/regulamin/`: privacidade e termos em polonês.
- `/privacy/` e `/terms/`: privacidade e termos em inglês.
- `/`: página inicial em inglês com a lista de reviews.
- `assets/style.css`: visual de todas as páginas. `assets/site.js`: aviso de cookies, repasse de parâmetros, evento de clique e barra fixa.

## Link de afiliado e e-mail
Link de afiliado: procure por `doctortraffox` (botões com `rel="sponsored"`). E-mail de contato: procure por `(wkrótce)` nas páginas em polonês e `(coming soon)` nas em inglês e troque pelo e-mail.

## Parâmetros de rastreamento
O `assets/site.js` lê `sub1` a `sub5` e `gclid` do endereço da página e os acrescenta aos links da oferta. Antes, tira acentos e troca espaços por hífen em sub1 a sub5 ("mellow zen" vira "mellow-zen"), porque o postback da Dr.Cash falha com espaço; o gclid passa idêntico. A página não redireciona sozinha.
URL final no Google Ads: `https://nutri-notes.onrender.com/pl/mellow-zen/` com sufixo `sub1={keyword}&sub2={gclid}&sub3={matchtype}`.

## Cookies (UE)
O tag `AW-16629965630` carrega com consentimento negado (Consent Mode v2) até o visitante clicar em aceitar no aviso. O aviso não redireciona nem esconde o conteúdo.

## Novo produto
Copie a pasta do Mellow Zen para `/<pais>/<produto>/`, troque textos, preço e link, e acrescente o item na lista do `index.html`.

## Cores e foto
- As cores ficam nas variáveis do início de `assets/style.css` (hoje as do rótulo do Mellow Zen: lilás, pérola, âmbar, dourado e grafite).
- Para um produto com outras cores, redefina só as variáveis num `<style>` dentro da página dele, por exemplo `:root{--hero-bg:#e6f0ea;--cta:#2f6b4f}`.
- A foto de cada produto fica na pasta dele, em WebP (a do Mellow Zen tem 511x960 e 42 KB).

## Microsoft Clarity
- ID do projeto: `zxpubryrqb`, numa linha só no começo de `assets/site.js` (`var CLARITY_ID='zxpubryrqb';`). Vazio, o Clarity fica desligado.
- Vale para todas as páginas, porque todas carregam `assets/site.js`.
- O Clarity só é carregado depois que o visitante clica em aceitar no aviso de cookies. Quem recusa não é gravado. Se alguém aceitou e depois recusa em "Ustawienia cookies", a página manda o sinal de recusa e apaga os cookies do Clarity.

## Contador de visitas sem cookies
- Endereço do app da Web do Apps Script em `var COUNTER_URL=...` no começo de `assets/site.js`. Vazio, o contador fica desligado.
- Conta cada abertura de página e cada toque num link da oferta, por dia, página e origem (anúncio quando o endereço tem gclid ou sub1). Não usa cookies e não manda IP, gclid, subs nem outro identificador.
- Números na planilha "Contador Nutri Notes" do Drive do Luan: aba Resumo (só visitas reais) e aba Contagem (preenchida pelo script).
- Visitas de teste: abra qualquer página com `?nn_teste=1` e o aparelho passa a contar como teste (coluna Teste = sim). `?nn_teste=0` volta ao normal.
- Código do script: `site-europa-tools/contador-apps-script.gs` na pasta do projeto.
