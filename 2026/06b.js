const grid = {};

(await Bun.file("input").text())
  .trim()
  .split("\n")
  .forEach((s) => {
    const [a, a_next] = s.split("-");
    grid[a] ||= new Set();
    for (const b of a_next.split(",")) {
      grid[b] ||= new Set();
      grid[a].add(b);
      grid[b].add(a);
    }
  });

function dist(grid, start, target) {
  const queue = [{ node: start, dist: 0 }];
  const visited = new Set();
  while (queue.length > 0) {
    const { node, dist } = queue.shift();
    if (node === target) {
      return dist;
    }
    for (const next of grid[node]) {
      if (!visited.has(next)) {
        queue.push({ node: next, dist: dist + 1 });
        visited.add(next);
      }
    }
  }
}

console.log(dist(grid, "2026", "1"));
console.log(dist(grid, "2026", "2"));
console.log(dist(grid, "2026", "3"));

// now solve |a-x_0| + |b-y_0| = r_0 {0..2} system of equations
