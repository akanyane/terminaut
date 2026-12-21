import type { Lesson } from './types.ts'

export const permissoes: Lesson = {
  id: 'permissoes',
  title: { pt: 'Permissões', en: 'Permissions' },
  goal: {
    pt: 'Ler as permissões de um arquivo, mudá-las com números ou letras e rodar um script.',
    en: 'Read a file\'s permissions, change them with numbers or letters, and run a script.',
  },
  intro: [
    {
      pt: 'O Linux foi feito para várias pessoas usarem a mesma máquina. Por isso todo arquivo tem um dono, um grupo e permissões que dizem quem pode fazer o quê com ele.',
      en: 'Linux was built for many people sharing one machine. That is why every file has an owner, a group and permissions that say who can do what with it.',
    },
    {
      pt: 'Existem três permissões: `r` (*read*, ler), `w` (*write*, escrever) e `x` (*execute*, executar). Elas são dadas a três públicos: o dono (*user*), o grupo (*group*) e os outros (*others*).',
      en: 'There are three permissions: `r` (read), `w` (write) and `x` (execute). They are given to three audiences: the owner (user), the group and everyone else (others).',
    },
    {
      pt: 'No `ls -l`, a primeira coluna mostra isso. Em `-rw-r--r--`, o primeiro caractere é o tipo (`-` arquivo, `d` pasta), e depois vêm três blocos de três: dono `rw-`, grupo `r--`, outros `r--`.',
      en: 'In `ls -l`, the first column shows this. In `-rw-r--r--`, the first character is the type (`-` file, `d` folder), followed by three blocks of three: owner `rw-`, group `r--`, others `r--`.',
    },
    {
      pt: 'Também dá para escrever as permissões em números: `r` vale 4, `w` vale 2 e `x` vale 1. Some os valores de cada bloco: `rw-` é 4+2 = 6, `r--` é 4. Então `-rw-r--r--` é `644`, e `-rw-------` é `600`.',
      en: 'Permissions can also be written as numbers: `r` is 4, `w` is 2 and `x` is 1. Add up each block: `rw-` is 4+2 = 6, `r--` is 4. So `-rw-r--r--` is `644`, and `-rw-------` is `600`.',
    },
  ],
  commands: [
    {
      name: 'ls -l',
      shortFor: 'list, long format',
      gloss: { pt: 'listar, formato longo' },
      summary: { pt: 'Mostra as permissões, o dono e o grupo de cada arquivo.', en: 'Shows each file\'s permissions, owner and group.' },
      examples: [{ code: 'ls -l ~/cofre', meaning: { pt: 'Mostra os detalhes dos arquivos do cofre.', en: 'Shows the details of the files in the vault.' } }],
    },
    {
      name: 'chmod',
      shortFor: 'change mode',
      gloss: { pt: 'mudar o modo, ou seja, as permissões' },
      summary: { pt: 'Muda as permissões de um arquivo. "Mode" é o nome técnico do conjunto de permissões.', en: 'Changes a file\'s permissions. "Mode" is the technical name for the set of permissions.' },
      options: [
        { flag: '600', meaning: { pt: 'Forma numérica: define tudo de uma vez (dono 6 = `rw`, grupo 0, outros 0).', en: 'Numeric form: sets everything at once (owner 6 = `rw`, group 0, others 0).' } },
        { flag: '+x', meaning: { pt: 'Forma com letras: adiciona (`+`) ou tira (`-`) uma permissão, sem mexer nas outras.', en: 'Letter form: adds (`+`) or removes (`-`) one permission, leaving the rest alone.' } },
        { flag: 'u+x', meaning: { pt: 'Só para o dono. Use `u` (dono), `g` (grupo), `o` (outros) ou `a` (todos).', en: 'Only for the owner. Use `u` (user), `g` (group), `o` (others) or `a` (all).' } },
      ],
      examples: [
        { code: 'chmod 644 nota.txt', meaning: { pt: 'Dono lê e escreve; os outros só leem.', en: 'Owner reads and writes; everyone else only reads.' } },
        { code: 'chmod o-r nota.txt', meaning: { pt: 'Tira a leitura dos outros.', en: 'Removes read access for others.' } },
      ],
    },
    {
      name: 'stat',
      shortFor: 'status',
      gloss: { pt: 'situação' },
      summary: { pt: 'Mostra tudo sobre um arquivo, inclusive as permissões em número.', en: 'Shows everything about a file, including its permissions as a number.' },
      examples: [{ code: 'stat -c %a nota.txt', meaning: { pt: 'Mostra só o número das permissões, como `644`.', en: 'Prints just the permission number, like `644`.' } }],
    },
    {
      name: './',
      gloss: { pt: '"aqui": a pasta atual', en: '"here": the current folder' },
      summary: {
        pt: 'Para rodar um programa que está na pasta atual, escreva `./` antes do nome. O shell só procura programas em algumas pastas do sistema, e a atual não é uma delas, por segurança.',
        en: 'To run a program in the current folder, put `./` before its name. The shell only looks for programs in a few system folders, and the current one is not one of them, for safety.',
      },
      examples: [{ code: './backup.sh', meaning: { pt: 'Roda o script `backup.sh` desta pasta. Ele precisa ter a permissão `x`.', en: 'Runs `backup.sh` from this folder. It needs the `x` permission.' } }],
    },
  ],
  tasks: [
    {
      text: { pt: 'Deixe `~/cofre/segredo.txt` legível e editável só por você (permissão `600`).', en: 'Make `~/cofre/segredo.txt` readable and writable only by you (permission `600`).' },
      detail: {
        pt: 'Hoje ele está como `644`: qualquer usuário da máquina consegue ler a senha. Rode `ls -l ~/cofre` antes e depois para ver a diferença na primeira coluna.',
        en: 'Right now it is `644`: any user on the machine can read the password. Run `ls -l ~/cofre` before and after to see the first column change.',
      },
    },
    {
      text: { pt: 'Torne `~/cofre/backup.sh` executável.', en: 'Make `~/cofre/backup.sh` executable.' },
      detail: {
        pt: 'Um script é só um arquivo de texto com comandos. Sem a permissão `x`, o sistema recusa rodá-lo com "Permission denied". Pode olhar o conteúdo dele com `cat` antes.',
        en: 'A script is just a text file with commands. Without the `x` permission the system refuses to run it with "Permission denied". You can look at it with `cat` first.',
      },
    },
    {
      text: { pt: 'Execute o script. Ele vai criar o arquivo `~/cofre/backup.log`.', en: 'Run the script. It will create `~/cofre/backup.log`.' },
      detail: {
        pt: 'Confira com `cat ~/cofre/backup.log`: deve aparecer "backup feito em" seguido da data.',
        en: 'Check with `cat ~/cofre/backup.log`: it should say "backup feito em" ("backup done at") followed by the date.',
      },
    },
  ],
  hints: [
    { pt: 'Entre na pasta primeiro: `cd ~/cofre`.', en: 'Move into the folder first: `cd ~/cofre`.' },
    { pt: 'Para o `600`, some só leitura e escrita para o dono: 4 + 2 = 6. Grupo e outros ficam com 0.', en: 'For `600`, add read and write for the owner only: 4 + 2 = 6. Group and others get 0.' },
    { pt: 'Se aparecer "Permission denied" ao rodar o script, ele ainda não tem o `x`.', en: 'If you get "Permission denied" when running the script, it does not have `x` yet.' },
  ],
  solution: [
    { code: 'cd ~/cofre', meaning: { pt: 'Entra no cofre.', en: 'Moves into the vault.' } },
    { code: 'ls -l', meaning: { pt: 'Vê as permissões atuais: os dois arquivos estão `-rw-r--r--`.', en: 'Looks at the current permissions: both files are `-rw-r--r--`.' } },
    { code: 'chmod 600 segredo.txt', meaning: { pt: 'Só o dono lê e escreve.', en: 'Only the owner reads and writes.' } },
    { code: 'chmod +x backup.sh', meaning: { pt: 'Adiciona a permissão de execução.', en: 'Adds the execute permission.' } },
    { code: './backup.sh', meaning: { pt: 'Roda o script da pasta atual.', en: 'Runs the script from the current folder.' } },
    { code: 'cat backup.log', meaning: { pt: 'Confere o resultado.', en: 'Checks the result.' } },
  ],
  setup: [
    {
      script: [
        'rm -rf ~/cofre && mkdir ~/cofre',
        "echo 'senha=1234' > ~/cofre/segredo.txt && chmod 644 ~/cofre/segredo.txt",
        'printf \'#!/bin/sh\\necho "backup feito em $(date)" > ~/cofre/backup.log\\n\' > ~/cofre/backup.sh',
        'chmod 644 ~/cofre/backup.sh',
      ].join('\n'),
    },
  ],
  checks: [
    { label: { pt: 'segredo.txt tem permissão 600', en: 'segredo.txt has permission 600' }, script: 'test "$(stat -c %a ~/cofre/segredo.txt)" = 600' },
    { label: { pt: 'backup.sh é executável', en: 'backup.sh is executable' }, script: 'test -x ~/cofre/backup.sh' },
    { label: { pt: 'O backup foi feito', en: 'The backup was made' }, script: 'grep -q "backup feito" ~/cofre/backup.log' },
  ],
}
