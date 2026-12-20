# Sites de review (Google Ads)

Um repositório, um site do Render por pasta. Cada site publica só a própria pasta, e uma mudança numa pasta não republica o outro site.

| Pasta | Site no Render | Para |
|---|---|---|
| `guia-articular/` | https://guia-articular.onrender.com | produtos em espanhol |
| `nutri-notes/` | https://nutri-notes.onrender.com | produtos para a Europa |

Cada produto fica numa subpasta: `guia-articular/flexosamine/` vira `guia-articular.onrender.com/flexosamine/`. Para um produto novo, copie a pasta de um produto, troque textos, preço, imagem e link de afiliado.

Os arquivos soltos na raiz do repositório (`index.html`, `img/`, `ingredientes/` e outros) são a versão antiga do guia-articular e saem assim que o site passar a publicar a pasta `guia-articular/`.

## guia-articular
- `flexosamine/`: review do Flexosamine (Guatemala) e as páginas dos sitelinks (`ingredientes/`, `modo-de-uso/`, `precio/`, `preguntas/`).
- `privacidad.html` e `terminos.html`: valem para todos os produtos do site.
- `index.html` e as pastas `ingredientes/`, `modo-de-uso/`, `precio/`, `preguntas/` na raiz do site só redirecionam para `/flexosamine/...` mantendo os parâmetros, para os anúncios e sitelinks antigos continuarem funcionando.

## nutri-notes
Veja `nutri-notes/README.md`.

## Parâmetros de rastreamento
Em cada página de produto, um script lê `sub1` a `sub5` e `gclid` do endereço e os acrescenta aos links de afiliado quando o visitante clica. A página não redireciona sozinha para a oferta.
Sufixo de URL final no Google Ads: `sub1={keyword}&sub2={gclid}&sub3={matchtype}`.

## Tag do Google Ads
As páginas têm a tag `AW-16629965630` e enviam o evento `clique_oferta` ao clicar num botão da oferta.
