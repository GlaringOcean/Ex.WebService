// Farrel Revan Gerald, Thalib - 2702261782

const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

let students = [
  { id: 1, name: "Andi", major: "Informatika" },
  { id: 2, name: "Budi", major: "Sistem Informasi" },
  { id: 3, name: "Ririn", major: "Sistem" }
];

app.get("/", (req, res) => {
  res.send("Web Service berjalan");
});

// READ ALL
app.get("/api/students", (req, res) => {
  res.json(students);
});

// R BY ID
app.get("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (student) {
    res.json(student);
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

// CREATE
app.post("/api/students", (req, res) => {
  const newStudent = {
    id: students.length + 1,
    name: req.body.name,
    major: req.body.major
  };

  students.push(newStudent);
  res.json({
    message: "Data berhasil ditambahkan",
    data: newStudent
  });
});

// UPDATE
app.put("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index !== -1) {
    students[index].name = req.body.name;
    students[index].major = req.body.major;

    res.json({
      message: "Data berhasil diupdate",
      data: students[index]
    });
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

// DELETE
app.delete("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index !== -1) {
    students.splice(index, 1);
    res.json({ message: "Data berhasil dihapus" });
  } else {
    res.status(404).json({ message: "Data tidak ditemukan" });
  }
});

app.listen(port, () => {
  console.log("Server berjalan di http://localhost:" + port);
});