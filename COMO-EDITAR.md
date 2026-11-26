# ✿ Como editar o portfólio

O site é feito só com HTML, CSS e JavaScript: não precisa instalar nada.

- **Ver no computador:** dois cliques no `index.html`.
- **Trocar o conteúdo:** tudo o que aparece no site fica no `data.js`.

> Se o site ficar em branco depois de editar, provavelmente faltou uma vírgula ou uma aspa.
> Aperte F12 no navegador e olhe a aba **Console**: ela mostra a linha do erro.

## Campos do `data.js`

Em qualquer campo, `""` (ou `[]` em listas) esconde aquela parte do site.

### `perfil`

| Campo | O que faz |
|---|---|
| `nome`, `saudacao`, `papeis`, `bio` | Topo da página |
| `status` | Selinho verde ("disponível para vagas júnior") |
| `codandoDesde` | Número "codando desde" no topo e no terminal |
| `foto` | Caminho da foto, ex.: `"assets/1.jpg"`. Quadrada fica melhor |
| `emoji` | Aparece no lugar da foto se ela estiver vazia |
| `stickers` | Até 4 etiquetas em volta da foto |
| `curriculo` | Caminho de um PDF, ex.: `"assets/curriculo.pdf"`. Faz aparecer o botão "baixar currículo" |
| `email`, `github`, `linkedin` | Links de contato |
| `codigoFonte` | Link do repositório deste site, aparece no rodapé |
| `contatoTexto` | Texto do cartão de contato |

### `recrutador`

Aparece no "resumo em 30 segundos": `procuro`, `local`, `modalidade`, `disponibilidade`, `idiomas` e `stackPrincipal`.

### `tecnologias`

Lista da faixa animada logo abaixo do topo. Se ficar `[]`, usa as tecnologias dos projetos.

### `experiencias`

Uma por bloco, a mais recente primeiro: `cargo`, `empresa`, `periodo`, `local`, `itens` (o que você fez) e `stack`.

- `atual: true` mostra o selinho "atual".
- `projeto: "id-do-projeto"` mostra o botão "ver estudo de caso", que abre o projeto com aquele `id`.

### `projetos`

Cada bloco `{ ... }` vira um card. Clicar no card abre o estudo de caso. Para adicionar um projeto, copie um bloco inteiro, do `{` até o `},`, cole logo abaixo e edite.

| Campo | O que faz |
|---|---|
| `oculto: true` | Guarda o projeto no arquivo sem mostrar no site. Apague a linha para mostrar de novo |
| `id` | Nome curto para o link direto e para ligar com uma experiência |
| `titulo`, `resumo`, `ano`, `categoria` | Card do projeto. Os filtros por categoria só aparecem com 6 projetos ou mais |
| `cor` | `"lilas"`, `"rosa"`, `"menta"`, `"manteiga"`, `"ceu"` ou `"pessego"` |
| `emoji` | Aparece no card quando não há `imagem` |
| `imagem` | Print que aparece no card, ex.: `"assets/projetos/nome.webp"` |
| `imagens` | Prints extras, mostrados dentro do estudo de caso |
| `destaque: true` | Entra no modo recrutador. O primeiro marcado ganha o selo "✦ favorito" |
| `status` | `"em produção"`, `"concluído"` ou `"em andamento"` |
| `papel` | O que **você** fez, principalmente em trabalho de grupo |
| `impacto` | Um resultado curto. **Use só números reais**: recrutadores perguntam sobre eles na entrevista |
| `problema`, `solucao` | Duas ou três frases cada |
| `destaques` | Lista do que você fez |
| `arquitetura` | As "caixinhas" do sistema, na ordem em que os dados passam, ex.: `["Angular", "API", "PostgreSQL"]` |
| `aprendizado` | O que você aprendeu, com as suas palavras. Recrutadores adoram |
| `stack` | Tecnologias usadas |
| `links.github`, `links.demo` | Código e versão online |
| `nota` | Aviso pequeno embaixo dos botões do estudo de caso |

### `sobre`, `curiosidades`, `habilidades`, `formacao`

Seção "sobre". Cada grupo de `habilidades` aceita `cor`. O primeiro item de `formacao` também aparece no modo recrutador.

## Imagens

Coloque os arquivos na pasta `assets/` e use o caminho no `data.js`. Prints em `.webp` ficam bem mais leves que `.png`.

## Cores

Para mudar a paleta inteira, edite as variáveis no começo do `style.css`: `:root` é o modo dia e `[data-tema="noite"]` é o modo noite.

## Texto e imagem de compartilhamento

Quando alguém cola o link no LinkedIn ou no WhatsApp, a prévia usa as linhas `description` e `og:` do começo do `index.html` e a imagem `assets/preview.jpg` (1200 × 630).

## Publicar uma atualização

O site está no repositório `izasd/izasd.github.io` e fica no ar em **https://izasd.github.io**.

Pelo terminal, dentro da pasta do portfólio:

```bash
git add .
git commit -m "atualiza projetos"
git push
```

Ou pelo site do GitHub: abra o repositório, clique em **Add file → Upload files**, arraste os arquivos que mudaram (normalmente só o `data.js`) e clique em **Commit changes**.

Em um ou dois minutos a versão nova está no ar.

## No currículo

- Coloque o link no cabeçalho, junto com e-mail e LinkedIn: `izasd.github.io`.
- **Link do resumo para recrutadores:** `izasd.github.io/#resumo` abre o site direto no "resumo em 30 segundos".
- **Cada projeto tem um link próprio:** abra o estudo de caso e clique em **"copiar link deste projeto"**.

## Extras escondidos

- **Terminal:** aceita `help`, `neofetch`, `projetos`, `abrir 1`, `experiencia`, `stack`, `contato`, `cv`, `resumo`, `tema` e `clear`, além de alguns comandos secretos, como `sudo contratar`. Aperte `/` em qualquer lugar da página para ir direto a ele.
- **Modo noite:** o botão de lua no topo. O site lembra a escolha de cada visitante.
- **Estudo de caso:** as setas ← → do teclado passam para o projeto anterior ou o próximo.
- **Avatar:** clique nele ✿

## Arquivos

```
index.html       estrutura da página
data.js          ✿ o seu conteúdo: edite aqui
style.css        visual (cores, fontes, espaçamentos)
script.js        monta a página a partir do data.js
assets/          foto, prints dos projetos, prévia de compartilhamento e ícone
```
