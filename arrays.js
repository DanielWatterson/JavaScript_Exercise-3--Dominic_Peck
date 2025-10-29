// Welcome to my Array Exercise!

console.log("==== This array section will generate colours within an empty array. ====\n")

let colors = []
colors.push('yellow', 'orange', 'red', 'green', 'magenta')

console.log(colors)
console.log("----------------------------------------------------------------");

console.log("==== This array will create a set of numbers from 1-10 and display them. ====\n")

let numbers = []
numbers.push(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)

console.log(numbers)
console.log("----------------------------------------------------------------")

console.log("==== This array will remove the last color from the array. ====\n")

let removeColor = colors.pop()
console.log(removeColor)
console.log(colors)
console.log("----------------------------------------------------------------")

console.log("==== This array will add a color into the array. ====\n")

let newColor = colors.unshift('cyan')
console.log(newColor)
console.log(colors)
console.log("----------------------------------------------------------------")