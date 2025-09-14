// ========== PART 1: ES6 CLASSES DEFINITION ==========

// Student class definition
class Student {
  constructor(studentId, fullName, studentAge, enrolledCourse) {
    this.id = studentId;
    this.name = fullName;
    this.age = studentAge;
    this.course = enrolledCourse;
  }
  
  // Method to introduce the student
  introduce() {
    return `Hi, my name is ${this.name}, I am ${this.age} years old, and I am enrolled in ${this.course}.`;
  }
}

// Instructor class definition
class Instructor {
  constructor(instructorId, instructorName, teachingSubject) {
    this.id = instructorId;
    this.name = instructorName;
    this.subject = teachingSubject;
  }
  
  // Method to describe what the instructor teaches
  teach() {
    return `I am ${this.name} and I teach ${this.subject}.`;
  }
}

// ========== SAMPLE DATA CREATION ==========

// Create some student instances
const ana = new Student(1, "Ana", 20, "Computer Science");
const mark = new Student(2, "Mark", 22, "Information Technology");
const john = new Student(3, "John", 19, "Software Engineering");

// Create some instructor instances
const maria = new Instructor(1, "Maria Santos", "Data Science Fundamentals");
const johnRey = new Instructor(2, "John Rey Silverio", "Modern JavaScript & Next.js Prerequisites");

// Display the created objects in the HTML
function displaySampleObjects() {
  const part1Output = document.getElementById('part1-output');
  
  let outputHTML = `
    <h3>Student Examples:</h3>
    <p>${ana.introduce()}</p>
    <p>${mark.introduce()}</p>
    <p>${john.introduce()}</p>
    
    <h3>Instructor Examples:</h3>
    <p>${maria.teach()}</p>
    <p>${johnRey.teach()}</p>
  `;
  
  part1Output.innerHTML = outputHTML;
}

// ========== PART 2: ASYNCHRONOUS DATA FETCHING ==========

// Fetch data using Promises
function fetchWithPromises() {
  const outputElement = document.getElementById('part2-output');
  outputElement.innerHTML = "<p>Fetching data with Promises...</p>";
  
  // In a real implementation, this would fetch from 'data/students.json'
  setTimeout(() => {
    const sampleData = getSampleData();
    outputElement.innerHTML = `
      <p>Data fetched successfully with Promises!</p>
      <p>Check browser console for details.</p>
    `;
    
    console.log('Data retrieved using Promises:', sampleData);
    
    // Update the display with the fetched data
    renderData(sampleData);
    showDataRelationships(sampleData);
  }, 1000);
}

// Fetch data using Async/Await
async function fetchWithAsyncAwait() {
  const outputElement = document.getElementById('part2-output');
  outputElement.innerHTML = "<p>Fetching data with Async/Await...</p>";
  
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const sampleData = getSampleData();
    outputElement.innerHTML = `
      <p>Data fetched successfully with Async/Await!</p>
      <p>Check browser console for details.</p>
    `;
    
    console.log('Data retrieved using Async/Await:', sampleData);
    
    // Update the display with the fetched data
    renderData(sampleData);
    showDataRelationships(sampleData);
    
    return sampleData;
  } catch (error) {
    console.error('Something went wrong:', error);
    outputElement.innerHTML = `<p class="error">Error: ${error.message}</p>`;
  }
}

// ========== PART 3: DATA RENDERING ==========

// Display all data in the main output area
function renderData(data) {
  const outputContainer = document.getElementById('output');
  
  // Generate HTML for students list
  const studentsList = data.students.map(student => {
    const highlight = student.age > 21 ? ' <span class="highlight">*</span>' : '';
    return `<li>${student.name} (${student.age}) - ${student.course}${highlight}</li>`;
  }).join('');
  
  // Generate HTML for courses list
  const coursesList = data.courses.map(course => {
    return `<li><strong>${course.title}:</strong> ${course.description}</li>`;
  }).join('');
  
  // Generate HTML for instructors list
  const instructorsList = data.instructors.map(instructor => {
    return `<li>${instructor.name} - ${instructor.subject}</li>`;
  }).join('');
  
  // Combine all HTML
  const combinedHTML = `
    <h2>Students</h2>
    <ul>${studentsList}</ul>
    
    <h2>Courses</h2>
    <ul>${coursesList}</ul>
    
    <h2>Instructors</h2>
    <ul>${instructorsList}</ul>
  `;
  
  outputContainer.innerHTML = combinedHTML;
}

// ========== PART 4: DATA RELATIONSHIPS ==========

// Display relationships between different data entities
function showDataRelationships(data) {
  const relationshipsContainer = document.getElementById('part4-output');
  
  // Student to course relationships
  let studentRelationshipsHTML = `
    <div class="flex-container">
      <div class="card">
        <h3>Student-Course Relationships</h3>
  `;
  
  data.students.forEach(student => {
    const courseInfo = data.courses.find(course => course.title === student.course);
    studentRelationshipsHTML += `
      <div class="relationship">
        <strong>${student.name}</strong> → ${courseInfo.title} → ${courseInfo.description}
      </div>
    `;
  });
  
  studentRelationshipsHTML += `</div><div class="card"><h3>Course-Instructor Relationships</h3>`;
  
  // Course to instructor relationships
  data.courses.forEach(course => {
    let assignedInstructor = "Not assigned yet";
    
    // Simple matching logic - in a real app, we'd have proper relationships
    if (course.title === "Computer Science" || course.title === "Software Engineering") {
      assignedInstructor = "John Rey Silverio";
    } else if (course.title === "Data Science") {
      assignedInstructor = "Maria Santos";
    } else if (course.title === "Cybersecurity" || course.title === "Information Technology") {
      assignedInstructor = "Carlos Dela Cruz";
    }
    
    studentRelationshipsHTML += `
      <div class="relationship">
        <strong>${course.title}</strong> → Taught by ${assignedInstructor}
      </div>
    `;
  });
  
  studentRelationshipsHTML += `</div></div>`;
  relationshipsContainer.innerHTML = studentRelationshipsHTML;
}

// ========== SAMPLE DATA ==========

// Function to provide sample data (simulates fetching from JSON)
function getSampleData() {
  return {
    students: [
      { id: 1, name: "Ana", age: 20, course: "Computer Science" },
      { id: 2, name: "Mark", age: 22, course: "Information Technology" },
      { id: 3, name: "John", age: 19, course: "Software Engineering" },
      { id: 4, name: "Maria", age: 23, course: "Data Science" },
      { id: 5, name: "James", age: 21, course: "Cybersecurity" }
    ],
    courses: [
      { id: 101, title: "Computer Science", description: "Study of algorithms, programming, and computing systems." },
      { id: 102, title: "Information Technology", description: "Focus on managing and deploying computer systems and networks." },
      { id: 103, title: "Software Engineering", description: "Application of engineering principles to software development." },
      { id: 104, title: "Data Science", description: "Exploration of data analysis, visualization, and machine learning." },
      { id: 105, title: "Cybersecurity", description: "Protection of systems, networks, and programs from cyber threats." }
    ],
    instructors: [
      { id: 1, name: "John Rey Silverio", subject: "Modern JavaScript & Next.js Prerequisites" },
      { id: 2, name: "Maria Santos", subject: "Data Science Fundamentals" },
      { id: 3, name: "Carlos Dela Cruz", subject: "Cybersecurity and Networks" }
    ]
  };
}

// ========== INITIALIZATION ==========

// Initialize the application when the DOM is fully loaded
function initializeApp() {
  console.log("Initializing Student Management System...");
  
  // Display sample class instances
  displaySampleObjects();
  
  // Load and display data
  const sampleData = getSampleData();
  renderData(sampleData);
  showDataRelationships(sampleData);
  
  console.log("Application initialized successfully!");
}

// Start the application when the page loads
document.addEventListener('DOMContentLoaded', initializeApp);