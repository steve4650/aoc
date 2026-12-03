function mod(a, n) {
  let result = ((a % n) + n) % n;
  if (result === 0) {
    return n;
  }
  return result;
}

const test_input = (await Bun.file("test_input").text()).trim();

const input = (await Bun.file("input").text()).trim();

function ans(program) {
  // roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv..
  const lookup = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };
  let i = 0;
  for (let j = 0; j < program.length; j++) {
    const p = program[j];
    i += mod(lookup[p] - i, 6);
  }
  return i;
}

console.log(ans(test_input));
console.log(ans(input));
