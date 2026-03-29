import { TaskService } from "../modules/task/taskService.ts"
import { ProjectService } from "../modules/project/projectService.ts"
import { UserService } from "../modules/auth/userService.ts"
import { UserScalarFieldEnum } from "../generated/prisma/internal/prismaNamespace.ts"

var taskId: number
var projectId: number
var userId: number

describe("Task Srvice", () => {
    const taskService = new TaskService()
    const projectService = new ProjectService()
    const userService = new UserService()

    it("create task", async () => {
        const project = await projectService.createProject({
            title: "Test",
            description: "Some description"
        })
        projectId = project.id

        const task = await taskService.createTask({
            title: "Title",
            description: "Description",
            project_id: projectId,
            deadline: new Date("2026-04-22")
        })
        taskId = task.id

        expect(task).toHaveProperty("id")
        expect(task.title).toEqual("Title")
        expect(task.description).toEqual("Description")
        expect(task.project_id).toEqual(projectId)
        expect(task.status).toEqual("todo")
        expect(task.deadline).toEqual(new Date("2026-04-22"))
    })
    it("get task by id", async () => {
        const task = await taskService.getTaskById(taskId)

        expect(task!.id).toEqual(taskId)
        expect(task!.title).toEqual("Title")
        expect(task!.description).toEqual("Description")
        expect(task!.project_id).toEqual(projectId)
        expect(task!.status).toEqual("todo")
        expect(task!.deadline).toEqual(new Date("2026-04-22"))
    })
    it("update task (without status and assignee)", async () => {
        const updateTask = await taskService.updateTask(taskId, {
            title: "Title 1",
            description: "New description",
            deadline: new Date("2026-04-24")
        })

        expect(updateTask.id).toEqual(taskId)
        expect(updateTask.title).toEqual("Title 1")
        expect(updateTask.description).toEqual("New description")
        expect(updateTask.project_id).toEqual(projectId)
        expect(updateTask.status).toEqual("todo")
        expect(updateTask.deadline).toEqual(new Date("2026-04-24"))
    })
    it("change task status", async () => {
        const taskInProgress = await taskService.changeStatus(taskId, "in progress")

        expect(taskInProgress.id).toEqual(taskId)
        expect(taskInProgress.title).toEqual("Title 1")
        expect(taskInProgress.description).toEqual("New description")
        expect(taskInProgress.project_id).toEqual(projectId)
        expect(taskInProgress.status).toEqual("in progress")
        expect(taskInProgress.deadline).toEqual(new Date("2026-04-24"))

        const taskDone = await taskService.changeStatus(taskId, "done")

        expect(taskDone.id).toEqual(taskId)
        expect(taskDone.title).toEqual("Title 1")
        expect(taskDone.description).toEqual("New description")
        expect(taskDone.project_id).toEqual(projectId)
        expect(taskDone.status).toEqual("done")
        expect(taskDone.deadline).toEqual(new Date("2026-04-24")) 
    })
    it("set task assignee", async () => {
        const user = await userService.createUser({
            login: "admin",
            email: "admin@test.com",
            password_hash: "123456",
            name: "Admin"
        })
        userId = user.id
        const taskWithAssignee = await taskService.setAssignee(taskId, userId)
        
        expect(taskWithAssignee.assignee_id).toEqual(userId)
        expect(taskWithAssignee.assignee).toHaveProperty("id")
        expect(taskWithAssignee.assignee).toHaveProperty("login")
        expect(taskWithAssignee.assignee).toHaveProperty("email")
        expect(taskWithAssignee.assignee).toHaveProperty("password_hash")
        expect(taskWithAssignee.assignee).toHaveProperty("name")

        const taskWithoutAssignee = await taskService.setAssignee(taskId, null)
        expect(taskWithoutAssignee).toBeTruthy()
        expect(taskWithoutAssignee.assignee).toBeNull()
        expect(taskWithoutAssignee.assignee_id).toBeNull()
    })
    it("delete task", async () => {
        const deleteTask = await taskService.deleteTask(taskId)

        expect(deleteTask.id).toEqual(taskId)
        expect(deleteTask.title).toEqual("Title 1")
        expect(deleteTask.description).toEqual("New description")
        expect(deleteTask.project_id).toEqual(projectId)
        expect(deleteTask.status).toEqual("done")
        expect(deleteTask.deadline).toEqual(new Date("2026-04-24"))

        const deleteProject = await projectService.deleteProject(projectId)
        const deleteUser = await userService.deleteUser(userId)
    })
})