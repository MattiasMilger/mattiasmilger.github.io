// Regenerates the "Quick Links" list in README.md from projects.js,
// so the project list only ever has to be edited in one place.
//
// Run:  node tools/sync-readme.js
// (Also runs automatically on GitHub via .github/workflows/sync-readme.yml)

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const readmePath = path.join(root, 'README.md');
const START = '<!-- PROJECTS:START -->';
const END = '<!-- PROJECTS:END -->';

// projects.js assigns window.PROJECTS; run it in a sandbox with a fake window.
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'projects.js'), 'utf8'), sandbox);
const projects = sandbox.window.PROJECTS;
if (!Array.isArray(projects)) throw new Error('projects.js did not define window.PROJECTS');

const lines = projects.map(p => {
    const links = [];
    if (p.app) links.push(`[${p.repo ? 'Live App' : 'Open'}](${p.app})`);
    if (p.repo) links.push(`[GitHub](${p.repo})`);
    return `- **${p.name}**: ${links.join(' | ')}`;
});

const readme = fs.readFileSync(readmePath, 'utf8');
const a = readme.indexOf(START), b = readme.indexOf(END);
if (a === -1 || b === -1 || b < a) throw new Error(`README.md is missing the ${START} / ${END} markers`);

const updated = readme.slice(0, a + START.length) + '\n' + lines.join('\n') + '\n' + readme.slice(b);
if (updated === readme) {
    console.log('README.md already up to date.');
} else {
    fs.writeFileSync(readmePath, updated);
    console.log(`README.md updated (${projects.length} projects).`);
}
