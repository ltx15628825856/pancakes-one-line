// one-line entry
import{writeFileSync as wr}from'node:fs';
const outDir=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const line='Whisk flour, baking powder, sugar and salt with buttermilk and one egg, rest 10 minutes, fry ladles in butter 2 minutes a side, and serve with warm maple syrup.';
wr(outDir+'/entry.txt',line+'
');
