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

function get_corner(grid) {
  for (const k of Object.keys(grid)) {
    if (grid[k].size === 2) {
      return k;
    }
  }
}

function a(grid) {
  const n = Math.sqrt(Object.keys(grid).length);
  let a = get_corner(grid);
  let visited = new Set();
  for (let i = 0; i < Math.floor(n / 2); i++) {
    visited.add(a);
    const next = grid[a].difference(visited);
    console.log(a, next, "\n-----\n");
    visited = visited.union(next);
    const [b, c] = [...next];
    [a] = grid[b].intersection(grid[c]).difference(visited);
  }
  return a;
}

console.log(a(grid));
