
import React, { useState } from "react";
import "./App.css";

function Header() {
  return <h1 className="title">Student Scoreboard</h1>;
}

function StudentRow({ student, index, updateScore }) {
  const status = student.score >= 40 ? "Pass" : "Fail";

  return (
    <tr>
      <td>{student.name}</td>
      <td>
        <input
          type="number"
          value={student.score}
          onChange={(e) => updateScore(index, Number(e.target.value))}
        />
      </td>
      <td className={status === "Pass" ? "pass" : "fail"}>
        {status}
      </td>
    </tr>
  );
}

function StudentTable({ students, updateScore }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Student Name</th>
          <th>Score</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student, index) => (
          <StudentRow
            key={index}
            student={student}
            index={index}
            updateScore={updateScore}
          />
        ))}
      </tbody>
    </table>
  );
}

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || score === "") return;

    addStudent({
      name,
      score: Number(score),
    });

    setName("");
    setScore("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter student name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      <button type="submit">Add Student</button>
    </form>
  );
}

export default function App() {
  const [students, setStudents] = useState([
    { name: "Aman", score: 78 },
    { name: "Priya", score: 35 },
    { name: "Rohit", score: 52 },
  ]);

  const updateScore = (index, newScore) => {
    const updatedStudents = [...students];
    updatedStudents[index].score = newScore;
    setStudents(updatedStudents);
  };

  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  return (
    <div className="container">
      <Header />
      <AddStudentForm addStudent={addStudent} />
      <StudentTable students={students} updateScore={updateScore} />
    </div>
  );
}