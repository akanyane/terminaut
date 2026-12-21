import { files } from './01-files.ts'
import { permissions } from './02-permissions.ts'
import { users } from './03-users.ts'
import { processes } from './04-processes.ts'
import { pipes } from './05-pipes.ts'
import { packages } from './06-packages.ts'

export type * from './types.ts'

export const LESSONS = [files, permissions, users, processes, pipes, packages]
