// Run with the server running:  node tests/api-test.mjs
const B = process.env.API || 'http://localhost:5000/api';
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) { pass++; console.log('PASS', m); } else { fail++; console.log('FAIL', m); } };
const j = async (method, path, body, token, raw) => {
  const r = await fetch(B + path, { method, headers: { ...(body && !raw ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}) }, body: raw ? body : body ? JSON.stringify(body) : undefined });
  let d; try { d = await r.json(); } catch { d = null; }
  return { s: r.status, d };
};
const email = process.env.ADMIN_EMAIL || 'admin@example.com', password = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

ok((await j('POST', '/auth/login', { email, password: 'wrong' })).s === 401, 'wrong password rejected');
ok((await j('POST', '/auth/login', { email: 'bad', password })).s === 400, 'invalid email rejected');
const L = await j('POST', '/auth/login', { email, password });
ok(L.s === 200 && L.d.token, 'login works');
const T = L.d.token;
ok((await j('GET', '/auth/me', null, T)).s === 200, '/auth/me with token');
ok((await j('PUT', '/profile', { name: 'X' })).s === 401, 'profile update without token blocked');
ok((await j('PUT', '/profile', { name: 'X' }, 'garbage')).s === 401, 'bad token blocked');

let P = await j('GET', '/profile');
ok(P.s === 200 && P.d.name === 'Iqra Aslam' && P.d.role === 'Frontend & MERN Developer', 'public profile has default content');
P = await j('PUT', '/profile', { name: 'Test Name', accentColor: '#22c55e', stats: [{ label: 'Years', value: 5, suffix: '+' }], socials: { github: 'https://github.com/test', linkedin: '', twitter: '' } }, T);
ok(P.s === 200 && P.d.name === 'Test Name' && P.d.accentColor === '#22c55e', 'profile update');
ok((await j('PUT', '/profile', { accentColor: 'red' }, T)).s === 400, 'bad color rejected');
ok((await j('PUT', '/profile', { cvUrl: 'javascript:alert(1)' }, T)).s === 400, 'javascript: link rejected');
ok((await j('GET', '/profile')).d.name === 'Test Name', 'public profile shows change');

// Skills
let S = await j('POST', '/skills', { name: 'Docker', category: 'Tools' }, T);
ok(S.s === 201, 'skill create');
ok((await j('POST', '/skills', { name: 'X', category: 'Cooking' }, T)).s === 400, 'bad skill category rejected');
ok((await j('PUT', '/skills/' + S.d._id, { name: 'Docker Pro' }, T)).d.name === 'Docker Pro', 'skill update');
ok((await j('GET', '/skills')).d.some((s) => s.name === 'Docker Pro'), 'skill public list');
ok((await j('DELETE', '/skills/' + S.d._id, null, T)).s === 200, 'skill delete');
ok((await j('DELETE', '/skills/notanid', null, T)).s === 404, 'bad id 404');

// Projects
let Pr = await j('POST', '/projects', { title: 'New App', shortDescription: 'Short', tags: 'React, Node', liveUrl: 'https://example.com' }, T);
ok(Pr.s === 201 && Pr.d.tags.length === 2, 'project create (tags from text)');
ok((await j('POST', '/projects', { title: 'No desc' }, T)).s === 400, 'project missing field rejected');
ok((await j('PUT', '/projects/' + Pr.d._id, { featured: true, title: 'New App 2' }, T)).d.featured === true, 'project update');
ok((await j('GET', '/projects/' + Pr.d._id)).d.title === 'New App 2', 'project detail public');
ok((await j('DELETE', '/projects/' + Pr.d._id, null, T)).s === 200, 'project delete');
ok((await j('GET', '/projects/' + Pr.d._id)).s === 404, 'deleted project 404');

// Experience
let E = await j('POST', '/experience', { title: 'Dev', company: 'ACME', startDate: '2020' }, T);
ok(E.s === 201, 'experience create');
ok((await j('PUT', '/experience/' + E.d._id, { endDate: '2022' }, T)).d.endDate === '2022', 'experience update');
ok((await j('DELETE', '/experience/' + E.d._id, null, T)).s === 200, 'experience delete');

// Messages
ok((await j('POST', '/messages', { name: 'A', email: 'x', message: 'hi' })).s === 400, 'bad contact rejected');
const M = await j('POST', '/messages', { name: 'Ali Khan', email: 'ali@example.com', message: 'Hello, I want a website for my shop.' });
ok(M.s === 201, 'contact form saves');
ok((await j('GET', '/messages')).s === 401, 'messages list needs login');
const ML = await j('GET', '/messages', null, T);
ok(ML.s === 200 && ML.d[0].name === 'Ali Khan' && ML.d[0].read === false, 'admin sees message');
ok((await j('PATCH', `/messages/${ML.d[0]._id}/read`, {}, T)).d.read === true, 'mark read');
ok((await j('DELETE', `/messages/${ML.d[0]._id}`, null, T)).s === 200, 'message delete');

// Certifications
const CL = await j('GET', '/certifications');
ok(CL.s === 200 && CL.d.length === 3, 'public certifications list (3 seeded)');
ok((await j('POST', '/certifications', { title: 'X', issuer: 'Y' })).s === 401, 'certification create needs login');
ok((await j('POST', '/certifications', { title: 'Only title' }, T)).s === 400, 'certification needs issuer');
ok((await j('POST', '/certifications', { title: 'Bad', issuer: 'Y', url: 'javascript:alert(1)' }, T)).s === 400, 'certification bad url rejected');
const CC = await j('POST', '/certifications', { title: 'Test Cert', issuer: 'Test Org', date: '2026', url: 'https://example.com/c' }, T);
ok(CC.s === 201 && CC.d.title === 'Test Cert', 'certification created');
ok((await j('PUT', `/certifications/${CC.d._id}`, { title: 'Test Cert 2' }, T)).d.title === 'Test Cert 2', 'certification updated');
ok((await j('DELETE', `/certifications/${CC.d._id}`, null, T)).s === 200, 'certification deleted');

// Upload
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
let fd = new FormData(); fd.append('image', new Blob([png], { type: 'image/png' }), 'a.png');
let U = await j('POST', '/upload', fd, T, true);
ok(U.s === 201 && U.d.url.startsWith('/uploads/'), 'png upload works');
ok((await fetch(B.replace('/api', '') + U.d.url)).status === 200, 'uploaded file served');
fd = new FormData(); fd.append('image', new Blob(['<?php echo 1;'], { type: 'image/png' }), 'evil.png');
ok((await j('POST', '/upload', fd, T, true)).s === 400, 'fake png (php) rejected');
fd = new FormData(); fd.append('image', new Blob(['GIF89a'], { type: 'image/gif' }), 'a.gif');
ok((await j('POST', '/upload', fd, T, true)).s === 400, 'gif rejected');
fd = new FormData(); fd.append('image', new Blob([Buffer.concat([png, Buffer.alloc(2.1 * 1024 * 1024)])], { type: 'image/png' }), 'big.png');
ok((await j('POST', '/upload', fd, T, true)).s === 400, '>2MB rejected');
fd = new FormData(); fd.append('image', new Blob([png], { type: 'image/png' }), 'a.png');
ok((await j('POST', '/upload', fd, null, true)).s === 401, 'upload needs login');

// Password change
ok((await j('PUT', '/auth/password', { currentPassword: 'nope', newPassword: 'NewPass123!' }, T)).s === 400, 'wrong current password rejected');
ok((await j('PUT', '/auth/password', { currentPassword: password, newPassword: 'NewPass123!' }, T)).s === 200, 'password change');
ok((await j('POST', '/auth/login', { email, password: 'NewPass123!' })).s === 200, 'login with new password');
await j('PUT', '/auth/password', { currentPassword: 'NewPass123!', newPassword: password }, T);
// reset profile for screenshots
await j('PUT', '/profile', { name: 'Iqra Aslam', accentColor: '#2456C8', stats: [{ label: 'Projects Built', value: 10, suffix: '+' }, { label: 'Client Websites', value: 4, suffix: '' }, { label: 'Internship', value: 1, suffix: '' }], socials: { github: 'https://github.com/iqraaslam2207-collab', linkedin: '', twitter: '' } }, T);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
