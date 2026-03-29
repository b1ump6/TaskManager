import { ProjectService } from "../modules/project/projectService.ts"
import { TaskService } from "../modules/task/taskService.ts"
import { UserService } from "../modules/auth/userService.ts"

var projectId: number
var userId: number
var taskId: number

describe("Project Service", () => {
    const projectService = new ProjectService()
    const userService = new UserService()
    const taskService = new TaskService()

    it("create project", async () => {
        const project = await projectService.createProject({
            title: "Test",
            description: "Some description"
        })
        projectId = project.id

        expect(project).toHaveProperty("id")
        expect(project.title).toEqual("Test")
        expect(project.description).toEqual("Some description")
    })
    it("get project by id", async () => {
        const project = await projectService.getProjectById(projectId)

        expect(project!.id).toEqual(projectId)
        expect(project!.title).toEqual("Test")
        expect(project!.description).toEqual("Some description")
    })
    it("get all projects", async () => {
        const projects = await projectService.getAllProjects()

        expect(projects).toBeTruthy()
        expect(projects.length).toBeGreaterThan(0)
        expect(projects[0]).toHaveProperty("id")
        expect(projects[0]).toHaveProperty("title")
        expect(projects[0]).toHaveProperty("description")
    })
    it("update project", async () => {
        const updateProject = await projectService.updateProject(projectId, {
            title: "Real project",
            description: "New description"
        })

        expect(updateProject.id).toEqual(projectId)
        expect(updateProject.title).toEqual("Real project")
        expect(updateProject.description).toEqual("New description")
    })

    it("add member to project", async () => {
        const user = await userService.createUser({
            login: "admin",
            email: "admin@test.com",
            password_hash: "123456",
            name: "Admin"
        })
        userId = user.id
        const project = await projectService.addMember(userId, projectId)

        expect(project.members).toBeTruthy()
        expect(project.members.length).toBeGreaterThan(0)
        expect(project.members[0]).toHaveProperty("id")
        expect(project.members[0]).toHaveProperty("login")
        expect(project.members[0]).toHaveProperty("email")
        expect(project.members[0]).toHaveProperty("password_hash")
        expect(project.members[0]).toHaveProperty("name")
    })
    it("get project members", async () => {
        const members = await projectService.getMembers(projectId)

        expect(members).toBeTruthy()
        expect(members!.length).toBeGreaterThan(0)
        expect(members![0]).toHaveProperty("id")
        expect(members![0]).toHaveProperty("login")
        expect(members![0]).toHaveProperty("email")
        expect(members![0]).toHaveProperty("password_hash")
        expect(members![0]).toHaveProperty("name")
    })
    it("delete member from project", async () => {
        const project = await projectService.deleteMember(userId, projectId)

        expect(project.members).toBeTruthy()
        expect(project.members.some(member => member.id === userId)).toBe(false);

        const user = await userService.deleteUser(userId)
    })
    it("add task in project", async () => {
        const task = await taskService.createTask({
            title: "Test",
            description: "Description",
            project_id: projectId,
            deadline: new Date("2026-04-22")
        })
        taskId = task.id
        const project = await projectService.addTask(taskId, projectId)

        expect(project.tasks).toBeTruthy()
        expect(project.tasks.length).toBeGreaterThan(0)
        expect(project.tasks[0]).toHaveProperty("id")
        expect(project.tasks[0]).toHaveProperty("title")
        expect(project.tasks[0]).toHaveProperty("description")
        expect(project.tasks[0]).toHaveProperty("status")
        expect(project.tasks[0]).toHaveProperty("project_id")
        expect(project.tasks[0]).toHaveProperty("deadline")
    })
    it("get project tasks", async () => {
        const tasks = await projectService.getTasks(projectId)

        expect(tasks).toBeTruthy()
        expect(tasks!.length).toBeGreaterThan(0)
        expect(tasks![0]).toHaveProperty("id")
        expect(tasks![0]).toHaveProperty("title")
        expect(tasks![0]).toHaveProperty("description")
        expect(tasks![0]).toHaveProperty("status")
        expect(tasks![0]).toHaveProperty("project_id")
        expect(tasks![0]).toHaveProperty("deadline")
    })
    it("delete task from project", async () => {
        const project = await projectService.deleteTask(taskId, projectId)

        expect(project.tasks).toBeTruthy()
        expect(project.tasks.some(task => task.id === taskId)).toBe(false);
    })
    it("delete project", async () => {
        const deleteProject = await projectService.deleteProject(projectId)

        expect(deleteProject.id).toEqual(projectId)
        expect(deleteProject.title).toEqual("Real project")
        expect(deleteProject.description).toEqual("New description")
    })
})