'use strict';
// Send to the developer: what is collected, what is blanked, and the sending,
// against the real relay (rmach89/ps5bato relay/worker.js) running here in
// Node, with a stand-in for GitHub that keeps the issues it's sent.
//
// Run:  node tests/test_report.js
//       (the relay is read from ../ps5bato/relay/worker.js next to this
//       repository, or from XCLOUD_RELAY_WORKER)

const assert = require('assert');
const fs = require('fs');
const http = require('http');
const os = require('os');
const path = require('path');

const report = require('../system/add-ons/xcloud/app-source/report.js');

let ok = 0;
function check(cond, msg) { assert.ok(cond, msg); ok++; }

// ---- blanking ----------------------------------------------------------------------------
const words = [['Ann Lee', '[name]'], ['Ann', '[name]']];
const h = t => report.hidePrivate(t, words);
check(h('signed in: ann lee (2535412345678901)') === 'signed in: [name] ([xuid])', h('signed in: ann lee (2535412345678901)'));
check(h('connecting to 10.0.0.197:3478') === 'connecting to [address]:3478');
check(h('mac 00:22:48:12:34:AB') === 'mac [address]' && h('MAC address: 002248123456') === 'MAC address: [address]');
check(h('candidate fe80:0:0:0:1:2:3:4 and fe80::1c2b:3a') === 'candidate [address] and [address]', h('candidate fe80:0:0:0:1:2:3:4 and fe80::1c2b:3a'));
check(h('account me.name@mail.example.com') === 'account [email]');
check(h('Authorization: XBL3.0 x=123;abc') === 'Authorization: [hidden]' && h('XBL3.0 x=999;tok more') === 'XBL3.0 x=[hidden] more');
check(h('token=abc123 next') === 'token=[hidden]' && h('"password": "hunter2"') === '"password": [hidden]');
check(h('Cookie: session-id=1; at-main=Atza|xyz') === 'Cookie: [hidden]');
check(h('opened https://www.amazon.com/ap/signin?openid.return_to=x&code=SECRET&lang=en') ===
      'opened https://www.amazon.com/ap/signin?openid.return_to=[hidden]&code=[hidden]&lang=en',
      h('opened https://www.amazon.com/ap/signin?openid.return_to=x&code=SECRET&lang=en'));
check(h('Bearer eyJhbGciOi.abc') === 'Bearer [hidden]');
// Microsoft sign-in addresses and JSON web tokens
check(h('https://login.live.com/oauth20_authorize.srf?client_id=1f907974&nonce=n1&login_hint=x&state=s2&ok=1') ===
      'https://login.live.com/oauth20_authorize.srf?client_id=[hidden]&nonce=[hidden]&login_hint=[hidden]&state=[hidden]&ok=1',
      h('https://login.live.com/oauth20_authorize.srf?client_id=1f907974&nonce=n1&login_hint=x&state=s2&ok=1'));
check(h('got eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.sig_part-1 ok') === 'got [hidden] ok');
// the names Xbox Cloud Gaming's own log lines carry
const xw = report.privateWords(['12:00 Dad (an adult\'s profile) signed in on Kiddo\'s restricted profile: asking for the PIN',
  '12:01 PIN not given: Uncle Bob sign-in on Kiddo\'s profile is signed out again'], []);
check(['Dad', 'Kiddo', 'Uncle Bob'].every(n => xw.some(([w]) => w === n)), JSON.stringify(xw));
check(h('/home/randy/.config/x') === '/home/[user]/.config/x');
for (const keep of ['127.0.0.1', 'v1.2.3.4', 'Electron 45.5.0 (Chromium 156.0.7845.12)', 'Chrome/1.2.3.4',
  'version 2.0.5.0', '10:41:22.123 xbox: /play', 'Xbox Cloud Gaming 1.3.13', 'game 9NBLGGH4R315 (Halo)',
  'std::string', '1920x1080 at 60 Hz', '/userdata/roms/xcloud/Halo.xcloud']) {
  check(h(keep) === keep, `kept as it is: ${keep} -> ${h(keep)}`);
}
// names the logs mention are found by themselves
const found = report.privateWords(['12:00 signed in: RandyGamer77 (Adult)\n12:01 profiles: added Kiddo'], ['Mum']);
check(['RandyGamer77', 'Kiddo', 'Mum'].every(n => found.some(([w]) => w === n)), JSON.stringify(found));

// ---- what is collected --------------------------------------------------------------------
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'xcloud-logs-'));
fs.writeFileSync(path.join(dir, 'xcloud-app.log'), '12:00 signed in: RandyGamer77 (Adult)\n12:01 ICE candidate 192.168.1.40\n' +
  '12:02 stream: game connection connected\n');
fs.writeFileSync(path.join(dir, 'xcloud.log'), 'launcher: started from EmulationStation\n');
fs.writeFileSync(path.join(dir, 'xcloud-install.log'), 'installed 1.3.13\n');
fs.writeFileSync(path.join(dir, 'xcloud-update.log'), '');                         // empty: left out
fs.writeFileSync(path.join(dir, 'es_launch_stderr.log'), 'x'.repeat(50) + '\n' + 'line é \x1b[0mRandyGamer77\n'.repeat(2000));
fs.writeFileSync(path.join(dir, 'es_launch_stdout.log'), 'es: launching xcloud\n');
fs.writeFileSync(path.join(dir, 'other.log'), 'not this app\'s\n');
const r = report.collect({ logsDir: dir, profileNames: ['Mum'], extra: ['Browser engine: Electron 45.5.0 (Chromium 156.0.7845.12)'] });
const names = r.logs.map(l => l.name);
check(JSON.stringify(names) === JSON.stringify(['xcloud-app.log', 'xcloud.log', 'xcloud-install.log', 'es_launch_stderr.log', 'es_launch_stdout.log']), names.join());
check(names.length <= report.MAX_LOGS && !names.includes('other.log') && !names.includes('xcloud-update.log'));
const all = JSON.stringify(r.logs) + r.system;
check(!all.includes('192.168.1.40') && !all.includes('RandyGamer77') && all.includes('[address]') && all.includes('[name]'));
const err = r.logs.find(l => l.name === 'es_launch_stderr.log').text;
check(err.startsWith('[earlier lines left out]\nline') && err.length < 6200 && !err.includes('\x1b'), err.slice(0, 80));
check(/^Xbox Cloud Gaming for Batocera and HippOS \d/.test(r.system) && /\nSystem: /.test(r.system) && /\nCPU: /.test(r.system) &&
      /\nMemory: /.test(r.system) && r.system.includes('Chromium 156.0.7845.12'), r.system);
const data = report.message(' Game list stays empty at 10.0.0.9 ', 'password: hunter2\nIt broke', r);
check(data.summary === 'Game list stays empty at [address]' && data.what === 'password: [hidden]\nIt broke', JSON.stringify(data.what));
check(Object.keys(data).join() === 'summary,what,system,logs' && !('words' in data));
const pv = report.preview(data);
check([data.summary, data.what, data.system, ...data.logs.map(l => l.text)].every(p => pv.includes(p)));
// within six logs and about 55,000 characters in all
const big = { system: 'sys', words: [], logs: Array.from({ length: 8 }, (_, i) => ({ name: `log${i}.log`, text: ('y'.repeat(99) + '\n').repeat(200) })) };
const bd = report.message('t', 'w', big);
const total = bd.summary.length + bd.what.length + bd.system.length + bd.logs.reduce((n, l) => n + l.name.length + l.text.length, 0);
check(bd.logs.length === 6 && total <= report.MAX_TOTAL, `${bd.logs.length} logs, ${total} characters`);

// ---- the real relay, in Node -------------------------------------------------------------
const WORKER = process.env.XCLOUD_RELAY_WORKER || path.join(__dirname, '..', '..', 'ps5bato', 'relay', 'worker.js');

async function main() {
  const worker = (await import(WORKER)).default;
  // the stand-in for GitHub: keeps the issues and numbers them
  const issues = [];
  let githubStatus = 201;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const u = String(input instanceof Request ? input.url : input);
    const m = /^https:\/\/api\.github\.com\/repos\/([^/]+\/[^/]+)\/issues$/.exec(u);
    if (m) {
      const body = JSON.parse(init.body);
      issues.push({ repository: m[1], auth: init.headers.Authorization, ...body });
      if (githubStatus !== 201) return new Response('{}', { status: githubStatus });
      const number = 40 + issues.length;
      return new Response(JSON.stringify({ number, html_url: `https://github.com/${m[1]}/issues/${number}` }), { status: 201 });
    }
    return realFetch(input, init);
  };
  // the daily limit's KV store
  const kv = new Map();
  const env = { GITHUB_TOKEN: 'test-token', REPOSITORY: 'rmach89/ps5bato',
    LIMITS: { get: async k => kv.get(k) || null, put: async (k, v) => { kv.set(k, v); } } };
  // Workers' fetch(request, env, context), behind a Node HTTP server
  const server = http.createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks);
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
    headers.set('CF-Connecting-IP', '203.0.113.7');
    const request = new Request(`http://127.0.0.1${req.url}`, { method: req.method, headers,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : body });
    const reply = await worker.fetch(request, env, { waitUntil() {} });
    res.writeHead(reply.status, Object.fromEntries(reply.headers));
    res.end(Buffer.from(await reply.arrayBuffer()));
  });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  process.env.XCLOUD_LOG_RELAY = `http://127.0.0.1:${server.address().port}`;

  check(await report.ready() === true);
  env.GITHUB_TOKEN = '';
  check(await report.ready() === false);                                  // not set up: "Not available yet"
  env.GITHUB_TOKEN = 'test-token';

  const sent = await report.send(data);
  check(sent.number === 41 && sent.url === 'https://github.com/rmach89/xcloud-batocera-hippos/issues/41', JSON.stringify(sent));
  const issue = issues[0];
  check(issue.repository === 'rmach89/xcloud-batocera-hippos' && issue.auth === 'Bearer test-token');
  check(issue.title === '[Log] Game list stays empty at [address]', issue.title);
  check(issue.body.includes('> It broke') && issue.body.includes('<summary>xcloud-app.log</summary>') &&
        issue.body.includes('Chromium 156.0.7845.12') && issue.body.endsWith('_Sent from Xbox Cloud Gaming for Batocera._'));
  check(!issue.body.includes('192.168.1.40') && !issue.body.includes('RandyGamer77') && !issue.body.includes('hunter2'));
  check(kv.get('xcloud:ip:203.0.113.7') === '1', JSON.stringify([...kv]));             // its own daily-limit key
  // XCLOUD_REPOSITORY moves them
  env.XCLOUD_REPOSITORY = 'someone/fork';
  await report.send(data);
  check(issues[1].repository === 'someone/fork');
  delete env.XCLOUD_REPOSITORY;
  // five a day from one computer, with the relay's own words
  for (let i = 0; i < 3; i++) await report.send(data);
  await assert.rejects(report.send(data), e => /^Only 5 logs a day can be sent from one computer/.test(e.message));
  ok++;
  // five a day from this machine, counted in a small file (before the relay is asked)
  kv.clear();
  const countFile = path.join(dir, 'report-count.json');
  const asked = issues.length;
  for (let i = 0; i < 5; i++) await report.send(data, 0, countFile);
  check(report.sentToday(countFile) === 5 && issues.length === asked + 5);
  await assert.rejects(report.send(data, 0, countFile), e => e.message === report.LIMIT_TEXT);
  check(issues.length === asked + 5);                                      // the sixth never left the machine
  fs.writeFileSync(countFile, JSON.stringify({ day: '2000-01-01', sent: 5 }));
  check(report.canSend(countFile));                                        // a new day
  kv.clear();
  // the other apps' parts are as they were: their own repositories and limits
  const post = (hdr) => realFetch(process.env.XCLOUD_LOG_RELAY, { method: 'POST', headers: { ...hdr, 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
  let a = await post({ 'X-Xenia-Manager': 'log-1' });
  check(a.status === 200 && issues.at(-1).repository === 'rmach89/xenia-manager-es' && kv.get('xenia:ip:203.0.113.7') === '1');
  a = await post({ 'X-PS5-Batocera': 'log-1' });
  check(a.status === 200 && issues.at(-1).repository === 'rmach89/ps5bato' && issues.at(-1).body.endsWith('_Sent from the AnyPS5 converter._'));
  a = await post({ 'X-Switch2-Batocera': 'log-1' });
  check(a.status === 200 && issues.at(-1).repository === 'rmach89/Switch-2-for-Batocera');
  a = await post({ 'X-Transfer-Pak': 'log-1' });
  check(a.status === 200 && issues.at(-1).repository === 'rmach89/TPak2Game' && kv.get('tpak:ip:203.0.113.7') === '1');
  a = await post({ 'X-Amazon-Luna': 'log-1' });
  check(a.status === 200 && issues.at(-1).repository === 'rmach89/luna-batocera-hippos' && kv.get('luna:ip:203.0.113.7') === '1');
  a = await post({ 'X-GeForce-NOW': 'log-1' });
  check(a.status === 200 && issues.at(-1).repository === 'rmach89/gfn-bato-hipp' && kv.get('gfn:ip:203.0.113.7') === '1');
  a = await post({});
  check(a.status === 403 && /Xbox Cloud Gaming/.test((await a.json()).error));
  check((await (await realFetch(process.env.XCLOUD_LOG_RELAY + '/xbox-cloud-gaming/ready')).json()).ready === true);
  check((await (await realFetch(process.env.XCLOUD_LOG_RELAY + '/xenia-manager/ready')).json()).ready === true);
  // GitHub saying no, and no relay at all
  kv.clear();
  githubStatus = 500;
  await assert.rejects(report.send(data), e => e.message === 'GitHub did not take the log (error 502).' || /GitHub did not take the log \(error 500\)/.test(e.message));
  ok++;
  server.close();
  process.env.XCLOUD_LOG_RELAY = 'http://127.0.0.1:9';
  await assert.rejects(report.ready(), e => /Can't reach the internet/.test(e.message));
  await assert.rejects(report.send(data), e => /could not be sent/.test(e.message));
  ok += 2;
  globalThis.fetch = realFetch;
  console.log(`all ${ok} send-to-the-developer checks passed`);
}

main().catch(e => { console.error(e); process.exit(1); });
