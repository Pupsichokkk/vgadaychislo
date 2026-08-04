console.clear()

function getN(table, k){
    return +table[k].textContent
}

function getMax(table, i = 0, n, max = 0){
    while(i < 100){
        n = getN(table, i)
        if(n > max) max = n
        i++
    }
    return max
}
function getMin(table, i = 0, n, min = 1000){
    while(i < 100){
        n = getN(table, i)
        if(n < min) min = n
        i++
    }
    return min
}

function getAverage(table) {
    i = 0
    sum = 0
    while(i < 100){
        sum = sum  +getN(table, i)
        i++
    }
    return sum / 100
}

let numbers = 
document.querySelectorAll(".number")
let floats = 
document.querySelectorAll(".float")

i = 99
while(i >= 0){
   numbers[i].textContent = 
Math.floor(Math.random()*1000)
i--
}

i = 99
while(i >= 0){
   floats[i].textContent = 
(Math.random()*1000).toFixed(2)
i--
}

console.log(getMax(numbers))

console.log(getMin(numbers))

console.log(getMax(floats))

console.log(getMin(floats))

console.log(getAverage(numbers));
console.log(getAverage(floats));