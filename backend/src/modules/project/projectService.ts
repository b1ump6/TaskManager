import type {Project, ProjectWithRelations, CreateProject, User, Task} from "../../types/index.ts"
import {prisma} from "../../../prisma/prisma.config.ts"

type UpdateProject = Partial<Omit<Project, "id" | "members" | "tasks">>

export class ProjectService {
    async createProject(data: CreateProject): Promise<Project> {
        return prisma.project.create({
            data: {
                title: data.title,
                description: data.description
            }
        })
    }

    async getProjectById(id: number): Promise<ProjectWithRelations | null> {
        return prisma.project.findUnique({
            where: {id: id},
            include: {members: true, tasks: true}
        })
    }

    async getAllProjects(): Promise<Project[]> {
        return prisma.project.findMany({
            include: {members: true, tasks: true}
        })
    }

    async updateProject(id: number, data: UpdateProject): Promise<ProjectWithRelations> {
        return prisma.project.update({
            where: {id: id},
            data,
            include: {members: true, tasks: true}
        })
    }

    async deleteProject(id: number): Promise<Project> {
        return prisma.project.delete({
            where: {id: id}
        })
    }

    async addMember(userId: number, projectId: number): Promise<ProjectWithRelations> {
        return prisma.project.update({
            where: {id: projectId},
            data: {
                members: {
                    connect: {id: userId}
                }
            },
            include: {members: true, tasks: true}
        })
    }

    async deleteMember(userId: number, projectId: number): Promise<ProjectWithRelations> {
        return prisma.project.update({
            where: {id: projectId},
            data: {
                members: {
                    disconnect: {id: userId}
                }
            },
            include: {members: true, tasks: true}
        })
    }

    async getMembers(id: number): Promise<User[] | null> {
        const project = await this.getProjectById(id)
        return project!.members
    }

    async addTask(taskId: number, projectId: number): Promise<ProjectWithRelations> {
    return prisma.project.update({
        where: {id: projectId},
        data: {
            tasks: {
                connect: {id: taskId}
            }
        },
        include: {members: true, tasks: true}
    })
    }

    async deleteTask(taskId: number, projectId: number): Promise<ProjectWithRelations> {
        const deleteTasks = await prisma.task.deleteMany({
            where: {
                id: taskId,
                project_id: projectId
            }
        })
        
        return prisma.project.findUniqueOrThrow({
            where: {id: projectId},
            include: {members: true, tasks: true}
        })
    }

    async getTasks(id: number): Promise<Task[] | null> {
        const project = await this.getProjectById(id)
        return project!.tasks
    }

}