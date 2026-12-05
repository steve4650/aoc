const input = (await Bun.file("input").text())
  .trim()
  .split("\n")
  .map((s) =>
    s.replaceAll("Step ", "").replaceAll(" can begin.", "").split(" must be finished before step "),
  );

let zero_in = new Set();
const graph = {};

for (const [a, b] of input) {
  graph[a] ||= { in_degree: 0, next: [] };
  graph[b] ||= { in_degree: 0, next: [] };
  graph[a]["next"].push(b);
  graph[b]["in_degree"]++;
  zero_in.delete(b);
  if (graph[a]["in_degree"] === 0) {
    zero_in.add(a);
  }
}
zero_in = [...zero_in];

const sorted = [];
while (zero_in.length > 0) {
  zero_in.sort();
  const a = zero_in.shift();
  sorted.push(a);
  for (const b of graph[a]["next"]) {
    graph[b]["in_degree"]--;
    if (graph[b]["in_degree"] === 0) {
      zero_in.push(b);
    }
  }
}

console.log(sorted.join(""));
