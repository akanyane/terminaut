import type { Lesson } from './types.ts'

export const packages: Lesson = {
  id: 'packages',
  title: { pt: 'Pacotes do Debian', en: 'Debian packages' },
  goal: {
    pt: 'Entender o que são pacotes e consultar os que estão instalados com o `dpkg`.',
    en: 'Understand what packages are and query the installed ones with `dpkg`.',
  },
  intro: [
    {
      pt: 'No Debian e no Ubuntu, os programas chegam em **pacotes** `.deb`: um arquivo com o programa, a lista de arquivos que ele instala e as dependências (outros pacotes de que ele precisa).',
      en: 'On Debian and Ubuntu, programs come in `.deb` **packages**: a file with the program, the list of files it installs, and its dependencies (other packages it needs).',
    },
    {
      pt: 'São duas ferramentas em camadas. O `apt` é a de cima: baixa pacotes da internet, resolve as dependências e instala. O `dpkg` é a de baixo: instala um `.deb` e mantém o registro de tudo o que está instalado. O `apt` usa o `dpkg` por baixo.',
      en: 'There are two tools in layers. `apt` is the top one: it downloads packages from the internet, resolves dependencies and installs. `dpkg` is the bottom one: it installs a `.deb` and keeps the record of everything installed. `apt` uses `dpkg` underneath.',
    },
    {
      pt: 'Esta máquina está sem internet, então o `apt install` não funciona aqui. Mas o registro do `dpkg` funciona offline, e responde perguntas úteis, como "de onde veio este arquivo?".',
      en: 'This machine has no internet, so `apt install` does not work here. But the `dpkg` records work offline, and answer useful questions such as "where did this file come from?".',
    },
  ],
  commands: [
    {
      name: 'apt',
      shortFor: 'Advanced Package Tool',
      gloss: { pt: 'ferramenta avançada de pacotes' },
      summary: { pt: 'Instala, atualiza e remove pacotes, baixando da internet. Quase sempre com `sudo`.', en: 'Installs, upgrades and removes packages, downloading from the internet. Almost always with `sudo`.' },
      examples: [
        { code: 'sudo apt update', meaning: { pt: 'Atualiza a lista de pacotes disponíveis (não instala nada).', en: 'Refreshes the list of available packages (installs nothing).' } },
        { code: 'sudo apt install htop', meaning: { pt: 'Instala o `htop` e as dependências. Precisa de internet.', en: 'Installs `htop` and its dependencies. Needs internet.' } },
      ],
    },
    {
      name: 'dpkg',
      shortFor: 'Debian package',
      gloss: { pt: 'pacote Debian' },
      summary: { pt: 'O gerenciador de pacotes de baixo nível, que sabe tudo o que está instalado.', en: 'The low-level package manager, which knows everything that is installed.' },
      options: [
        { flag: '-S', meaning: { pt: '*search*: descobre qual pacote instalou um arquivo. Responde `pacote: caminho`.', en: 'search: finds which package installed a file. Answers `package: path`.' } },
        { flag: '-l', meaning: { pt: '*list*: lista os pacotes. Os instalados começam com `ii`.', en: 'list: lists packages. Installed ones start with `ii`.' } },
        { flag: '-L', meaning: { pt: 'O contrário do `-S`: lista os arquivos que um pacote instalou.', en: 'The opposite of `-S`: lists the files a package installed.' } },
      ],
      examples: [
        { code: 'dpkg -S /usr/bin/sudo', meaning: { pt: 'Responde `sudo: /usr/bin/sudo`: o arquivo veio do pacote `sudo`.', en: 'Answers `sudo: /usr/bin/sudo`: the file came from the `sudo` package.' } },
        { code: 'dpkg -l | head', meaning: { pt: 'As primeiras linhas da lista de pacotes, com o cabeçalho.', en: 'The first lines of the package list, with the header.' } },
      ],
    },
    {
      name: 'grep -c',
      shortFor: 'grep, count',
      gloss: { pt: 'grep, contar' },
      summary: { pt: 'Em vez de mostrar as linhas que combinam, mostra quantas são.', en: 'Instead of printing the matching lines, prints how many there are.' },
      examples: [{ code: 'grep -c error log.txt', meaning: { pt: 'Quantas linhas têm "error".', en: 'How many lines contain "error".' } }],
    },
    {
      name: '^',
      gloss: { pt: 'início da linha', en: 'start of line' },
      summary: {
        pt: 'Num padrão do `grep`, `^` quer dizer "no começo da linha". `^ii` pega só as linhas que **começam** com `ii`, e não as que têm `ii` no meio.',
        en: 'In a `grep` pattern, `^` means "at the start of the line". `^ii` matches only lines that **start** with `ii`, not ones with `ii` in the middle.',
      },
      examples: [{ code: 'grep "^root" /etc/passwd', meaning: { pt: 'A linha do usuário root.', en: 'The root user\'s line.' } }],
    },
  ],
  tasks: [
    {
      text: { pt: 'Descubra de qual pacote veio o arquivo `/usr/bin/find` e salve o nome do pacote em `~/package.txt`.', en: 'Find which package the file `/usr/bin/find` came from and save the package name in `~/package.txt`.' },
      detail: {
        pt: 'O `find` é o comando que procura arquivos. O nome do pacote não é "find": é isso que você vai descobrir. Salve só o nome do pacote, sem o `: /usr/bin/find`.',
        en: '`find` is the command that searches for files. Its package is not called "find": that is what you will find out. Save only the package name, without the `: /usr/bin/find`.',
      },
    },
    {
      text: { pt: 'Conte quantos pacotes estão instalados e salve o número em `~/total.txt`.', en: 'Count how many packages are installed and save the number in `~/total.txt`.' },
      detail: {
        pt: 'Rode `dpkg -l | head` primeiro: as primeiras linhas são um cabeçalho e não contam. Só as linhas que começam com `ii` são pacotes instalados.',
        en: 'Run `dpkg -l | head` first: the first lines are a header and do not count. Only the lines starting with `ii` are installed packages.',
      },
    },
  ],
  hints: [
    { pt: '`dpkg -S /usr/bin/find` mostra o pacote antes dos dois-pontos.', en: '`dpkg -S /usr/bin/find` shows the package before the colon.' },
    { pt: 'Para pegar o que vem antes dos dois-pontos, use o `cut` da lição 5 com `-d:`.', en: 'To keep what comes before the colon, use `cut` from lesson 5 with `-d:`.' },
    { pt: 'Para contar: `dpkg -l | grep -c "^ii"`.', en: 'To count: `dpkg -l | grep -c "^ii"`.' },
  ],
  solution: [
    { code: 'dpkg -S /usr/bin/find', meaning: { pt: 'Mostra `findutils: /usr/bin/find`.', en: 'Prints `findutils: /usr/bin/find`.' } },
    { code: 'dpkg -S /usr/bin/find | cut -d: -f1 > ~/package.txt', meaning: { pt: 'Corta no `:` e salva só o pacote.', en: 'Cuts at `:` and saves just the package.' } },
    { code: 'dpkg -l | head', meaning: { pt: 'Olha o formato: cabeçalho e depois linhas com `ii`.', en: 'Looks at the format: a header, then lines with `ii`.' } },
    { code: 'dpkg -l | grep -c "^ii" > ~/total.txt', meaning: { pt: 'Conta só os pacotes instalados e salva.', en: 'Counts only installed packages and saves it.' } },
  ],
  setup: [{ script: 'rm -f ~/package.txt ~/total.txt' }],
  checks: [
    {
      label: { pt: 'package.txt tem o pacote do find', en: 'package.txt has find\'s package' },
      script: 'test "$(tr -d " \\n" < ~/package.txt)" = "$(dpkg -S /usr/bin/find | cut -d: -f1)"',
    },
    {
      label: { pt: 'total.txt tem o número de pacotes', en: 'total.txt has the package count' },
      script: 'test "$(tr -d " \\n" < ~/total.txt)" = "$(dpkg -l | grep -c "^ii")"',
    },
  ],
}
