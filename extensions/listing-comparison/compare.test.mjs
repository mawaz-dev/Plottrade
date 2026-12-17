import test from 'node:test';import assert from 'node:assert/strict';import {listings,unitPrice,compare,filtered} from './compare.mjs';
test('unit price and price order',()=>{assert.equal(unitPrice(listings[0]),100000);assert.equal(filtered(listings,'sale','unit')[0].id,'P2');assert.equal(filtered(listings,'rent','price')[0].id,'R1')});
test('compare preserves selection and compatible units',()=>{const rows=compare(listings,['P2','P1'],'sale');assert.deepEqual(rows.map(x=>x.id),['P2','P1']);assert.equal(rows[0].unit,90000)});
test('mixed modes, duplicate and missing IDs rejected',()=>{for(const ids of [['P1','R1'],['P1','P1'],['unknown'],['P1','P2','P3','R1']])assert.throws(()=>compare(listings,ids,'sale'))});
test('invalid area or price rejected',()=>{for(const x of [{...listings[0],area:0},{...listings[0],area:NaN},{...listings[0],price:-1},{...listings[0],price:1.2}])assert.throws(()=>unitPrice(x))});
