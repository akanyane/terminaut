import type { Lesson } from './types.ts'

export const usuarios: Lesson = {
  id: 'usuarios',
  title: { pt: 'Usuários e grupos', en: 'Users and groups' },
  goal: {
    pt: 'Agir como administrador com `sudo`, criar usuários e grupos e colocar um usuário num grupo.',
    en: 'Act as administrator with `sudo`, create users and groups, and add a user to a group.',
  },
  intro: [
    {
      pt: 'Cada pessoa (e cada serviço, como um servidor web) tem um usuário próprio no Linux. Grupos juntam usuários para dar a mesma permissão a todos de uma vez: é mais fácil liberar uma pasta para o grupo `devs` do que para cada pessoa.',
      en: 'Each person (and each service, such as a web server) has its own Linux user. Groups bundle users so you can grant the same permission to all of them at once: it is easier to open a folder to the `devs` group than to each person.',
    },
    {
      pt: 'O administrador do sistema se chama `root`. No Debian e no Ubuntu você não entra como root: você usa seu usuário comum e coloca `sudo` na frente só dos comandos que precisam de poder de administrador.',
      en: 'The system administrator is called `root`. On Debian and Ubuntu you do not log in as root: you use your normal user and put `sudo` in front of only the commands that need admin power.',
    },
    {
      pt: 'A situação: a Maria entrou no time de desenvolvimento. Ela precisa de uma conta e de acesso ao grupo `devs`.',
      en: 'The situation: Maria just joined the development team. She needs an account and access to the `devs` group.',
    },
  ],
  commands: [
    {
      name: 'sudo',
      shortFor: 'superuser do',
      gloss: { pt: 'faça como superusuário' },
      summary: {
        pt: 'Roda um comando como administrador. Nesta máquina ele não pede senha; num servidor real, pede a sua.',
        en: 'Runs a command as administrator. On this machine it asks for no password; on a real server it asks for yours.',
      },
      examples: [{ code: 'sudo whoami', meaning: { pt: 'Mostra `root`: o comando rodou como administrador.', en: 'Prints `root`: the command ran as administrator.' } }],
    },
    {
      name: 'useradd',
      shortFor: 'user add',
      gloss: { pt: 'adicionar usuário' },
      summary: { pt: 'Cria um usuário.', en: 'Creates a user.' },
      options: [{ flag: '-m', meaning: { pt: '*make home*: cria também a pasta pessoal em `/home/NOME`. Sem ela, o usuário fica sem pasta.', en: 'make home: also creates the home folder at `/home/NAME`. Without it, the user has no folder.' } }],
      examples: [{ code: 'sudo useradd -m joao', meaning: { pt: 'Cria o usuário `joao` com `/home/joao`.', en: 'Creates the user `joao` with `/home/joao`.' } }],
    },
    {
      name: 'groupadd',
      shortFor: 'group add',
      gloss: { pt: 'adicionar grupo' },
      summary: { pt: 'Cria um grupo.', en: 'Creates a group.' },
      examples: [{ code: 'sudo groupadd suporte', meaning: { pt: 'Cria o grupo `suporte`.', en: 'Creates the group `suporte`.' } }],
    },
    {
      name: 'usermod',
      shortFor: 'user modify',
      gloss: { pt: 'modificar usuário' },
      summary: { pt: 'Altera um usuário que já existe.', en: 'Changes an existing user.' },
      options: [
        { flag: '-G', meaning: { pt: '*groups*: define os grupos extras do usuário.', en: 'groups: sets the user\'s extra groups.' } },
        { flag: '-a', meaning: { pt: '*append*: junto com `-G`, **acrescenta** o grupo. Sem o `-a`, o usuário sai de todos os outros grupos!', en: 'append: with `-G`, **adds** the group. Without `-a`, the user is removed from every other group!' } },
      ],
      examples: [{ code: 'sudo usermod -aG suporte joao', meaning: { pt: 'Coloca o `joao` no grupo `suporte`, sem tirá-lo dos outros.', en: 'Adds `joao` to `suporte`, keeping his other groups.' } }],
    },
    {
      name: 'id',
      shortFor: 'identity',
      gloss: { pt: 'identidade' },
      summary: { pt: 'Mostra o número de um usuário (uid) e os grupos dele.', en: 'Shows a user\'s number (uid) and groups.' },
      examples: [
        { code: 'id', meaning: { pt: 'Mostra você mesmo.', en: 'Shows yourself.' } },
        { code: 'id joao', meaning: { pt: 'Mostra outro usuário. Se ele não existir, diz "no such user".', en: 'Shows another user. If it does not exist, it says "no such user".' } },
      ],
    },
    {
      name: 'getent',
      shortFor: 'get entries',
      gloss: { pt: 'obter registros' },
      summary: { pt: 'Consulta as listas do sistema, como a de usuários (`passwd`) e a de grupos (`group`).', en: 'Looks up system lists, such as users (`passwd`) and groups (`group`).' },
      examples: [{ code: 'getent group suporte', meaning: { pt: 'Mostra o grupo e, no fim da linha, quem faz parte dele.', en: 'Shows the group and, at the end of the line, who is in it.' } }],
    },
  ],
  tasks: [
    {
      text: { pt: 'Crie o usuário `maria`, com pasta pessoal em `/home/maria`.', en: 'Create the user `maria`, with a home folder at `/home/maria`.' },
      detail: {
        pt: 'Criar usuário exige `sudo`. Sem ele, aparece "Permission denied", e é bom ver esse erro uma vez. Confira com `id maria` e `ls /home`.',
        en: 'Creating a user needs `sudo`. Without it you get "Permission denied", and it is worth seeing that error once. Check with `id maria` and `ls /home`.',
      },
    },
    {
      text: { pt: 'Crie o grupo `devs`.', en: 'Create the group `devs`.' },
      detail: { pt: 'Confira com `getent group devs`.', en: 'Check with `getent group devs`.' },
    },
    {
      text: { pt: 'Coloque `maria` no grupo `devs`.', en: 'Add `maria` to the `devs` group.' },
      detail: {
        pt: 'Depois, `id maria` deve listar `devs` entre os grupos dela.',
        en: 'Afterwards, `id maria` should list `devs` among her groups.',
      },
    },
  ],
  hints: [
    { pt: 'Os três comandos precisam de `sudo` na frente.', en: 'All three commands need `sudo` in front.' },
    { pt: 'A ordem importa: o grupo precisa existir antes de você colocar alguém nele.', en: 'Order matters: the group must exist before you add anyone to it.' },
    { pt: 'Se errar, a lição pode ser reiniciada. Ela apaga a `maria` e o grupo `devs`.', en: 'If you make a mistake, restart the lesson. It deletes `maria` and the `devs` group.' },
  ],
  solution: [
    { code: 'sudo useradd -m maria', meaning: { pt: 'Cria a Maria com a pasta pessoal.', en: 'Creates Maria with her home folder.' } },
    { code: 'sudo groupadd devs', meaning: { pt: 'Cria o grupo.', en: 'Creates the group.' } },
    { code: 'sudo usermod -aG devs maria', meaning: { pt: 'Acrescenta a Maria ao grupo.', en: 'Adds Maria to the group.' } },
    { code: 'id maria', meaning: { pt: 'Confere: `devs` aparece nos grupos.', en: 'Checks: `devs` shows up among her groups.' } },
  ],
  setup: [{ as: 'root', script: 'userdel -r maria 2>/dev/null; groupdel devs 2>/dev/null; true' }],
  checks: [
    { as: 'root', label: { pt: 'O usuário maria existe', en: 'The user maria exists' }, script: 'id maria' },
    { as: 'root', label: { pt: 'maria tem /home/maria', en: 'maria has /home/maria' }, script: 'test -d /home/maria' },
    { as: 'root', label: { pt: 'O grupo devs existe', en: 'The group devs exists' }, script: 'getent group devs' },
    { as: 'root', label: { pt: 'maria está no grupo devs', en: 'maria is in the devs group' }, script: 'id -nG maria | grep -qw devs' },
  ],
}
