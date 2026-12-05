const test_input = (await Bun.file("test_input").text())
  .trim()
  .split("\n")
  .map((row) => row.trim().split(""));

const input = (await Bun.file("input").text())
  .trim()
  .split("\n")
  .map((row) => row.trim().split(""));

function hash(i, j) {
  return `${i},${j}`;
}

function ans(grid) {
  const lookup_coord = {};
  const lookup_row = {};
  for (let i = 0; i < grid.length; i++) {
    for (let j = 0; j < grid[i].length; j++) {
      if (grid[i][j] === "#") {
        lookup_coord[hash(i, j)] = true;
        lookup_row[i] ||= [];
        lookup_row[i].push([i, j]);
      }
    }
  }
  let squares = 0;
  for (let i = 0; i < grid.length; i++) {
    if (!lookup_row[i]) {
      continue;
    }
    for (let a = 0; a < lookup_row[i].length; a++) {
      for (let b = a + 1; b < lookup_row[i].length; b++) {
        const [x, y] = lookup_row[i][a];
        const [_x, z] = lookup_row[i][b];
        if (lookup_coord[hash(x + (z - y), y)] && lookup_coord[hash(x + (z - y), z)]) {
          squares++;
        }
      }
    }
  }
  return squares;
}

console.log(ans(test_input));
console.log(ans(input));
