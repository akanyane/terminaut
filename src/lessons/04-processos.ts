import type { Lesson } from './types.ts'

export const processos: Lesson = {
  id: 'processos',
  title: { pt: 'Processos', en: 'Processes' },
  goal: {
    pt: 'Listar os programas em execução, achar o PID de um deles e encerrá-lo com um sinal.',
    en: 'List running programs, find the PID of one of them and stop it with a signal.',
  },
  intro: [
    {
      pt: 'Cada programa em execução é um **processo**. O Linux dá a cada um o seu número, o **PID** (*process ID*), e é por esse número que você se refere a ele.',
      en: 'Every running program is a **process**. Linux gives each one a number, the **PID** (process ID), and that number is how you refer to it.',
    },
    {
      pt: 'Para parar um processo, você manda um **sinal** com o `kill`. Apesar do nome ("matar"), o sinal padrão (`TERM`, de *terminate*) é um pedido educado para o programa encerrar. Se ele não obedecer, existe o `KILL` (`-9`), que o sistema aplica à força.',
      en: 'To stop a process, you send it a **signal** with `kill`. Despite the name, the default signal (`TERM`, for terminate) is a polite request to exit. If the program does not obey, there is `KILL` (`-9`), which the system enforces.',
    },
    {
      pt: 'A situação: alguém deixou rodando nesta máquina um processo suspeito chamado `minerador`. Encontre e encerre.',
      en: 'The situation: someone left a suspicious process called `minerador` ("miner") running on this machine. Find it and stop it.',
    },
  ],
  commands: [
    {
      name: 'ps',
      shortFor: 'process status',
      gloss: { pt: 'situação dos processos' },
      summary: { pt: 'Lista processos. Sem opções, mostra só os do terminal atual.', en: 'Lists processes. With no options, only the ones in the current terminal.' },
      options: [
        { flag: 'a', meaning: { pt: '*all*: processos de todos os usuários.', en: 'all: processes of every user.' } },
        { flag: 'u', meaning: { pt: '*user*: formato com o dono, uso de CPU e memória.', en: 'user: a format with owner, CPU and memory usage.' } },
        { flag: 'x', meaning: { pt: 'Inclui processos sem terminal, como serviços em segundo plano.', en: 'Includes processes with no terminal, such as background services.' } },
      ],
      examples: [{ code: 'ps aux', meaning: { pt: 'Lista tudo. Repare: essas opções vêm sem o `-`, um estilo antigo que o `ps` mantém. A segunda coluna é o PID.', en: 'Lists everything. Note these options have no `-`, an old style `ps` keeps. The second column is the PID.' } }],
    },
    {
      name: '|',
      gloss: { pt: 'pipe: em inglês, "cano"', en: 'pipe' },
      summary: { pt: 'Liga dois comandos: a saída do primeiro vira a entrada do segundo. É o "cano" por onde o texto passa.', en: 'Connects two commands: the output of the first becomes the input of the second. It is the "pipe" the text flows through.' },
      examples: [{ code: 'ps aux | grep bash', meaning: { pt: 'Lista os processos e mostra só as linhas com "bash".', en: 'Lists processes and keeps only the lines with "bash".' } }],
    },
    {
      name: 'grep',
      shortFor: 'global regular expression print',
      gloss: { pt: 'buscar um padrão no texto todo e mostrar' },
      summary: { pt: 'Filtra texto: mostra só as linhas que contêm um padrão.', en: 'Filters text: shows only the lines that contain a pattern.' },
      examples: [{ code: 'grep erro log.txt', meaning: { pt: 'Mostra as linhas de `log.txt` que têm "erro".', en: 'Shows the lines of `log.txt` containing "erro".' } }],
    },
    {
      name: 'pgrep',
      shortFor: 'process grep',
      gloss: { pt: 'grep de processos' },
      summary: { pt: 'Procura processos pelo nome e mostra só os PIDs. Mais direto que `ps | grep`.', en: 'Finds processes by name and prints only their PIDs. More direct than `ps | grep`.' },
      examples: [{ code: 'pgrep bash', meaning: { pt: 'Mostra os PIDs dos processos chamados bash.', en: 'Prints the PIDs of processes named bash.' } }],
    },
    {
      name: 'kill',
      gloss: { pt: 'em inglês, "matar"' },
      summary: { pt: 'Manda um sinal para um processo, pelo PID. O padrão é `TERM`, que pede para ele encerrar.', en: 'Sends a signal to a process, by PID. The default is `TERM`, which asks it to exit.' },
      options: [{ flag: '-9', meaning: { pt: 'Sinal `KILL`: encerra à força, sem chance de o programa salvar nada. Use só se o normal não funcionar.', en: '`KILL` signal: stops it by force, with no chance to save anything. Use it only if the normal one fails.' } }],
      examples: [{ code: 'kill 1234', meaning: { pt: 'Pede para o processo 1234 encerrar.', en: 'Asks process 1234 to exit.' } }],
    },
    {
      name: '$( )',
      gloss: { pt: 'substituição de comando', en: 'command substitution' },
      summary: { pt: 'Roda o comando de dentro e coloca a saída dele no lugar. Serve para usar o resultado de um comando em outro.', en: 'Runs the inner command and puts its output in its place. Useful to feed one command\'s result into another.' },
      examples: [{ code: 'kill $(cat ~/pid.txt)', meaning: { pt: 'Lê o PID do arquivo e passa para o `kill`.', en: 'Reads the PID from the file and hands it to `kill`.' } }],
    },
  ],
  tasks: [
    {
      text: { pt: 'Descubra o PID do processo `minerador` e salve só o número em `~/pid.txt`.', en: 'Find the PID of the `minerador` process and save just the number in `~/pid.txt`.' },
      detail: {
        pt: 'Primeiro, olhe a lista com `ps aux` e ache a linha do minerador. Depois, pegue só o número e mande para o arquivo com `>`, que você viu na lição 1. Confira com `cat ~/pid.txt`: deve ter só o número, nada mais.',
        en: 'First look at the list with `ps aux` and find the miner\'s line. Then get just the number and send it to the file with `>`, from lesson 1. Check with `cat ~/pid.txt`: it should hold only the number.',
      },
    },
    {
      text: { pt: 'Encerre o processo.', en: 'Stop the process.' },
      detail: {
        pt: 'Depois, `pgrep minerador` não deve mostrar nada. Ele é do seu usuário, então não precisa de `sudo`.',
        en: 'Afterwards, `pgrep minerador` should print nothing. It belongs to your user, so you do not need `sudo`.',
      },
    },
  ],
  hints: [
    { pt: '`ps aux | grep minerador` mostra a linha do processo. O PID é a segunda coluna.', en: '`ps aux | grep minerador` shows the process line. The PID is the second column.' },
    { pt: 'O `grep` costuma aparecer na própria lista, porque ele também é um processo. Ignore essa linha.', en: 'The `grep` itself usually shows up in the list, since it is a process too. Ignore that line.' },
    { pt: '`pgrep minerador > ~/pid.txt` salva o PID direto no arquivo.', en: '`pgrep minerador > ~/pid.txt` saves the PID straight into the file.' },
  ],
  solution: [
    { code: 'ps aux | grep minerador', meaning: { pt: 'Encontra o processo. O PID é a segunda coluna.', en: 'Finds the process. The PID is the second column.' } },
    { code: 'pgrep minerador > ~/pid.txt', meaning: { pt: 'Salva só o PID no arquivo.', en: 'Saves just the PID to the file.' } },
    { code: 'cat ~/pid.txt', meaning: { pt: 'Confere o número salvo.', en: 'Checks the saved number.' } },
    { code: 'kill $(cat ~/pid.txt)', meaning: { pt: 'Encerra o processo com esse PID.', en: 'Stops the process with that PID.' } },
    { code: 'ps aux | grep minerador', meaning: { pt: 'Confere: agora só sobra a linha do próprio `grep`.', en: 'Checks: only the `grep` line itself is left.' } },
  ],
  setup: [
    {
      as: 'root',
      script: [
        'pkill -x minerador; rm -f /home/user/pid.txt',
        "printf '#!/bin/sh\\nwhile true; do sleep 5; done\\n' > /usr/local/bin/minerador",
        'chmod 755 /usr/local/bin/minerador',
      ].join('\n'),
    },
    { script: 'setsid -f minerador >/dev/null 2>&1 </dev/null' },
    { as: 'root', script: 'sleep 0.3; pgrep -x minerador > /root/minerador.pid' },
  ],
  checks: [
    {
      as: 'root',
      label: { pt: 'pid.txt tem o PID certo', en: 'pid.txt has the right PID' },
      script: 'test "$(tr -d " \\n" < /home/user/pid.txt)" = "$(cat /root/minerador.pid)"',
    },
    { label: { pt: 'O minerador foi encerrado', en: 'The miner was stopped' }, script: '! pgrep -x minerador' },
  ],
}
