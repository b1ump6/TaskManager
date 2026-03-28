import {UserService} from "../modules/auth/userService.ts"
import {ProjectService} from "../modules/project/projectService.ts"

var userId: number

describe("User Service", () => {
    const userService = new UserService()
    const projectService = new ProjectService()

    it("create user", async () => {
        const user = await userService.createUser({
            login: "admin",
            email: "admin@test.com",
            password_hash: "123456",
            name: "Admin"
        })
        userId = user.id

        expect(user).toHaveProperty("id")
        expect(user.login).toEqual("admin")
        expect(user.email).toEqual("admin@test.com")
        expect(user.password_hash).toEqual("123456")
        expect(user.name).toEqual("Admin")
    })
    it("get user by ID", async () => {
        const user = await userService.getUserById(userId)

        expect(user!.id).toEqual(userId)
        expect(user!.login).toEqual("admin")
        expect(user!.email).toEqual("admin@test.com")
        expect(user!.password_hash).toEqual("123456")
        expect(user!.name).toEqual("Admin")
    })
    it("get all users", async () => {
        const users = await userService.getAllUsers()

        expect(users).toBeTruthy()
        expect(users.length).toBeGreaterThan(0)
        expect(users[0]).toHaveProperty("id")
        expect(users[0]).toHaveProperty("login")
        expect(users[0]).toHaveProperty("email")
        expect(users[0]).toHaveProperty("password_hash")
        expect(users[0]).toHaveProperty("name")
    })
    it("get all user projects", async () => {
        let project1 = await projectService.createProject(
        { title: "Project 1", description: "Description"})
        let project2 = await projectService.createProject(
        {title: "Project 2", description: "Description"})
        project1 = await projectService.addMember(userId, project1.id)
        project2 = await projectService.addMember(userId, project2.id)

        const projects = await userService.getUserProjects(userId)

        expect(projects!.length).toBeGreaterThan(0)
        expect(projects![0]).toHaveProperty("id")
        expect(projects![0]).toHaveProperty("title")
        expect(projects![0]).toHaveProperty("description")
        expect(projects![0]).toHaveProperty("id")
        expect(projects![1]).toHaveProperty("title")
        expect(projects![1]).toHaveProperty("description")

        project1 = await projectService.deleteProject(project1.id)
        project2 = await projectService.deleteProject(project2.id)
    })
    it("update user", async () => {
        const updateUser = await userService.updateUser(userId, {
            password_hash: "112345",
            name: "NewName"
        })

        expect(updateUser.id).toEqual(userId)
        expect(updateUser.login).toEqual("admin")
        expect(updateUser.email).toEqual("admin@test.com")
        expect(updateUser.password_hash).toEqual("112345")
        expect(updateUser.name).toEqual("NewName")
    })
    it("delete user", async () => {
        const deleteUser = await userService.deleteUser(userId)
        expect(deleteUser.id).toEqual(userId)
        expect(deleteUser.login).toEqual("admin")
        expect(deleteUser.email).toEqual("admin@test.com")
        expect(deleteUser.password_hash).toEqual("112345")
        expect(deleteUser.name).toEqual("NewName")
    })
})
