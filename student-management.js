const studentList = [
  {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@email.com",
    age: 20,
    major: "Computer Science",
    gpa: 3.5,
    enrollmentDate: "2023-09-01"
  },
  {
    id: 2,
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@email.com",
    age: 19,
    major: "Mathematics",
    gpa: 3.8,
    enrollmentDate: "2023-09-01"
  },
  {
    id: 3,
    firstName: "Mike",
    lastName: "Johnson",
    email: "mike.johnson@email.com",
    age: 21,
    major: "Physics",
    gpa: 3.2,
    enrollmentDate: "2022-09-01"
  },
  {
    id: 4,
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.davis@email.com",
    age: 20,
    major: "Biology",
    gpa: 3.9,
    enrollmentDate: "2023-09-01"
  },
  {
    id: 5,
    firstName: "Alex",
    lastName: "Wilson",
    email: "alex.wilson@email.com",
    age: 22,
    major: "Chemistry",
    gpa: 3.6,
    enrollmentDate: "2022-09-01"
  }
];

let studentProfiles = [];

function addStudentToProfile(studentId) {
  const student = studentList.find(s => s.id === studentId);
  
  if (!student) {
    console.log(`Student with ID ${studentId} not found in the list.`);
    return null;
  }
  
  const existingProfile = studentProfiles.find(p => p.id === studentId);
  if (existingProfile) {
    console.log(`Student ${student.firstName} ${student.lastName} already has a profile.`);
    return existingProfile;
  }
  
  const newProfile = {
    ...student,
    profileCreatedDate: new Date().toISOString(),
    courses: [],
    achievements: [],
    notes: ""
  };
  
  studentProfiles.push(newProfile);
  console.log(`Added ${student.firstName} ${student.lastName} to student profiles.`);
  return newProfile;
}

function displayStudentList() {
  console.log("Available Students:");
  console.log("==================");
  studentList.forEach(student => {
    console.log(`ID: ${student.id} - ${student.firstName} ${student.lastName} (${student.major})`);
  });
}

function displayStudentProfiles() {
  console.log("Student Profiles:");
  console.log("=================");
  if (studentProfiles.length === 0) {
    console.log("No student profiles created yet.");
    return;
  }
  
  studentProfiles.forEach(profile => {
    console.log(`${profile.firstName} ${profile.lastName} - ${profile.major} (GPA: ${profile.gpa})`);
  });
}

displayStudentList();
console.log("\nAdding students to profiles...\n");

addStudentToProfile(1);
addStudentToProfile(3);
addStudentToProfile(1);

console.log("\n");
displayStudentProfiles();