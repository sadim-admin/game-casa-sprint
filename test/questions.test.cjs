const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '../dist');
const context = vm.createContext({});
for (const file of ['data','missions','early-maths','operation-journey','chapter-two','neighborhood','voice-times']) {
  vm.runInContext(fs.readFileSync(path.join(root,file+'.js'),'utf8'),context);
}
const {stages, questions, clips} = vm.runInContext(`({
  stages:Object.keys({...OPERATION_BUILDERS,...LATE_QUESTION_BUILDERS}),
  questions:(stage,...args)=>(OPERATION_BUILDERS[stage]?operationQuestions:newMissionQuestions)(stage,...args),
  clips:QUESTION_VOICE_SECONDS
})`, context);

function arithmetic(expression, answer) {
  const numeric = expression.replaceAll('□',answer).replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-');
  assert.match(numeric,/^[0-9+*/()= .-]+$/);
  const values = numeric.split('=').map(term=>vm.runInNewContext(term));
  if (values.length===2) assert.equal(values[0],values[1],expression);
  else assert.equal(values[0],answer,expression);
}

for (const stage of stages) {
  test(stage+' · five levels, two languages, original and replay',()=>{
    for (let level=1;level<=5;level++) {
      let original;
      for (const replay of [false,true]) {
        const fr=questions(stage,level,'fr',replay);
        const ar=questions(stage,level,'ar',replay);
        assert.equal(fr.length,5);
        assert.equal(ar.length,5);
        const expressions=fr.map(q=>q.expression);
        if (replay) assert.notDeepEqual(expressions,original);
        else original=expressions;
        const answers=fr.map(q=>q.answer);
        for (const [i,q] of fr.entries()) {
          const label=stage+' level '+level+' gate '+(i+1)+' replay '+replay;
          assert.equal(ar[i].answer,q.answer,label);
          assert.equal(ar[i].expression,q.expression,label);
          assert.notEqual(ar[i].spoken,q.spoken,label);
          assert.match(ar[i].spoken,/\p{Script=Arabic}/u,label);
          assert.doesNotMatch(JSON.stringify(ar[i]),/[٠-٩۰-۹]/,label);
          assert.ok(Number.isInteger(q.answer)&&q.answer>=0,label);
          arithmetic(q.expression,q.answer);
          assert.ok(answers.filter(x=>x===q.answer).length<=3,label);
          for (const [lang,question] of [['fr',q],['ar',ar[i]]]) {
            assert.equal(new Set(question.options).size,3,label);
            assert.ok(question.options.includes(question.answer),label);
            const id=lang+'-'+question.voiceId;
            if (clips[id]) assert.ok(fs.existsSync(path.join(root,'audio',id+'.mp3')),id);
            else assert.ok(question.spoken.length>10,label);
          }
          if (stage==='city'&&i>0) assert.equal(Number(q.expression.split(' ')[0]),fr[i-1].answer,label);
          if (stage==='sindibad'&&i>0) assert.equal(q.passengers,fr[i-1].passengersAfter,label);
        }
      }
    }
  });
}
