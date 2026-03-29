import type {Project, Task} from "./index.ts"

export interface User {
    id: number,
    login: string,
    email: string,
    password_hash: string,
    name: string,
    projects?: Project[],
    tasks?: Task[]
}

export type UserWithRelations = User & {projects: Project[], tasks: Task[]}

export type CreateUser = Omit<User, 'id'>