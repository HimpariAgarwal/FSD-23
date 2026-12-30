use studentDB

// Insert 5 student records
db.students.insertMany([
    { name: "Aman", age: 21 },
    { name: "Riya", age: 19 },
    { name: "Rahul", age: 22 },
    { name: "Priya", age: 20 },
    { name: "Karan", age: 23 }
]);

// Find all students
db.students.find();

// Find students older than 20
db.students.find({ age: { $gt: 20 } });

// Update student's age
db.students.updateOne(
    { name: "Aman" },
    { $set: { age: 22 } }
);

// Delete one student
db.students.deleteOne({ name: "Riya" });

// Display final records
db.students.find();