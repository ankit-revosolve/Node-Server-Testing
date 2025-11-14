const request = require("supertest")
const app = require("../../src/app")


describe("AUTH API",()=>{
    test("Register user using email and password",async ()=>{
        const res = await request(app).post("/auth/register").send({email:"ankit@gmail.com",password:"ankit123"});

        expect(res.statusCode).toBe(200)
        expect(res.body.user).toBeDefined()
    })

    test("Login user using email and password",async ()=>{

        await request(app).post("/auth/register").send({email:"ankit@gmail.com",password:"ankit123"})

        const res = await request(app).post("/auth/login").send({email:"ankit@gmail.com",password:"ankit123"})

        expect(res.statusCode).toBe(200)
        expect(res.body.token).toBeDefined()
    })
})