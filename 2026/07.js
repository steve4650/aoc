const graph = {};

(await Bun.file("test_input").text())
  .trim()
  .split("\n")
  .forEach((line) => {
    if (line.indexOf("is between") !== -1) {
      const [a, b, c] = line.replaceAll("is between", "").replaceAll("and", "").split(/\s+/);
      graph[a] ||= { between_pairs: [] };
      graph[b] ||= { between_targets: [] };
      graph[c] ||= { between_targets: [] };
      graph[a]["between_pairs"] ||= [b, c].sort();
    }
    if (line.indexOf("is at") !== -1) {
      const s = line.replaceAll("is at", "").split(/\s+/);
      const [a, b, c] = [s[0], ...s[1].split(",").map((n) => Number(n))];
      graph[a] ||= {};
      graph[a]["loc_x"] = b;
      graph[a]["loc_y"] = c;
    }
    if (line.indexOf("from") !== -1) {
      const [a, coord, b] = line.replaceAll("is", "").replaceAll("from", "").split(/\s+/);
      const [x, y] = coord.split(",").map((n) => Number(n));
      graph[a] ||= {};
      graph[a]["from"] = b;
      graph[a]["from_x"] = x;
      graph[a]["from_y"] = y;
    }
  });

console.log(graph);
