const input = (await Bun.file("input").text())
  .trim()
  .split("\n")
  .map((s) =>
    s.replaceAll("Step ", "").replaceAll(" can begin.", "").split(" must be finished before step "),
  );

function ans(input, workers, cost) {
  /*
   * build the graph!
   */
  const zero_in = new Set();
  const graph = {};

  for (const [a, b] of input) {
    graph[a] ||= { in_degree: 0, next: [], end_time: 0 };
    graph[b] ||= { in_degree: 0, next: [], end_time: 0 };
    graph[a]["next"].push(b);
    graph[b]["in_degree"]++;
    zero_in.delete(b);
    if (graph[a]["in_degree"] === 0) {
      zero_in.add(a);
    }
  }

  const sorted = [];
  const queue = [...zero_in];
  const in_prog = [];

  let time = 0;
  while (queue.length > 0 || in_prog.length > 0) {
    queue.sort();
    while (in_prog.length < workers && queue.length > 0) {
      const a = queue.shift();
      graph[a]["end_time"] = time + cost(a);
      in_prog.push(a);
    }
    in_prog.sort((a, b) => graph[a]["end_time"] - graph[b]["end_time"]);
    const a = in_prog.shift();
    sorted.push(a);
    time = graph[a]["end_time"];
    for (const b of graph[a]["next"]) {
      graph[b]["in_degree"]--;
      if (graph[b]["in_degree"] === 0) {
        queue.push(b);
      }
    }
  }
  return time;
}

console.log(ans(input, 5, (ch) => ch.charCodeAt(0) - 64 + 60));
