const fs = require('fs')

const fileInput = fs.readFileSync('../input/day_1_2_input.txt', 'utf-8').trim()

let total = 0,
  charSet = ['r', 'o', 'y', 'g', 'b', 'v'],
  i = 0

loop2: for (const char of fileInput) {
  let counter = 0

  loop1: while (true) {
    if (charSet[i] === char) {
      if (counter === 0 && charSet[i] === char) {
        counter = 6
      }
      total += counter
      break loop1
    } else {
      counter++
    }
    if (i === charSet.length - 1) {
      i = 0
    } else i++
  }
}

console.log(total)
