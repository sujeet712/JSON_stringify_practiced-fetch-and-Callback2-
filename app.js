let bikes = ["Hero", "Honda", "Bajaj", "Suzuki", "Yamaha"];
let person = {
    name: "Rahul",
    age: 25,
    gender: "Male",
};
let todos = [{
        todo: "Attending CCBP sessions",
        todoStatus: "Completed",
    },
    {
        todo: "Completing practice sets",
        todoStatus: "Not Completed",
    },
    {
        todo: "Asking doubts",
        todoStatus: "Completed",
    },
];

let jsonContainerElement = document.getElementById("jsonContainer");
// let options = {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json",
//         Accept: "application/json",
//         Authorization: "Bearer ",
//     },
//     body: JSON.stringify(todos)
// };

let stringifyBikes = JSON.stringify(bikes);
jsonContainerElement.classList.add("text-bold");
jsonContainerElement.append(stringifyBikes);
let stringifyPerson = JSON.stringify(person);
jsonContainerElement.append(stringifyPerson);
let stodos = JSON.stringify(todos);
jsonContainerElement.append(stodos);
console.log(stringifyBikes);
