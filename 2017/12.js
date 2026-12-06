const graph = new Map();

(await Bun.file("input").text())
  .trim()
  .split("\n")
  .forEach((line) => {
    const [a_s, conn_s] = line.replaceAll(/\s+/g, "").split("<->");
    const conn = conn_s.split(",").map((x) => Number(x));
    const a = Number(a_s);
    for (const b of conn) {
      add(a, b);
    }
  });

function find_parent(a, children) {
  if (graph.get(a).parent === a) {
    if (children) {
      graph.get(a).children = graph.get(a).children.union(children);
    }
    return a;
  }
  children ||= new Set();
  children.add(a);
  const p = find_parent(graph.get(a).parent, children);
  graph.get(a).parent = p;
  graph.get(a).children = new Set();
  return p;
}

function add(a, b) {
  if (!graph.get(a)) {
    graph.set(a, { children: new Set(), parent: a });
  }
  if (!graph.get(b)) {
    graph.set(b, { children: new Set(), parent: b });
  }
  const a_p = find_parent(a);
  const b_p = find_parent(b);
  if (a_p === b_p) {
    return;
  }
  if (a_p < b_p) {
    set_parent(b_p, a_p);
    return;
  }
  // else
  set_parent(a_p, b_p);
}

function set_parent(a, p) {
  graph.get(a).parent = p;
  graph.get(p).children.add(a);
  for (const c of graph.get(a).children) {
    set_parent(c, p);
  }
}

console.log(graph.get(0).children.size + 1);

let count = 0;
for (const a of graph.keys()) {
  if (graph.get(a).parent === a) {
    count++;
  }
}
console.log(count);
