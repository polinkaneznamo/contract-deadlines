const state=require('./rules');
const assert=require('node:assert/strict');
const cases=[
 ['2026-12-23',false,'Просрочено'],
 ['2026-12-24',false,'Сегодня'],
 ['2026-12-25',false,'На неделе'],
 ['2026-12-31',false,'На неделе'],
 ['2027-01-01',false,'Позже'],
 ['2026-12-20',true,'Исполнено']
];
for(const [due,done,want] of cases){
 assert.equal(state({due,done},'2026-12-24'),want);
 console.log('PASS',due,done?'closed':'open',want);
}
assert.equal(state({due:'2024-03-01'},'2024-02-23'),'На неделе');
console.log('PASS leap year');
assert.throws(()=>state({due:''},'2026-12-24'));
console.log('PASS invalid date');
