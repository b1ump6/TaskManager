import type { User, Task } from "./index.ts"

export interface Project {
    id: number,
    title: string,
    description: string,
    members?: User[],
    tasks?: Task[]
}

export type ProjectWithRelations = Project & {members: User[], tasks: Task[]}

export type CreateProject = Omit<Project, 'id'>