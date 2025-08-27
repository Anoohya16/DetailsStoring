const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');

const port = 3000;
const app =  express();


mongoose.connect('mongodb://localhost:27017/participantsDB')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));


const participantSchema = new mongoose.Schema({
  name: String,
  course: String,
  about: String,
});


const Participant = mongoose.model('Participant', participantSchema);

app.set('view engine', 'ejs');
app.set('views',path.join(__dirname, 'views'));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/',async(req,res)=>{
  const participants = await Participant.find();
  res.render('index',{participants});
});

app.post("/add", async(req, res) => {
  const { name, course, about } = req.body;
  if (name && course && about) {
    await Participant.create({ name, course, about });
  }
  res.redirect("/");
});

app.post("/delete", async (req, res) => {
  const { id } = req.body;
  if (id) {
    await Participant.findByIdAndDelete(id);
  }
  res.redirect("/");
});
app.post("/edit",async(req,res)=>{
  const {id} = req.body;
  const participant = await Participant.findById(id);
  res.render("edit" , {participant});
})

app.post("/update", async(req,res)=>{
  const {id,name,course,about} = req.body;
  await Participant.findByIdAndUpdate(id, { name,course,about });
  res.redirect("/");
});

app.listen(port,()=>{
  console.log(`Server running at http://localhost:${port}`);
})

