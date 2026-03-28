import type {User, CreateUser, UserWithRelations, Project} from "../../types/index.ts"
import {prisma} from "../../../prisma/prisma.config.ts"

type UpdateUser = Partial<Omit<User, "id" | "projects" | "tasks">>

export class UserService {
    async createUser(data: CreateUser): Promise<User> {
        return prisma.user.create({
            data: {
                login: data.login,
                email: data.email,
                password_hash: data.password_hash,
                name: data.name
            }
        })
    }

    async getUserById(id: number): Promise<UserWithRelations | null> {
        return prisma.user.findUnique({
            where: {id: id},
            include: {projects: true, tasks: true}
        })
    }

    async getAllUsers(): Promise<UserWithRelations[]> {
        return prisma.user.findMany({
            include: {projects: true, tasks: true}
        })
    }

    async updateUser(userId: number, data: UpdateUser): Promise<UserWithRelations> {
        return prisma.user.update({
            where: {id: userId},
            data,
            include: {projects: true, tasks: true}
        })
    }

    async deleteUser(userId: number): Promise<User> {
        return prisma.user.delete({
            where: {id: userId}
        })
    }

    async getUserProjects(id: number): Promise<Project[] | null> {
        const user = await this.getUserById(id)
        return user!.projects
    }
}