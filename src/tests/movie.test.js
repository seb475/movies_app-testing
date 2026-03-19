const request = require("supertest");
const app = require("../app");
const Genre = require("../models/Genre");
const Director = require("../models/Director");
const Actor = require("../models/Actor");
let id;

test("GET / movies must bring all movies", async () => {
    const res = await request(app).get("/movies");
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
})

test("POST / movies must create a movie", async () => {
    const newMovie = {
       name:"transformers",
       image:"transorfersimage",
       synopsis:"qwertyuiopasdfghjklñzxcvbnm",
       releaseYear:"2007"
    }
    const res = await request(app).post("/movies").send(newMovie)
    id= res.body.id;
    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.name).toBe(newMovie.name);
})

test("GET / movies /:id must bring a movie", async () => {
    const res = await request(app).get(`/movies/`+id)
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Object);
})

test("PUT / actors/:id must be update a actor ", async () => {
    const updateMovie = {
        name:"movieUpdate",
       image:"transorfersimageUpdate",
       synopsis:"qwertyuiopasdfghjklñzxcvbnmqwertyuiopaasdfghjk",
       releaseYear:"2008"
    }
    const res = await request(app).put(`/movies/${id}`).send(updateMovie)
    expect(res.status).toBe(200);
    expect(res.body.name).toBe(updateMovie.name);
})

test("POST /movies/:id/actors must insert the actors in a movie", async() => {
    const actor = await Actor.create({
        firstName:"Sebastian",
        lastName:"Acevedo",
        nationality:"Mexican",
        image:"szxzsxzssxssimage",
        birthday:"2001-12-12"
    })
    const res = await request(app)
    .post(`/movies/${id}/actors`)
    .send([actor.id]);
    await actor.destroy();
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
    expect(res.body.length).toBe(1);
})

test("POST / movies/:id/directors must insert the directors in a movie", async () => {
    const director = await Director.create({
         firstName:"Sebastian",
        lastName:"Acevedo",
        nationality:"Mexican",
        image:"szxzsxzssxssimage",
        birthday:"2001-12-12"
    })
    const res = await request(app)
    .post(`/movies/${id}/directors`)
    .send([director.id]);
    await director.destroy()
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
    expect(res.body.length).toBe(1);
})

test("POST / movies/:id/genres must insert the genres in a movie",async () => {
    const genre = await Genre.create({
        name:"comedy"
    })
    const res = await request(app)
        .post(`/movies/${id}/genres`)
        .send([genre.id]);
        await genre.destroy();
        expect(res.status).toBe(200);
        expect(res.body).toBeInstanceOf(Array);
        expect(res.body.length).toBe(1)
})

test("DELETE / movies /:id must delete a movie",async () => {
    const res = await request(app).delete(`/movies/${id}`)
    expect(res.status).toBe(204);
})