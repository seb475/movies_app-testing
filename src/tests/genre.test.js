const request = require("supertest");
const app = require("../app")
let id;

test("GET / genres must bring all genres", async () => {
    const res = await request(app).get("/genres");
    expect(res.status).toBe(200)
    expect(res.body).toBeInstanceOf(Array)

})

test("POST / genres must create a genre", async () => {
    const newGenre = {
        name:"comedy"
    }
    const res = await request(app).post("/genres").send(newGenre)
    id = res.body.id;
    expect(res.status).toBe(201)
    expect(res.body.id).toBeDefined();
    expect(res.body.name).toBe(newGenre.name)
})

test("GET / genres /:id must bring a genre", async () => {
    const res = await request(app).get(`/genres/`+id)
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Object);
})

test("PUT / genres/:id must update a genre",async () => {
    const updateGenre = {
        name:"comedyUpdate"
    }
    const res = await request(app).put(`/genres/${id}`).send(updateGenre)
    expect(res.status).toBe(200);
    expect(res.body.name).toBe(updateGenre.name) 
})

test("DELETE / genres / :id must delete a genre",async () => {
    const res = await request(app).delete(`/genres/${id}`)
    expect(res.status).toBe(204)
})
