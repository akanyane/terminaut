# Terminauta

Uma plataforma aberta para aprender Linux (Debian/Ubuntu) praticando num terminal de verdade.
O Debian 13 roda **inteiro no navegador** com o [unkernel](https://github.com/pithings/unkernel),
um kernel Linux compilado para WebAssembly. Não há servidor nem Docker: cada aluno tem a
própria máquina, que liga em menos de um segundo.

```sh
bun install
bun dev              # baixa a imagem do Debian (74 MiB, só na primeira vez) e abre em localhost:5173
bun run build        # gera dist/, pronto para qualquer host estático
bun run test:lessons # confere todas as lições num Debian de verdade, no Node
bun run lint
```

## Como funciona

- `src/vm.ts` liga o Debian (`createKernel`) uma única vez por página.
- `src/components/Terminal.tsx` liga o [xterm.js](https://xtermjs.org/) a um shell de login no Debian (`vm.spawn`).
- `src/lessons/` tem uma lição por arquivo, só com dados: explicações, comandos, tarefas, dicas, solução comentada e os scripts de preparação e verificação.
- `src/i18n.ts` tem os textos da interface. Todo texto existe em português e em inglês (`{ pt, en }`), e o seletor no topo troca o idioma.
- `src/runner.ts` roda esses scripts dentro da máquina com `vm.exec`. Uma verificação passa quando sai com código 0.
- O progresso fica no `localStorage`. A máquina não: recarregar a página liga um Debian novo.

## Criar uma lição

Crie `src/lessons/07-nome.ts` e adicione a lição em `src/lessons/index.ts`. Os campos estão
documentados em `src/lessons/types.ts`:

- `goal` e `intro`: o que o aluno vai aprender e os conceitos, antes dos comandos.
- `commands`: um cartão por comando ou símbolo. Use `shortFor` quando o nome for uma sigla
  (`mkdir` = *make directory*) e `gloss` para o significado (`cut` = "cortar").
- `tasks`: o que fazer (`text`) e por que fazer e como conferir sozinho (`detail`).
- `solution`: a solução comentada, um comando por passo. O teste roda exatamente esses comandos.
- `setup`: deixa a máquina no estado inicial. Precisa funcionar também quando a lição é reiniciada.
- `checks`: cada um é um script `bash` que sai com 0 quando a tarefa está feita. Use `as: 'root'`
  para rodar como administrador; o padrão é o aluno (`user`, com `sudo`).
- Texto aceita `código`, **negrito** e *itálico*.

Depois rode `bun run test:lessons`. Para cada lição, o teste confere se as verificações reprovam
antes da solução, aprovam com a solução comentada e voltam a reprovar quando a lição é reiniciada.
Também acusa texto faltando em algum idioma.

## Publicar

O kernel usa várias CPUs em Web Workers, o que exige uma página *cross-origin isolated*.
O host precisa enviar estes cabeçalhos (o `vite.config.ts` já faz isso em dev e preview):

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Sem eles a máquina ainda liga, mas com uma CPU só. A imagem do Debian em `dist/distros/`
precisa ser servida com suporte a `Range` (requisições parciais), como fazem os hosts estáticos comuns.

## Limites atuais

- **Sem internet:** o proxy de rede padrão do unkernel só aceita o próprio site. Para ter `apt install`, é preciso hospedar um proxy [Wisp](https://github.com/MercuryWorkshop/wisp-protocol) e passá-lo em `createKernel({ net: wispBackend(...) })`.
- **Sem `systemd`:** a imagem pronta do Debian usa o `kw-init`. Lições de `systemctl` precisam de uma imagem própria.
- **Só Debian:** não há imagem pronta de Ubuntu (veja "Adding a distro" no repositório do unkernel).
- **Navegadores recentes:** Chrome/Edge 137+, Firefox 153+, Safari 27+.

## Licenças

- **Código:** MIT (`LICENSE`).
- **Lições** (`src/lessons/`): CC BY-SA 4.0 (`LICENSE-CONTENT.md`).
- **Dependências:** `bun run licenses` (que roda junto com `dev` e `build`) copia os avisos de
  licença do unkernel, do xterm.js e do React para `public/licenses/`. A página mostra tudo em
  "Licenças e créditos", inclusive o link para o código-fonte da versão exata do kernel (GPL-2.0).
- O Terminauta não é afiliado ao unkernel, ao Debian nem à Linux Foundation. Ele hospeda a própria
  imagem do Debian e não usa a infraestrutura do unkernel (servidor de downloads e proxy de rede).
