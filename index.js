import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
const app = express();
const PORT = 3000;
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.get('/', async (req,res)=>{
       try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/any");
    res.render("index.ejs", { 
        joke : response.data.joke,
        cato : response.data.category,
        setup : response.data.setup,
        delivery : response.data.delivery
     });
  } catch (error) {
    console.error("Failed to make request:", error.message);
  }
});
app.post('/misc', async (req,res) =>{
     try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/misc");
    res.render("index.ejs", { 
        joke : response.data.joke,
        cato : response.data.category,
        setup : response.data.setup,
        delivery : response.data.delivery
     });
  } catch (error) {
    console.error("Failed to make request:", error.message);
  }
});
app.post('/programming', async (req,res) =>{
     try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/programming");
    res.render("index.ejs", { 
        joke : response.data.joke,
        cato : response.data.category,
        setup : response.data.setup,
        delivery : response.data.delivery
     });
  } catch (error) {
    console.error("Failed to make request:", error.message);
  }
});
app.post('/dark', async (req,res) =>{
     try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/dark");
    res.render("index.ejs", { 
        joke : response.data.joke,
        cato : response.data.category,
        setup : response.data.setup,
        delivery : response.data.delivery
     });
  } catch (error) {
    console.error("Failed to make request:", error.message);
  }
});
app.post('/pun', async (req,res) =>{
     try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/pun");
    res.render("index.ejs", { 
        joke : response.data.joke,
        cato : response.data.category,
        setup : response.data.setup,
        delivery : response.data.delivery
     });
  } catch (error) {
    console.error("Failed to make request:", error.message);
  }
});
app.post('/spooky', async (req,res) =>{
     try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/spooky");
    res.render("index.ejs", { 
        joke : response.data.joke,
        cato : response.data.category,
        setup : response.data.setup,
        delivery : response.data.delivery
     });
  } catch (error) {
    console.error("Failed to make request:", error.message);
  }
});
app.listen(PORT,()=>{
    console.log(`Running on port number ${PORT}`);
});