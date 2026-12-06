const graph = new Map();

(await Bun.file("test_input").text())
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
    graph.get(b_p).parent = a_p;
    return;
  }
  // else
  graph.get(a_p).parent = b_p;
}

console.log(graph.get(0).children.size + 1);
