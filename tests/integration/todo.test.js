const request = require("supertest")
const app = require("../../src/app")

let token;
let ankitData = {email:"ankit@gmail.com",password:"ankit123"}

beforeAll(async () =>{
    await request(app).post("/auth/register").send(ankitData)

    const res = await request(app).post("/auth/login").send(ankitData)
    token = res.body.token
})

describe("TODO API",()=>{
    test("create Todo",async()=>{
        const res = await request(app)
        .post("/todo/")
        .set("Authorization",`Bearer ${token}`)
        .send({todo:"This is my todo"})

        expect(res.statusCode).toBe(200)
        expect(res.body.todo).toBeDefined()
    });

    test("get all Todos",async ()=>{
        const res = await request(app)
        .get("/todo/")
        .set("Authorization",`Bearer ${token}`)

        expect(res.statusCode).toBe(200)
        expect(res.body.todos).toBeDefined()
    });
})