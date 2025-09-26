let includesLower = true; 
let includesUpper = true;
let includesNumber = true;
let includesSymbol = true;
// sets the default values for each 

function toggleText(button, type) { 
  const isYes = button.textContent.includes("Yes");
  button.textContent = `Current: ${isYes ? "No" : "Yes"}`;
  // button displays: Current: if isYes = True then displays No, else displays Yes

  if (type === "lower")  includesLower  = !isYes;
  if (type === "upper")  includesUpper  = !isYes;
  if (type === "number") includesNumber = !isYes;
  if (type === "symbol") includesSymbol = !isYes;
}

function handleGenerate() {
  const length = parseInt(document.getElementById("lenInput").value, 10);
  // turns string into int 

  const password = generatePassword(length, includesLower, includesUpper, includesNumber, includesSymbol);
  document.getElementById("result").textContent =`Your password is: ${password}`;
}

function generatePassword(length, includesLower, includesUpper, includesNumber, includesSymbol) {
  const lowerCase = "abcdefghijklmnopqrstuvwxyz";
  const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const num       = "0123456789";
  const symbols   = "!@#$%^&*()";

  let allowedChars = "";
  if (includesLower)  allowedChars += lowerCase;
  if (includesUpper)  allowedChars += upperCase;
  if (includesNumber) allowedChars += num;
  if (includesSymbol) allowedChars += symbols;
  // which character is allowed in the password 


  if (!allowedChars) return "Please select at least one option.";
//  check is its empty, allowedChars empty is false so with ! its true -> activates the condition

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * allowedChars.length); // .length (no ())
    password += allowedChars[randomIndex];
  }
  return password;
}
