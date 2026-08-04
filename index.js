// // TODO: Create the routes to the small express application.
// 1.Make sure to use the following dependencies within your app:
// a. express
// b. nodemon(as a dev dependency, if you know the alternative then you don’t have to
// install it 😉)
// 2. Create GET routes for the ‘products’ path and the ‘users’ path, each path should respond
// with JSON data that states, respectively: “This is the GET product path” and “this is the GET
// user path”.
// 3. Based on your answer in Question 2, create routes for the rest of the http methods for
// each type of path(namely users and products) and use descriptive messages for each
// method. e.g. The route for POST with a path of “users” should respond with JSON data such
// as “This is the post path and something was added”
// 4. Make sure to use Thunder Client or Postman to test your API
// (GET,POST,PATCH,DELETE)

import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({
    message:
      "This is your response to your API-application programming interface",
  });
});

// GET
app.get("/products", (req, res) => {
  res.json({
    message: "This is the GET product path",
  });
});
app.get("/users", (req, res) => {
  res.json({
    message: "This is the GET user path",
  });
});

// POST
app.post("/products", (req, res) => {
  res.json({
    message: "This is the POST product path",
  });
});
app.post("/users", (req, res) => {
  res.json({
    message: "This is the POST user path",
  });
});

// PATCH
app.patch("/products", (req, res) => {
  res.json({
    message: "This is the PATCH product path",
  });
});
app.patch("/users", (req, res) => {
  res.json({
    message: "This is the PATCH user path",
  });
});

// DELETE
app.delete("/products", (req, res) => {
  res.json({
    message: "This is the DELETE product path",
  });
});
app.delete("/users", (req, res) => {
  res.json({
    message: "This is the DELETE user path",
  });
});

app.listen(7050, () => {
  console.log("http://localhost:7050");
});
