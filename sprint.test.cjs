const test = require('node:test');
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8');
const core = html.split('<script id="core">')[1].split('</script>')[0];
const { valid, metrics, update } = require('node:vm').runInNewContext(core + '\n;({valid, metrics, update})');

function sprint() {
  return { name: 'Small release', day: 3, days: 5, tasks: [
    { title: 'Search', owner: 'Alex', points: 3, status: 'Done', done: 2 },
    { title: 'Filters', owner: 'Jo', points: 2, status: 'Blocked', reason: 'Waiting on design' }
  ] };
}

test('Progress uses story points and burns work on its completion day', () => {
  const s = sprint();
  assert.ok(valid(s));
  const m = metrics(s);
  assert.equal(m.percent, 60);
  assert.deepEqual(Array.from(m.left), [5, 5, 2, 2]);
  s.tasks[0].done = 4;
  assert.ok(!valid(s));
});

test('The team brief identifies the blocker and clears it on completion', () => {
  const s = sprint();
  assert.match(update(s), /Blockers \(1\)\n- Filters \(Jo\) — Waiting on design/);
  const task = s.tasks[1];
  task.reason = '';
  assert.ok(!valid(s));
  Object.assign(task, { status: 'Done', done: 3 });
  assert.ok(valid(s));
  assert.match(update(s), /Blockers \(0\)\nNone/);
  assert.equal(metrics(s).percent, 100);
  assert.equal(metrics(s).open, 0);
});
