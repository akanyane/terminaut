import type { Lesson } from './types.ts'

export const pipes: Lesson = {
  id: 'pipes',
  title: { pt: 'Texto e pipes', en: 'Text and pipes' },
  goal: {
    pt: 'Responder perguntas sobre um arquivo de log juntando comandos pequenos com o pipe.',
    en: 'Answer questions about a log file by chaining small commands with pipes.',
  },
  intro: [
    {
      pt: 'A filosofia do Unix: cada programa faz uma coisa só, e bem feita. O poder vem de combinar vários com o pipe `|`, como peças de Lego.',
      en: 'The Unix philosophy: each program does one thing, and does it well. The power comes from combining them with the `|` pipe, like Lego bricks.',
    },
    {
      pt: 'Logs são arquivos de texto onde os programas registram o que acontece. O arquivo `/var/log/acessos.log` tem os acessos a um site, um por linha. Cada linha começa com o IP do visitante. Veja o começo dele com `head /var/log/acessos.log`.',
      en: 'Logs are text files where programs record what happens. `/var/log/acessos.log` has a website\'s visits, one per line. Each line starts with the visitor\'s IP. Look at the start of it with `head /var/log/acessos.log`.',
    },
    {
      pt: 'Monte os comandos aos poucos: rode a primeira parte, veja a saída e só então acrescente o próximo `|`. É assim que se faz no dia a dia.',
      en: 'Build the commands step by step: run the first part, look at the output, and only then add the next `|`. That is how it is done day to day.',
    },
  ],
  commands: [
    {
      name: 'head / tail',
      gloss: { pt: 'em inglês, "cabeça" e "cauda"' },
      summary: { pt: 'Mostram o começo (cabeça) ou o fim (cauda) de um texto. O padrão é 10 linhas.', en: 'Show the start (head) or the end (tail) of a text. The default is 10 lines.' },
      options: [{ flag: '-n 3', meaning: { pt: 'Mostra 3 linhas. A forma curta `-3` também funciona.', en: 'Shows 3 lines. The short form `-3` works too.' } }],
      examples: [{ code: 'tail -n 3 /var/log/acessos.log', meaning: { pt: 'As 3 últimas linhas do log.', en: 'The last 3 lines of the log.' } }],
    },
    {
      name: 'wc',
      shortFor: 'word count',
      gloss: { pt: 'contagem de palavras' },
      summary: { pt: 'Conta linhas, palavras e caracteres.', en: 'Counts lines, words and characters.' },
      options: [{ flag: '-l', meaning: { pt: '*lines*: conta só as linhas.', en: 'lines: counts lines only.' } }],
      examples: [
        { code: 'wc -l arquivo', meaning: { pt: 'Mostra o número e o nome do arquivo, como `122 arquivo`.', en: 'Prints the number and the file name, like `122 arquivo`.' } },
        { code: 'wc -l < arquivo', meaning: { pt: 'Com `<`, o arquivo entra pela entrada padrão e sai só o número.', en: 'With `<`, the file comes in through standard input and only the number is printed.' } },
      ],
    },
    {
      name: 'cut',
      gloss: { pt: 'em inglês, "cortar"' },
      summary: { pt: 'Recorta colunas de cada linha.', en: 'Cuts columns out of each line.' },
      options: [
        { flag: '-d " "', meaning: { pt: '*delimiter*: o caractere que separa as colunas (aqui, o espaço).', en: 'delimiter: the character that separates columns (here, a space).' } },
        { flag: '-f 1', meaning: { pt: '*fields*: quais colunas manter (aqui, a primeira).', en: 'fields: which columns to keep (here, the first).' } },
      ],
      examples: [{ code: 'cut -d" " -f1 /var/log/acessos.log', meaning: { pt: 'Lista só os IPs, um por linha.', en: 'Lists only the IPs, one per line.' } }],
    },
    {
      name: 'sort',
      gloss: { pt: 'em inglês, "ordenar"' },
      summary: { pt: 'Ordena as linhas.', en: 'Sorts lines.' },
      options: [
        { flag: '-n', meaning: { pt: '*numeric*: ordena como número (sem ele, `10` vem antes de `9`).', en: 'numeric: sorts as numbers (without it, `10` comes before `9`).' } },
        { flag: '-r', meaning: { pt: '*reverse*: do maior para o menor.', en: 'reverse: largest first.' } },
      ],
    },
    {
      name: 'uniq',
      shortFor: 'unique',
      gloss: { pt: 'único' },
      summary: {
        pt: 'Junta linhas repetidas **vizinhas**. Por isso quase sempre vem depois de um `sort`, que coloca as iguais lado a lado.',
        en: 'Merges **adjacent** duplicate lines. That is why it almost always comes after `sort`, which puts equal lines next to each other.',
      },
      options: [{ flag: '-c', meaning: { pt: '*count*: mostra quantas vezes cada linha aparecia.', en: 'count: shows how many times each line appeared.' } }],
      examples: [{ code: 'sort | uniq -c', meaning: { pt: 'A dupla clássica para contar repetições.', en: 'The classic pair for counting repeats.' } }],
    },
    {
      name: 'awk',
      gloss: { pt: 'iniciais dos criadores: Aho, Weinberger e Kernighan', en: 'its creators\' initials: Aho, Weinberger and Kernighan' },
      summary: {
        pt: 'Uma pequena linguagem para processar texto por colunas. O nome são as iniciais dos três criadores. `$1` é a primeira coluna, `$2` a segunda.',
        en: 'A small language for processing text by columns. The name is its three creators\' initials. `$1` is the first column, `$2` the second.',
      },
      examples: [{ code: "awk '{print $2}'", meaning: { pt: 'Mostra só a segunda coluna, separando por espaços.', en: 'Prints only the second column, splitting on spaces.' } }],
    },
  ],
  tasks: [
    {
      text: { pt: 'Conte quantas linhas tem o log e salve só o número em `~/linhas.txt`.', en: 'Count the lines in the log and save just the number in `~/linhas.txt`.' },
      detail: {
        pt: 'Cada linha é um acesso, então esse é o total de visitas. Atenção: `wc -l arquivo` também escreve o nome do arquivo, e o arquivo deve ter só o número.',
        en: 'Each line is one visit, so this is the total number of visits. Careful: `wc -l file` also prints the file name, and the file must hold only the number.',
      },
    },
    {
      text: { pt: 'Descubra o IP que mais acessou o site e salve só o IP em `~/ip.txt`.', en: 'Find the IP that visited the site the most and save just the IP in `~/ip.txt`.' },
      detail: {
        pt: 'Pense em etapas: pegar só os IPs; ordenar; contar os repetidos; ordenar pela contagem, do maior para o menor; ficar com a primeira linha; e, dela, só o IP. Cada etapa é um comando, ligado ao próximo por `|`.',
        en: 'Think in steps: take only the IPs; sort them; count the repeats; sort by count, largest first; keep the first line; and from it, only the IP. Each step is one command, linked to the next by `|`.',
      },
    },
  ],
  hints: [
    { pt: 'Para a contagem: `wc -l < /var/log/acessos.log > ~/linhas.txt`.', en: 'For the count: `wc -l < /var/log/acessos.log > ~/linhas.txt`.' },
    { pt: 'Comece por `cut -d" " -f1 /var/log/acessos.log | sort | uniq -c` e veja o que aparece.', en: 'Start with `cut -d" " -f1 /var/log/acessos.log | sort | uniq -c` and look at what comes out.' },
    { pt: 'Depois do `uniq -c`, cada linha fica `quantidade IP`. Ordene com `sort -rn`, pegue a primeira com `head -1` e o IP com `awk \'{print $2}\'`.', en: 'After `uniq -c`, each line is `count IP`. Sort with `sort -rn`, take the first with `head -1` and the IP with `awk \'{print $2}\'`.' },
  ],
  solution: [
    { code: 'head -3 /var/log/acessos.log', meaning: { pt: 'Olha o formato: o IP é a primeira coluna.', en: 'Looks at the format: the IP is the first column.' } },
    { code: 'wc -l < /var/log/acessos.log > ~/linhas.txt', meaning: { pt: 'Conta as linhas e salva só o número.', en: 'Counts the lines and saves just the number.' } },
    {
      code: 'cut -d" " -f1 /var/log/acessos.log | sort | uniq -c | sort -rn | head -3',
      meaning: { pt: 'Ranking dos IPs: quantas vezes cada um aparece, do maior para o menor.', en: 'Ranks the IPs: how many times each appears, largest first.' },
    },
    {
      code: "cut -d\" \" -f1 /var/log/acessos.log | sort | uniq -c | sort -rn | head -1 | awk '{print $2}' > ~/ip.txt",
      meaning: { pt: 'Fica só com o primeiro, tira a contagem e salva o IP.', en: 'Keeps only the top one, drops the count and saves the IP.' },
    },
  ],
  setup: [
    {
      as: 'root',
      script: [
        'rm -f /home/user/linhas.txt /home/user/ip.txt',
        `awk 'BEGIN {
          srand(7)
          split("192.168.0.10 10.0.0.42 172.16.5.3 10.0.0.7 192.168.0.99", ip, " ")
          split("12 37 25 30 18", n, " ")
          split("/ /login /produtos /carrinho /admin", path, " ")
          for (i = 1; i <= 5; i++) for (j = 0; j < n[i]; j++)
            printf "%06d %s - - \\"GET %s HTTP/1.1\\" %d\\n", int(rand() * 999999), ip[i], path[j % 5 + 1], (j % 9 ? 200 : 404)
        }' | sort | cut -d" " -f2- > /var/log/acessos.log`,
        'chmod 644 /var/log/acessos.log',
      ].join('\n'),
    },
  ],
  checks: [
    {
      label: { pt: 'linhas.txt tem o total de linhas', en: 'linhas.txt has the line count' },
      script: 'test "$(tr -d " \\n" < ~/linhas.txt)" = "$(wc -l < /var/log/acessos.log)"',
    },
    { label: { pt: 'ip.txt tem o IP que mais acessou', en: 'ip.txt has the top IP' }, script: 'test "$(tr -d " \\n" < ~/ip.txt)" = 10.0.0.42' },
  ],
}
