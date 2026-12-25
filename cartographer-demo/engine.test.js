import test from 'node:test';
import assert from 'node:assert/strict';
import {analyze,impact,normalize,eligible,matchTrace} from './engine.js';
test('resolves relative JS import and transitive impact',()=>{const m=analyze([{path:'a.js',code:"import './b.js'"},{path:'b.js',code:"import './c'"},{path:'c.js',code:""}]);assert.equal(m.edges.length,2);assert.deepEqual(impact(m,'c.js'),{direct:['b.js'],transitive:['a.js']})});
test('cycles terminate and do not include selected file',()=>{const m=analyze([{path:'a.js',code:"import './b'"},{path:'b.js',code:"import './a'"}]);assert.deepEqual(impact(m,'a.js'),{direct:['b.js'],transitive:[]})});
test('reports missing local references; keeps external packages outside map',()=>{const m=analyze([{path:'a.ts',code:"import foo from 'package'; import bar from './missing'"}]);assert.equal(m.unresolved.length,1);assert.equal(m.edges.length,0)});
test('python paths and file boundaries',()=>{const m=analyze([{path:'pkg/a.py',code:'from .b import c'},{path:'pkg/b.py',code:'c=1'}]);assert.equal(m.edges[0].to,'pkg/b.py');assert.equal(normalize('../../a'),null);assert.equal(eligible('node_modules/a.js'),false);assert.equal(eligible('src/a.ts'),true);assert.deepEqual(matchTrace(m.files,'File "pkg/a.py", line 1'),['pkg/a.py'])});
