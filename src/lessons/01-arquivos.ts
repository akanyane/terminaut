import type { Lesson } from './types.ts'

export const arquivos: Lesson = {
  id: 'arquivos',
  title: { pt: 'Navegando e criando arquivos', en: 'Navigating and creating files' },
  goal: {
    pt: 'Se localizar no sistema de arquivos, criar pastas e arquivos, escrever texto neles e fazer cópias.',
    en: 'Find your way around the file system, create folders and files, write text into them and make copies.',
  },
  intro: [
    {
      pt: 'No Linux, tudo fica numa única árvore de pastas que começa na raiz, `/`. Não existe `C:` nem `D:`: um pendrive, por exemplo, aparece como mais uma pasta dentro dessa árvore.',
      en: 'In Linux everything lives in a single tree of folders that starts at the root, `/`. There is no `C:` or `D:`: a USB stick, for example, shows up as one more folder in that tree.',
    },
    {
      pt: 'Cada usuário tem uma pasta pessoal. A sua é `/home/user`, e o atalho `~` (til) sempre aponta para ela. O terminal mostra em que pasta você está antes da seta do prompt.',
      en: 'Each user has a home folder. Yours is `/home/user`, and the `~` (tilde) shortcut always points to it. The terminal shows which folder you are in before the prompt arrow.',
    },
    {
      pt: 'Um comando tem o formato `comando -opções argumentos`. As opções mudam o comportamento (quase sempre começam com `-`), e os argumentos dizem em quê o comando age, como o nome de um arquivo.',
      en: 'A command looks like `command -options arguments`. Options change its behavior (they almost always start with `-`), and arguments say what it acts on, such as a file name.',
    },
  ],
  commands: [
    {
      name: 'pwd',
      shortFor: 'print working directory',
      gloss: { pt: 'mostrar o diretório de trabalho' },
      summary: { pt: 'Mostra o caminho completo da pasta onde você está.', en: 'Prints the full path of the folder you are in.' },
      examples: [{ code: 'pwd', meaning: { pt: 'Mostra algo como `/home/user`.', en: 'Prints something like `/home/user`.' } }],
    },
    {
      name: 'ls',
      shortFor: 'list',
      gloss: { pt: 'listar' },
      summary: { pt: 'Lista o conteúdo de uma pasta (a atual, se você não disser qual).', en: 'Lists the contents of a folder (the current one if you do not name one).' },
      options: [
        { flag: '-l', meaning: { pt: '*long*: formato longo, com permissões, dono, tamanho e data.', en: 'long format, with permissions, owner, size and date.' } },
        { flag: '-a', meaning: { pt: '*all*: inclui os arquivos ocultos, cujo nome começa com ponto.', en: 'all: includes hidden files, whose names start with a dot.' } },
      ],
      examples: [
        { code: 'ls', meaning: { pt: 'Lista a pasta atual.', en: 'Lists the current folder.' } },
        { code: 'ls -la ~', meaning: { pt: 'Lista tudo da sua pasta pessoal, em detalhes. Opções podem ser juntadas: `-la` é `-l -a`.', en: 'Lists everything in your home folder, in detail. Options can be combined: `-la` is `-l -a`.' } },
      ],
    },
    {
      name: 'cd',
      shortFor: 'change directory',
      gloss: { pt: 'mudar de diretório' },
      summary: { pt: 'Entra numa pasta.', en: 'Moves into a folder.' },
      examples: [
        { code: 'cd /etc', meaning: { pt: 'Vai para a pasta `/etc`, onde ficam as configurações do sistema.', en: 'Goes to `/etc`, where system settings live.' } },
        { code: 'cd ..', meaning: { pt: '`..` é a pasta de cima (a "mãe" da atual).', en: '`..` is the folder above (the parent of the current one).' } },
        { code: 'cd', meaning: { pt: 'Sem argumento, volta para a sua pasta pessoal.', en: 'With no argument, goes back to your home folder.' } },
      ],
    },
    {
      name: 'mkdir',
      shortFor: 'make directory',
      gloss: { pt: 'criar diretório' },
      summary: { pt: 'Cria pastas. No Linux, pasta e diretório são a mesma coisa.', en: 'Creates folders (directories).' },
      options: [
        { flag: '-p', meaning: { pt: '*parents*: cria também as pastas do caminho que ainda não existem, e não reclama se a pasta já existir.', en: 'parents: also creates the missing folders along the path, and does not complain if the folder already exists.' } },
      ],
      examples: [
        { code: 'mkdir fotos', meaning: { pt: 'Cria a pasta `fotos` dentro da pasta atual.', en: 'Creates `fotos` inside the current folder.' } },
        { code: 'mkdir -p a/b/c', meaning: { pt: 'Cria `a`, `a/b` e `a/b/c` de uma vez.', en: 'Creates `a`, `a/b` and `a/b/c` in one go.' } },
      ],
    },
    {
      name: 'echo',
      gloss: { pt: 'em inglês, "eco"' },
      summary: { pt: 'Repete na tela o texto que você passar, como um eco.', en: 'Prints back the text you give it, like an echo.' },
      examples: [{ code: 'echo "Oi"', meaning: { pt: 'Mostra `Oi`. As aspas mantêm o texto junto, com espaços e vírgulas.', en: 'Prints `Oi`. The quotes keep the text together, spaces and commas included.' } }],
    },
    {
      name: '>',
      gloss: { pt: 'redirecionamento (em inglês, redirect)', en: 'redirect' },
      summary: {
        pt: 'Manda a saída de um comando para um arquivo em vez da tela. Cria o arquivo, ou **apaga o conteúdo** se ele já existir. Use `>>` para acrescentar no final.',
        en: 'Sends a command\'s output to a file instead of the screen. Creates the file, or **erases its contents** if it already exists. Use `>>` to append to the end.',
      },
      examples: [
        { code: 'echo "Oi" > nota.txt', meaning: { pt: 'Cria `nota.txt` contendo `Oi`.', en: 'Creates `nota.txt` containing `Oi`.' } },
        { code: 'echo "mais" >> nota.txt', meaning: { pt: 'Acrescenta uma linha sem apagar a anterior.', en: 'Adds a line without erasing the previous one.' } },
      ],
    },
    {
      name: 'cat',
      shortFor: 'concatenate',
      gloss: { pt: 'concatenar, juntar' },
      summary: { pt: 'Mostra o conteúdo de arquivos. O nome vem de juntar (concatenar) vários arquivos em sequência.', en: 'Prints the contents of files. The name comes from joining (concatenating) several files in sequence.' },
      examples: [{ code: 'cat nota.txt', meaning: { pt: 'Mostra o que está escrito em `nota.txt`.', en: 'Prints what is written in `nota.txt`.' } }],
    },
    {
      name: 'cp',
      shortFor: 'copy',
      gloss: { pt: 'copiar' },
      summary: { pt: 'Copia arquivos: `cp origem destino`.', en: 'Copies files: `cp source destination`.' },
      options: [{ flag: '-r', meaning: { pt: '*recursive*: copia pastas inteiras, com tudo dentro.', en: 'recursive: copies whole folders, with everything inside.' } }],
      examples: [{ code: 'cp nota.txt nota-backup.txt', meaning: { pt: 'Cria uma cópia com outro nome.', en: 'Makes a copy with another name.' } }],
    },
  ],
  tasks: [
    {
      text: { pt: 'Crie a pasta `~/projetos/site`.', en: 'Create the folder `~/projetos/site`.' },
      detail: {
        pt: 'A pasta `projetos` ainda não existe, então é preciso criar as duas: `projetos` e, dentro dela, `site`. Dá para fazer com dois `mkdir` ou com um só, usando a opção certa. Confira com `ls ~/projetos`.',
        en: 'The `projetos` folder does not exist yet, so you need to create both: `projetos` and, inside it, `site`. You can use two `mkdir` commands, or one with the right option. Check with `ls ~/projetos`.',
      },
    },
    {
      text: { pt: 'Dentro dela, crie o arquivo `index.html` com o texto `Ola, Linux`.', en: 'Inside it, create the file `index.html` containing the text `Ola, Linux`.' },
      detail: {
        pt: 'Você não precisa de um editor: o `echo` com o `>` escreve o texto direto num arquivo novo. Escreva sem acento, exatamente como está. Confira com `cat`.',
        en: 'You do not need an editor: `echo` with `>` writes the text straight into a new file. Type it exactly as shown. Check it with `cat`.',
      },
    },
    {
      text: { pt: 'Faça uma cópia desse arquivo chamada `copia.html`, na mesma pasta.', en: 'Make a copy of that file named `copia.html`, in the same folder.' },
      detail: {
        pt: 'No fim, `ls -l ~/projetos/site` deve mostrar os dois arquivos com o mesmo tamanho.',
        en: 'In the end, `ls -l ~/projetos/site` should show both files with the same size.',
      },
    },
  ],
  hints: [
    { pt: 'Para criar as duas pastas de uma vez: `mkdir -p ~/projetos/site`.', en: 'To create both folders at once: `mkdir -p ~/projetos/site`.' },
    { pt: 'Entre na pasta com `cd ~/projetos/site`. Assim os próximos comandos podem usar só o nome dos arquivos.', en: 'Move into the folder with `cd ~/projetos/site`. Then the next commands can use just the file names.' },
    { pt: 'Erro "No such file or directory" quase sempre é um nome ou caminho digitado errado. Use Tab para completar.', en: 'A "No such file or directory" error is almost always a mistyped name or path. Use Tab to complete.' },
  ],
  solution: [
    { code: 'mkdir -p ~/projetos/site', meaning: { pt: 'Cria `projetos` e `site` de uma vez.', en: 'Creates `projetos` and `site` at once.' } },
    { code: 'cd ~/projetos/site', meaning: { pt: 'Entra na pasta nova.', en: 'Moves into the new folder.' } },
    { code: 'echo "Ola, Linux" > index.html', meaning: { pt: 'Escreve o texto num arquivo novo.', en: 'Writes the text into a new file.' } },
    { code: 'cp index.html copia.html', meaning: { pt: 'Copia o arquivo.', en: 'Copies the file.' } },
    { code: 'ls -l', meaning: { pt: 'Confere: os dois arquivos, com o mesmo tamanho.', en: 'Checks: both files, with the same size.' } },
  ],
  setup: [{ script: 'rm -rf ~/projetos' }],
  checks: [
    { label: { pt: 'A pasta ~/projetos/site existe', en: 'The folder ~/projetos/site exists' }, script: 'test -d ~/projetos/site' },
    { label: { pt: 'index.html contém "Ola, Linux"', en: 'index.html contains "Ola, Linux"' }, script: 'grep -q "Ola, Linux" ~/projetos/site/index.html' },
    { label: { pt: 'copia.html é igual ao index.html', en: 'copia.html is the same as index.html' }, script: 'cmp -s ~/projetos/site/index.html ~/projetos/site/copia.html' },
  ],
}
