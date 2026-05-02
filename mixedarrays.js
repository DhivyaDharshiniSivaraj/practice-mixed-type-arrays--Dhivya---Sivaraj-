const userProfile = [
  "Easton", 
  30, 
  true, 
  "Ballwin,MO", 
  ["Hiking", "Soccer", "Drawing"]
];
console.log("User Name: " + userProfile[0]);
console.log("Second Hobby: " + userProfile[4][1]);

userProfile[1] = 29;

userProfile[4][3] = "Swimming";

console.log("Updated Profile:", userProfile);