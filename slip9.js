const http = require("http");
const url = require("url");
const mongoose = require("mongoose");

// Connect DB
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
    .then(()=> console.log("DB Connected"))
    .catch(()=>console.log("Connection Failed"))


// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Model
const Student = mongoose.model("Student", studentSchema);

const server = http.createServer( async (req, res) => {

    const q = url.parse(req.url, true);

    //Add multiple students using variable
    if (q.pathname == "/add") {

        const studentsData = [
            { name: "John", age: 20, course: "CS" },
            { name: "Amit", age: 22, course: "IT" }
        ];

        await Student.insertMany(studentsData);
        res.write("Students Added using insertMany");
        res.end();
    }

    // Search by name
    else if (q.pathname == "/search") {

        let name = q.query.name;
        const data = await Student.find({ name: name });
        console.log(data)
        res.end();
    }

    // Filter (age > 20)
    else if (q.pathname == "/filter") {

        const data = await Student.find({ age: { $gt: 20 } });
        console.log(data)
        res.end();
    }

});
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});