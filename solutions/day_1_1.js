const fs = require('fs')

const fileInput = fs
  .readFileSync('day_1_input.txt', 'utf-8')
  .split('\n')
  .map(Number)
  .sort((a, b) => b - a)

const map = new Map()

fileInput.forEach((node) => {
  if (map.has(node)) {
    map.set(node, map.get(node) + 1)
  } else {
    map.set(node, 1)
  }
})

let result = []

for (const entry of map.entries()) {
  result.push({ key: entry[0], value: entry[1] })
}

result.sort((a, b) => b.value - a.value)

console.log(result.slice(0, 3))
