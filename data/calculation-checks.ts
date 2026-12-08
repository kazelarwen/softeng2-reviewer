import { facts5extra } from "../data/facts5-extra";
export const calculationChecks = [
  { name:"edges/nodes: 14,11", value:14-11+2, expected:5 },
  { name:"predicate nodes: 4", value:4+1, expected:5 },
  { name:"regions: 4", value:4, expected:4 },
  { name:"edges/nodes: 18,13", value:18-13+2, expected:7 },
  { name:"predicate nodes: 2", value:2+1, expected:3 },
  { name:"edges/nodes: 12,8", value:12-8+2, expected:6 }
];
export function validateCalculations(){return calculationChecks.every(x=>x.value===x.expected)&&facts5extra.length===7;}
