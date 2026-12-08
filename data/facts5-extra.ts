export const facts5extra = [
["Cyclomatic calculation: edges and nodes","A flow graph has 14 edges and 11 nodes. What is V(G)?","5","4|6|7","V(G) = E − N + 2 = 14 − 11 + 2 = 5, so five independent paths are indicated.","Slide 19"],
["Cyclomatic calculation: predicates","A flow graph contains 4 predicate nodes. Calculate V(G).","5","3|4|6","V(G) = P + 1 = 4 + 1 = 5.","Slide 19"],
["Cyclomatic calculation: regions","A flow graph has 4 regions. What is its cyclomatic complexity?","4","3|5|6","The number of regions equals V(G), so the complexity is 4.","Slides 19–21"],
["Cyclomatic calculation: larger graph","A graph has 18 edges and 13 nodes. Find V(G) and the minimum basis-path count.","7","5|6|8","V(G) = 18 − 13 + 2 = 7; the basis set therefore has seven independent paths.","Slides 19, 21–22"],
["Cyclomatic calculation: two predicates","A graph has 2 predicate nodes. How many independent paths are required by the basis-path count?","3","2|4|5","V(G) = P + 1 = 2 + 1 = 3 independent paths.","Slides 19, 21"],
["Cyclomatic calculation: edge-node check","A flow graph has 12 edges and 8 nodes. Calculate V(G).","6","4|5|7","V(G) = E − N + 2 = 12 − 8 + 2 = 6.","Slide 19"],
["Boundary Value Analysis scenario","A valid age range is 18 through 65. Which set tests just below, at, and just above both boundaries?","17, 18, 19, 64, 65, 66","18, 20, 40, 65|17, 40, 66|16, 17, 65, 66","BVA tests each limit and its immediately adjacent values.","Slide 30"]
] as const;
