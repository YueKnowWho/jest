export function capitalize(str) {
  return(str.slice(0, 1).toUpperCase() + str.slice(1))
}
export function reverseString(str){
  return str.split('').reverse().join('');
}
export const calculator = {
  add(a, b) {
    return a+b;
  },

  subtract(a,b) {
    return a-b;
  },

  multiply(a,b) {
    return a*b;
  },

  divide(a, b) {
    if (b === 0) throw new Error("Cannot divide by zero");
    return a/b;
  },
};
export function caesarCipher(str, shift){
  let lower = "abcdefghijklmnopqrstuvwxyz";
  let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let output = ""
  for(let i = 0; i < str.length; i++){
    let curChar = str[i];
    let shiftedChar = curChar;
    if(lower.includes(curChar) || upper.includes(curChar)){
      shiftedChar = /^[A-Z]$/.test(curChar)?upper[((upper.indexOf(curChar)+ shift + 26))%26]:lower[(lower.indexOf(curChar)+ shift + 26 )%26];
    }
    output += shiftedChar;
  }
  return output;
}
export function analyzeArray(arr){
  return({
    average: arr.reduce((prev, curr) => prev+curr, 0)/arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length
  })
}