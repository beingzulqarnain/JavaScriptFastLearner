//Loops

// const subjects = ["Maths", "Science", "Biology", "Chemistry"];
// const courses = [];
// console.log(subjects);

// console.log(subjects[0]);
// console.log(subjects[1]);
// console.log(subjects[2]);
// console.log(subjects[3]);

//Through Loop

// // for (var subject of subjects) {
//   courses.push(subject);
// }

// console.log(courses[0]);
// console.log(courses[1]);
// console.log(courses[3]);


// const employees = ["Hamad","Mahnoor","Farooq","Alishba","Yasir","Zulqarnain","Maryam","Asiya Durrani"];

// console.log(employees);

// for(var employee of employees){
//   console.log(employee);
// }


// console.log(employees.pop());



const shoppingList = ["Milk", "Bread", "Eggs"];
 
// Add "Butter" and "Rice" using push().    
shoppingList.push("Butter","Rice");
// Remove the last item using pop().
shoppingList.pop();
// Remove the first item using shift().
shoppingList.shift();
// Print the updated shopping list.
console.log(shoppingList);
// Display the total number of items using length.
console.log("Total Shopping List: ",shoppingList.length);

// Use a for...of loop to print each remaining item.

for(var shopping of shoppingList){
  console.log(shopping);
  
}