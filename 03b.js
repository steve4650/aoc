const test_input = (await Bun.file("test_input").text())
  .trim()
  .split("\n")
  .map((row) => row.trim().split(""));

const input = (await Bun.file("input").text())
  .trim()
  .split("\n")
  .map((row) => row.trim().split(""));

function hash(v) {
  return 1000 * v[0] + v[1];
}

function add(v, w) {
  return [v[0] + w[0], v[1] + w[1]];
}

function mid(v, w) {
  return [(v[0] + w[0]) / 2, (v[1] + w[1]) / 2];
}

function sub(v, w) {
  return [v[0] - w[0], v[1] - w[1]];
}

function mul(v, k) {
  return [v[0] * k, v[1] * k];
}

function flip(v) {
  return [-v[1], v[0]];
}

function other_two_corners(v, w) {
  const a = add(mul(flip(sub(w, v)), 0.5), mid(v, w));
  const b = add(mul(flip(sub(w, v)), -0.5), mid(v, w));
  return [a, b];
}

function ans(grid) {
  const corner_lookup = new Map();
  const corners = [];
  let squares = 0;
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === "#") {
        corners.push([i, j]);
        corner_lookup.set(hash([i, j]), true);
      }
    }
  }
  corners.sort((v, w) => v[0] - w[0] || v[1] - w[1]);
  for (let i = 0; i < corners.length; i++) {
    for (let j = i + 1; j < corners.length; j++) {
      const [v, w] = other_two_corners(corners[i], corners[j]);
      if (corner_lookup.get(hash(v)) && corner_lookup.get(hash(w))) {
        squares++;
      }
    }
  }
  return squares / 2;
}

console.log(ans(test_input));
console.log(ans(input));
