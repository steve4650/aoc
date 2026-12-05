const test_input = (await Bun.file("test_input").text()).trim().split("\n");
const input = (await Bun.file("input").text()).trim().split("\n");

console.log(test_input);

// note: for our use case, s shorter than t
function compat(s, t) {
  for (let i = 0; i < Math.min(s.length, t.length); i++) {
    if (s[i] !== "?" && t[i] !== "?") {
      if (s[i] !== t[i]) {
        return false;
      }
    } else if (s[i] === "?" && t[i] !== "?") {
      s[i] = t[i];
    }
  }
  return s;
}

function is_instr_for(instr, barcode) {
  for (let i = instr.length; i < barcode.length; i += instr.length) {
    if (!compat(instr, barcode.slice(i, i + instr.length))) {
      return false;
    }
  }
  return true;
}

function min_instr(s) {
  const barcode = s.split("");
  for (let i = 1; i <= s.length; i++) {
    if (is_instr_for(barcode.slice(0, i), barcode)) {
      return i;
    }
  }
}

function ans(list) {
  let res = 0;
  for (const entry of list) {
    res += min_instr(entry);
  }
  return res;
}

console.log(ans(test_input));
console.log(ans(input));
