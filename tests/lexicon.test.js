const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');

const words = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'words.json'), 'utf8'));
const STOP = new Set('a an the to of and or for on in at is are was were be been being it this that we you i they he she my our your their with from by as if so but not just about'.split(' '));

function tokens(line) {
  return new Set(
    line.replace(/\[\[|\]\]/g, '').toLowerCase().match(/[a-z0-9']+/g)
      .filter(w => !STOP.has(w))
  );
}

test('every word has usage speak or rw, and rw has 1–2 sayInstead', () => {
  assert.equal(words.length, 440);
  const speakExamples = ['circle back', 'heads-up', 'traction', 'pragmatic', 'plausible'];
  const rwExamples = {
    precarious: ['unstable', 'shaky'],
    tenuous: ['weak', 'thin'],
    elusive: ['hard to pin down', 'slippery'],
    ubiquitous: ['everywhere', 'all over'],
    exacerbate: ['make worse', 'worsen']
  };
  const byTerm = new Map(words.map(w => [w.term, w]));
  for (const term of speakExamples) {
    assert.equal(byTerm.get(term).usage, 'speak', term);
    assert.ok(byTerm.get(term).sayInstead == null, term + ' omits sayInstead');
  }
  for (const [term, alts] of Object.entries(rwExamples)) {
    assert.equal(byTerm.get(term).usage, 'rw', term);
    assert.deepEqual(byTerm.get(term).sayInstead, alts, term);
  }
  const batch427Rw = {
    unabated: ["hasn't eased", 'still going'],
    disingenuous: ['not being straight', 'talking around it'],
    intractable: ['stuck', 'hard to fix']
  };
  for (const [term, alts] of Object.entries(batch427Rw)) {
    assert.equal(byTerm.get(term).usage, 'rw', term);
    assert.deepEqual(byTerm.get(term).sayInstead, alts, term);
  }
  const added = words.filter(w => {
    const n = Number(String(w.id).slice(1));
    return n >= 263 && n <= 312;
  });
  assert.equal(added.length, 50);
  const tally = {};
  for (const w of added) tally[w.track + '/' + w.usage] = (tally[w.track + '/' + w.usage] || 0) + 1;
  assert.deepEqual(tally, { 'business/speak': 24, 'advanced/speak': 18, 'advanced/rw': 8 });
  const batch3 = words.filter(w => {
    const n = Number(String(w.id).slice(1));
    return n >= 313 && n <= 362;
  });
  assert.equal(batch3.length, 50);
  assert.deepEqual(batch3.map(w => w.id), Array.from({ length: 50 }, (_, i) => 'w' + (313 + i)));
  const tally3 = {};
  for (const w of batch3) {
    assert.notEqual(w.track, 'life', w.id);
    assert.equal(w.domain, w.track === 'business' ? 'business' : 'both', w.id + ' domain');
    tally3[w.track + '/' + w.usage] = (tally3[w.track + '/' + w.usage] || 0) + 1;
  }
  assert.deepEqual(tally3, { 'business/speak': 21, 'advanced/speak': 24, 'advanced/rw': 5 });
  const batch5 = words.filter(w => {
    const n = Number(String(w.id).slice(1));
    return n >= 413 && n <= 426;
  });
  assert.equal(batch5.length, 14);
  assert.deepEqual(batch5.map(w => w.id), Array.from({ length: 14 }, (_, i) => 'w' + (413 + i)));
  const tally5 = {};
  for (const w of batch5) {
    assert.equal(w.track, 'business', w.id);
    assert.equal(w.domain, 'business', w.id);
    assert.equal(w.usage, 'speak', w.id);
    tally5[w.track + '/' + w.usage] = (tally5[w.track + '/' + w.usage] || 0) + 1;
  }
  assert.deepEqual(tally5, { 'business/speak': 14 });
  const batch427 = words.filter(w => {
    const n = Number(String(w.id).slice(1));
    return n >= 427 && n <= 476;
  });
  assert.equal(batch427.length, 50);
  assert.deepEqual(batch427.map(w => w.id), Array.from({ length: 50 }, (_, i) => 'w' + (427 + i)));
  const tally427 = {};
  for (const w of batch427) {
    assert.notEqual(w.track, 'life', w.id);
    assert.equal(w.domain, w.track === 'business' ? 'business' : 'both', w.id + ' domain');
    tally427[w.track + '/' + w.usage] = (tally427[w.track + '/' + w.usage] || 0) + 1;
  }
  assert.deepEqual(tally427, { 'business/speak': 6, 'advanced/speak': 41, 'advanced/rw': 3 });
  const batch477 = words.filter(w => {
    const n = Number(String(w.id).slice(1));
    return n >= 477 && n <= 576;
  });
  assert.equal(batch477.length, 100);
  assert.deepEqual(batch477.map(w => w.id), Array.from({ length: 100 }, (_, i) => 'w' + (477 + i)));
  const tally477 = {};
  for (const w of batch477) {
    assert.notEqual(w.track, 'life', w.id);
    assert.equal(w.domain, w.track === 'business' ? 'business' : 'both', w.id + ' domain');
    tally477[w.track + '/' + w.usage] = (tally477[w.track + '/' + w.usage] || 0) + 1;
  }
  assert.deepEqual(tally477, { 'business/speak': 32, 'advanced/speak': 61, 'advanced/rw': 7 });
  const encounter = new Set([
    "for everyone's benefit", 'on reflection', "as we've been saying all along",
    'dissipate', 'pan out', 'kick in', 'pile up', 'on the brink of', 'snap back',
    'retrenchment', 'still around', 'emanate', 'boil down to', 'dictate',
    'confounding factor', 'concatenation', 'be suggestive of', 'stark', 'gulf',
    'disjunction', 'antithetical', 'backdrop', 'fired up', 'stalwart', 'politicize',
    'plugged in', 'comprehend', 'surface area', 'quest', 'be slated to', 'rhetoric',
    'societal cohesion', 'manufacturing powerhouse'
  ]);
  assert.equal(encounter.size, 33);
  for (const w of batch477) {
    assert.equal(w.important_suggest, encounter.has(w.term), w.id + ' important_suggest');
  }
  const batch477Rw = {
    emanate: ['come from'],
    concatenation: ['a chain of', 'a series of'],
    'predicated on': ['based on', 'hinges on'],
    'be suggestive of': ['points to', 'suggests'],
    disjunction: ['disconnect', 'mismatch'],
    stalwart: ['loyal supporter'],
    comprehend: ['understand', 'grasp']
  };
  for (const [term, alts] of Object.entries(batch477Rw)) {
    const card = batch477.find(w => w.term === term);
    assert.equal(card.usage, 'rw', term);
    assert.deepEqual(card.sayInstead, alts, term);
  }
  assert.equal(batch477.some(w => w.term === 'degrossing'), false);
  assert.equal(new Set(words.map(w => w.term)).size, words.length);
  for (const w of words) {
    assert.ok(w.usage === 'speak' || w.usage === 'rw', w.id + ' usage');
    if (w.usage === 'rw') {
      assert.ok(Array.isArray(w.sayInstead), w.id + ' sayInstead');
      assert.ok(w.sayInstead.length >= 1 && w.sayInstead.length <= 2, w.id + ' sayInstead count');
      for (const alt of w.sayInstead) {
        assert.equal(typeof alt, 'string', w.id);
        assert.ok(alt.trim().length > 0, w.id + ' empty alternative');
      }
    } else {
      assert.ok(w.sayInstead == null || (Array.isArray(w.sayInstead) && w.sayInstead.length === 0), w.id + ' speak sayInstead');
    }
  }
});

test('every word has one Stage A line and five distinct Stage B scenes', () => {
  assert.equal(words.length, 440);
  for (const w of words) {
    assert.equal(w.examples_stage_a.length, 1, w.id + ' stage A');
    assert.equal(w.examples_stage_b.length, 5, w.id + ' stage B');
    const sets = [];
    for (const line of w.examples_stage_b) {
      assert.match(line, /\[\[[^\]]+\]\]/, w.id + ' highlight');
      const t = tokens(line);
      for (const prev of sets) {
        const inter = [...t].filter(x => prev.has(x)).length;
        const union = new Set([...t, ...prev]).size;
        assert.ok(inter / union < 0.55, w.id + ' near-duplicate: ' + line);
      }
      sets.push(t);
    }
  }
});
