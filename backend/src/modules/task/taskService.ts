import type {Task, TaskWithRelations, CreateTask} from "../../types/index.ts"
import {prisma} from "../../../prisma/prisma.config.ts"

type UpdateTask = Partial<Omit<Task, "id" | "project" | "assignee" | "assigneeId" | "projectId" | "status">>

export class TaskService {
    async createTask(data: CreateTask): Promise<Task> {
        return prisma.task.create({
            data: {
                title: data.title,
                description: data.description,
                deadline: data.deadline,
                project: {
                    connect: {id: data.project_id}
                }
            }
        })
    }

    async getTaskById(id: number): Promise<TaskWithRelations | null> {
        return prisma.task.findUnique({
            where: {id: id},
            include: { assignee: true, project: true }
        })
    }

    async updateTask(id: number,data: UpdateTask): Promise<TaskWithRelations> {
        return prisma.task.update({
            where: {id: id},
            data,
            include: { assignee: true, project: true }
        })
    }

    async deleteTask(id: number): Promise<Task> {
        return prisma.task.delete({
            where: {id: id}
        })
    }

    async changeStatus(id: number, status: "in progress" | "done"): Promise<TaskWithRelations> {
        return prisma.task.update({
            where: {id: id},
            data: {
                status: status
            },
            include: { assignee: true, project: true }
        })
    }

    async setAssignee(taskId: number, userId: number | null): Promise<TaskWithRelations> {
        return prisma.task.update({
            where: {id: taskId},
            data: {
                assignee: userId
                ? {connect: {id: userId}}
                : {disconnect: true}
            },
            include: { assignee: true, project: true }
        })
    }
}