export const listings=[
 {id:'P1',name:'Cedar courtyard',type:'sale',area:120,price:12000000,rooms:3},
 {id:'P2',name:'Maple apartment',type:'sale',area:90,price:8100000,rooms:2},
 {id:'P3',name:'Riverside loft',type:'sale',area:80,price:9200000,rooms:2},
 {id:'R1',name:'North studio',type:'rent',area:45,price:45000,rooms:1},
 {id:'R2',name:'Oak apartment',type:'rent',area:75,price:60000,rooms:2}
];
export function unitPrice(listing){
 if(!listing||!['rent','sale'].includes(listing.type)||!Number.isSafeInteger(listing.price)||listing.price<=0||listing.price>1e12||!Number.isFinite(listing.area)||listing.area<=0||listing.area>1e6)throw new Error('Invalid listing price, area or transaction type.');
 return listing.price/listing.area;
}
export function compare(listings, ids, type){
 if(!['rent','sale'].includes(type)||!Array.isArray(ids)||ids.length>3||new Set(ids).size!==ids.length)throw new Error('Choose up to three distinct listings of one transaction type.');
 return ids.map(id=>{const row=listings.find(r=>r.id===id);if(!row||row.type!==type)throw new Error('Do not mix sale prices with monthly rents.');return {...row,unit:unitPrice(row)}});
}
export function filtered(listings, type, order){
 if(!['rent','sale'].includes(type)||!['price','unit'].includes(order))throw new Error('Invalid filter.');
 return listings.filter(r=>r.type===type).sort((a,b)=>(order==='price'?a.price-b.price:unitPrice(a)-unitPrice(b))||a.id.localeCompare(b.id));
}
