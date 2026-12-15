// toLowerCase() is a JavaScript string method that converts all characters in a string to lowercase.

const data = [
  { id: 1, value: "RED" },
  { id: 2, value: "ORANGE" },
  { id: 3, value: "GREEN" },
];

// example => 1 output: [{ id: 1, value: "red" }, { id: 2, value: "orange" }, { id: 3, value: "green" }]
console.log(data.map((e) => ({ ...e, value: e.value.toLowerCase() })));
// example => 2 output: ["red", "orange", "green"]
console.log(data.map((e) => e.value.toLowerCase()));

const v = "DUCK";
// example => 3 output: "duck"
console.log(v.toLowerCase());
