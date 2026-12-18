const express = require("express");

const app = express();

//Import the json files
const jobs = require("./data/jobs.json")

const monkeys = require("./data/monkeys.json")


app.get("/jobs", (req, res) => { res.json(jobs)  })


app.get("/jobs/:id", (req, res) => { 
  
      const id = Number(req.params.id);

      const job = jobs.find(j => j.jobId === id)

      if(!job) 
      {
        return res.status(404).json({message: "Job id not found"})
      }
  
  
  res.json(job)  
})



app.get("/monkeys", (req, res) => { res.json(monkeys)  })



app.get("/monkeys/:id", (req, res) => { 
  
      const id = Number(req.params.id);

      const monkey = monkeys.find(m => m.monkeyID === id)

      if(!monkey) 
      {
        return res.status(404).json({message: "monkey id not found"})
      }
  
  
  res.json(monkey)  
})


app.get("/", (req, res) => {
    res.send("College Management System");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});