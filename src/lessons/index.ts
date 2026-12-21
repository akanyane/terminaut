import { arquivos } from './01-arquivos.ts'
import { permissoes } from './02-permissoes.ts'
import { usuarios } from './03-usuarios.ts'
import { processos } from './04-processos.ts'
import { pipes } from './05-pipes.ts'
import { pacotes } from './06-pacotes.ts'

export type * from './types.ts'

export const LESSONS = [arquivos, permissoes, usuarios, processos, pipes, pacotes]
