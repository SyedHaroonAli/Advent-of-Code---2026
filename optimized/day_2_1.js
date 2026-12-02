const fs = require('fs')
const path = require('path')

const inputPath = path.join(__dirname, '..', 'input', 'day_2_1_input.txt')
const input = fs.readFileSync(inputPath, 'utf8').trim()
const colors = 'roygbv'
let index = 0
let total = 0

for (const color of input) {
  const target = colors.indexOf(color)
  if (target === -1) continue

  const steps = (target - index + colors.length) % colors.length
  total += steps || colors.length
  index = target
}

console.log(total)
