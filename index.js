const express = require("express");
const app = express();

let posts= [];

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
    res.render("home", {
    posts: posts
    });
});


app.get("/compose", (req, res) => { res.render("compose"); });


app.listen(3000, () => {  console.log("Server running on port 3000");  });

app.use(express.urlencoded({ extended: true }));

app.post("/compose", (req, res) => {

    const post = {
        title: req.body.title,
        content: req.body.content
    };

    posts.push(post);

    res.redirect("/");
});

