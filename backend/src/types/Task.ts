import type {User, Project} from "./index.ts"

export interface Task {
    id: number,
    title: string,
    description: string | null,
    status: string,
    project?: Project | null,
    project_id: number,
    assignee?: User | null,
    assignee_id: number | null,
    deadline: Date
}

export type TaskWithRelations = Task & {project: Project | null, assignee: User | null}

export type CreateTask = Omit<Task, 'id' | 'project' | 'assignee' | 'assignee_id' | "status">