// Find employees from "Mumbai" with experience > 4 years
db.employees.find({ city: "Mumbai", experience: { $gt: 4 } })

// Group employees by department & count total employees
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      totalEmployees: { $sum: 1 }
    }
  }
])

// Show each company’s average salary & total employees
db.employees.aggregate([
  {
    $group: {
      _id: "$company",
      avgSalary: { $avg: "$salary" },
      totalEmployees: { $sum: 1 }
    }
  }
])

// Show unique locations for each department
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      locations: { $addToSet: "$city" }
    }
  }
])


// Find max salary per department
db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      highestSalary: { $max: "$salary" }
    }
  }
])

// Count total developers by role (sorted)
db.employees.aggregate([
  { $match: { department: "Developer" } },
  {
    $group: {
      _id: "$role",
      totalDevelopers: { $sum: 1 }
    }
  },
  { $sort: { totalDevelopers: -1 } }
])

