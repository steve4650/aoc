function mod(a, n) {
  let result = ((a % n) + n) % n;
  if (result === 0) {
    return n;
  }
  return result;
}

const test_input = (await Bun.file("test_input").text()).trim();
const input = (await Bun.file("input").text()).trim();

const c2i = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };
const i2c = { 0: "r", 1: "o", 2: "y", 3: "g", 4: "b", 5: "v", 6: "r" };

function ans(program) {
  // roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv..
  let i = 0;
  for (let j = 0; j < program.length; j++) {
    const p = program[j];
    i += mod(c2i[p] - i, 6);
  }
  return i;
}

console.log(ans(test_input));
console.log(ans(input));

function nexty(ch, counts) {
  const i = c2i[ch];
  for (let k = 0; k < 6; k++) {
    if (counts[i2c[mod(i - k, 6)]] > 0) {
      return mod(i - k, 6);
    }
  }
}

function ans02(program) {
  const counts = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };
  let new_program = "";
  for (let j = 0; j < program.length; j++) {
    counts[program[j]]++;
  }
  let ch = "r";
  for (let j = 0; j < program.length; j++) {
    const k = nexty(ch, counts);
    counts[i2c[k]]--;
    new_program += i2c[k];
    ch = i2c[k];
  }
  return ans(new_program);
}

console.log(ans02(test_input));
console.log(ans02(input));
