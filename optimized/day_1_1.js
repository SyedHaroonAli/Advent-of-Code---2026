const fs = require('fs')
const path = require('path')

const inputPath = path.join(__dirname, '..', 'input', 'day_1_1_input.txt')
const numbers = fs
  .readFileSync(inputPath, 'utf8')
  .trim()
  .split(/\r?\n/)
  .map(Number)

const counts = new Map()
for (const number of numbers) {
  counts.set(number, (counts.get(number) ?? 0) + 1)
}

const topThree = [...counts]
  .map(([number, count]) => ({ number, count }))
  .sort((a, b) => b.count - a.count)
  .slice(0, 3)

console.log(topThree)
