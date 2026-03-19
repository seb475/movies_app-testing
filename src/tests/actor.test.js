const request = require("supertest");
const app = require("../app")
let id;

test("GET / actors must bring all actors", async () => {
    const res = await request(app).get("/actors");
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
})

test("POST / actors must create a actor", async () => {
    const newActor = {
        firstName:"Sebastian",
        lastName:"Acevedo",
        nationality:"Mexican",
        image:"szxzsxzssxssimage",
        birthday:"2001-12-12"
    }
    const res = await request(app).post("/actors").send(newActor)
    id= res.body.id;
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.firstName).toBe(newActor.firstName);
})

test("GET / actors /:id must bring a actor", async () => {
    const res = await request(app).get(`/actors/`+id)
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Object);
})

test("PUT / actors/:id must be update a actor ", async () => {
    const updateActor = {
        firstName:"Zestian",
        lastName:"Pedraza",
        nationality:"American",
        image:"sssssssxssimage",
        birthday:"2000-12-12"
    }
    const res = await request(app).put(`/actors/${id}`).send(updateActor)
    expect(res.status).toBe(200);
    expect(res.body.firstName).toBe(updateActor.firstName);
})

test("DELETE / actors /:id must delete a genre",async () => {
    const res = await request(app).delete(`/actors/${id}`)
    expect(res.status).toBe(204);
})