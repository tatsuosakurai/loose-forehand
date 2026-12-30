const test = require('node:test');
const assert = require('node:assert/strict');
const { STAGES, advise, feedback, progress, duration, positionAt, poseAt, stageById } = require('../core.js');

const set = (stage, tension, success, day = 1, spot = 'none') => ({
  stage, tension, success, spot, at: new Date(2026, 0, day, 10).getTime(),
});

test('初めて使う人には最初の段階を勧める', () => {
  assert.deepEqual(advise([]), { move: 'stay', stage: 'notice' });
});

test('力を抜いてできたセットが2回続くと次の段階を勧める', () => {
  assert.equal(advise([set('turn', 3, 2)]).move, 'stay');
  assert.deepEqual(advise([set('turn', 3, 2), set('turn', 4, 2)]), { move: 'next', stage: 'swish' });
});

test('できていても力みが目安を超えていれば同じ段階を続ける', () => {
  assert.equal(advise([set('turn', 3, 2), set('turn', 5, 2)]).move, 'stay');
});

test('ラケットを落としそうなほど緩い握りでは次へ進まず、危険を知らせる', () => {
  assert.equal(advise([set('turn', 1, 2), set('turn', 1, 2)]).move, 'stay');
  assert.match(feedback(set('turn', 1, 2)), /緩すぎ/);
});

test('難しいセットが2回続くと1つ前の段階を勧める', () => {
  assert.deepEqual(advise([set('drop', 8, 1), set('drop', 5, 0)]), { move: 'back', stage: 'swish' });
});

test('最初の段階で難しくても、同じ段階を続ける', () => {
  assert.deepEqual(advise([set('notice', 9, 0), set('notice', 9, 0)]), { move: 'stay', stage: 'notice' });
});

test('前の段階に戻った人は、昔の成績だけでは次へ進まない', () => {
  const sets = [set('turn', 3, 2), set('turn', 3, 2), set('swish', 8, 0), set('turn', 3, 2)];
  assert.equal(advise(sets).move, 'stay');
});

test('最後の段階を通ると全段階の完了を知らせる', () => {
  assert.equal(advise([set('rally', 4, 2), set('rally', 5, 2)]).move, 'finish');
});

test('別の日にもできて初めて定着と表示する', () => {
  const firstDay = [set('turn', 3, 2, 1), set('turn', 3, 2, 1)];
  assert.equal(progress([], 'turn'), 'new');
  assert.equal(progress([set('turn', 6, 1)], 'turn'), 'trying');
  assert.equal(progress(firstDay, 'turn'), 'passed');
  assert.equal(progress([...firstDay, set('turn', 3, 2, 2)], 'turn'), 'kept');
});

test('音の案内は決めた回数だけ動作を順に進めて終わる', () => {
  for (const stage of STAGES.filter((s) => s.phases)) {
    const seen = [];
    for (let t = 0; t < duration(stage); t += 0.05) {
      const now = positionAt(stage, t);
      const key = `${now.rep}-${now.index}`;
      if (seen.at(-1) !== key) seen.push(key);
    }
    assert.equal(seen.length, stage.reps * stage.phases.length, stage.title);
    assert.equal(positionAt(stage, duration(stage)).done, true);
  }
});

test('ゆっくりを選ぶと1セットの時間が延びる', () => {
  const stage = stageById('turn');
  assert.equal(duration(stage, 1.3), duration(stage) * 1.3);
  assert.equal(positionAt(stage, duration(stage), 1.3).done, false);
});

test('球を打つ段階は残り時間を示して終わる', () => {
  const stage = stageById('drop');
  assert.equal(positionAt(stage, 0).remaining, 90);
  assert.equal(positionAt(stage, 89.5).remaining, 1);
  assert.equal(positionAt(stage, 90).done, true);
});

test('脱力した振りの見本では、体、腕、ラケットの順に前へ出る', () => {
  const start = poseAt(0.4);
  const early = poseAt(0.5);
  const moved = (joint, end) => (start[joint] - early[joint]) / (start[joint] - end[joint]);
  const end = poseAt(0.9);
  assert.ok(moved('trunk', end) > moved('arm', end));
  assert.ok(moved('arm', end) > moved('racket', end));
});

test('打点でラケットは真横を向き、面がネットを向く', () => {
  assert.ok(Math.abs(poseAt(0.6).racket - 90) < 10, String(poseAt(0.6).racket));
});

test('見本は振り終わりから構えまで飛ばずにつながる', () => {
  for (const style of ['loose', 'tense']) {
    for (const joint of ['trunk', 'arm', 'racket']) {
      assert.ok(Math.abs(poseAt(1, style)[joint] - poseAt(1.0001, style)[joint]) < 0.1);
      assert.ok(Math.abs(poseAt(2, style)[joint] - poseAt(0, style)[joint]) < 0.1);
    }
  }
});
