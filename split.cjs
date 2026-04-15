const fs = require('fs');
const path = require('path');

const code = fs.readFileSync('src/App.jsx', 'utf-8');

// Extract all top-level imports
const importMatches = [...code.matchAll(/import\s+({[^}]+}|\*\s+as\s+\w+|\w+)\s+from\s+['"][^'"]+['"];?/g)];
let baseImports = importMatches.map(m => m[0]).join('\n');

// The file has a header comment before every section:
// /* ═══════════════════════════════════════════════════════════════════
//    STYLES
//    ═══════════════════════════════════════════════════════════════════ */
const sectionRegex = /\/\* ════{10,}\n\s+(.*?)\n\s+════{10,} \*\//g;
let match;
let sections = [];
let cursor = 0;

while ((match = sectionRegex.exec(code)) !== null) {
  if (sections.length > 0) {
    sections[sections.length - 1].content = code.substring(cursor, match.index);
  }
  sections.push({ title: match[1].trim(), start: match.index });
  cursor = match.index + match[0].length;
}
if (sections.length > 0) {
  sections[sections.length - 1].content = code.substring(cursor);
}

// Group sections
const groups = {
  styles: ['STYLES'],
  data: ['DATA'],
  ui: ['SHARED COMPONENTS'],
  layout: ['SIDEBAR', 'HEADER', 'TENANT SWITCHER MODAL', 'INVITE MODAL', 'SCORM IMPORT MODAL'],
  admin: [
    'ADMIN: DASHBOARD', 'ADMIN: COURSES', 'ADMIN: COURSE BUILDER', 
    'ADMIN: PITCH REVIEWS', 'ADMIN: LEARNING PATHS', 'ADMIN: LEARNERS', 
    'ADMIN: CERTIFICATES', 'ADMIN: SETTINGS'
  ],
  learner: [
    'LEARNER: MY PITCHES', 'LEARNER: MY LEARNING', 'LEARNER: CALENDAR', 'LEARNER: MY CERTIFICATES'
  ],
  shared: [
    'ADMIN: COURSE DETAIL', 'COURSE PLAYER', 'QUIZ ENGINE'
  ],
  app: ['MAIN APP']
};

function getSectionsContent(titles) {
  return titles.map(t => {
    const s = sections.find(x => x.title === t);
    if (!s) { console.log("Missing section:", t); return ""; }
    let c = s.content.trim();
    // make top-level constants exported
    // But ONLY constants that are top-level. 
    // Just blindly replacing "^const " with "export const " might hit inside multiline template literals, 
    // but typically safe for this codebase. Let's do `\nconst ` to be safe.
    c = "\n" + c;
    c = c.replace(/\nconst ([A-Z][a-zA-Z0-9_]*) =/g, '\nexport const $1 =');
    return c;
  }).join('\n\n');
}

// Gather exports from data so we can import them
const dataContentOrigin = getSectionsContent(groups.data);
const dataExports = [...dataContentOrigin.matchAll(/export const ([A-Z_]+)/g)].map(m => m[1]);

// Gather exports from UI
const uiContentOrigin = getSectionsContent(groups.ui);
const uiExports = [...uiContentOrigin.matchAll(/export const ([a-zA-Z0-9_]+)/g)].map(m => m[1]);

// Layout exports
const layoutContentOrigin = getSectionsContent(groups.layout);
const layoutExports = [...layoutContentOrigin.matchAll(/export const ([a-zA-Z0-9_]+)/g)].map(m => m[1]);

// Shared exports
const sharedContentOrigin = getSectionsContent(groups.shared);
const sharedExports = [...sharedContentOrigin.matchAll(/export const ([a-zA-Z0-9_]+)/g)].map(m => m[1]);

// Admin exports
const adminContentOrigin = getSectionsContent(groups.admin);
const adminExports = [...adminContentOrigin.matchAll(/export const ([a-zA-Z0-9_]+)/g)].map(m => m[1]);

// Learner exports
const learnerContentOrigin = getSectionsContent(groups.learner);
const learnerExports = [...learnerContentOrigin.matchAll(/export const ([a-zA-Z0-9_]+)/g)].map(m => m[1]);


function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

ensureDir('src/data');
ensureDir('src/components/ui');
ensureDir('src/components/layout');
ensureDir('src/features/admin');
ensureDir('src/features/learner');
ensureDir('src/features/shared');

// Write data
let mockDataJs = `export const TYPE_COLORS = { emp:"#666666", cli:"#0955ff", par:"#005534" };\nexport const TYPE_LABELS = { emp:"Employee", cli:"Client", par:"Partner" };\nexport const STATUS_COLORS = { "On track":"#5ba529", "At risk":"#e05252", "Behind":"#e05252", "Complete":"#5ba529" };\n` + dataContentOrigin.replace(/export const (TYPE_COLORS|TYPE_LABELS|STATUS_COLORS).*/g, ''); 
// Wait, the regex might catch duplicates if they are already exported. Let me just use standard replacements.
fs.writeFileSync('src/data/mockData.js', dataContentOrigin);

// Write UI
let uiJs = baseImports + `\nimport { ${dataExports.join(', ')} } from "../../data/mockData";\n\n` + uiContentOrigin;
fs.writeFileSync('src/components/ui/index.jsx', uiJs);

// Write Layout
let layoutJs = baseImports + `\nimport { ${dataExports.join(', ')} } from "../../data/mockData";\n` +
  `import { ${uiExports.join(', ')} } from "../ui";\n\n` + layoutContentOrigin;
fs.writeFileSync('src/components/layout/index.jsx', layoutJs);

// Write Shared
let sharedJs = baseImports + `\nimport { ${dataExports.join(', ')} } from "../../data/mockData";\n` +
  `import { ${uiExports.join(', ')} } from "../../components/ui";\n` +
  `import { ${layoutExports.join(', ')} } from "../../components/layout";\n\n` + sharedContentOrigin;
fs.writeFileSync('src/features/shared/index.jsx', sharedJs);

// Write Admin
let adminJs = baseImports + `\nimport { ${dataExports.join(', ')} } from "../../data/mockData";\n` +
  `import { ${uiExports.join(', ')} } from "../../components/ui";\n` +
  `import { ${layoutExports.join(', ')} } from "../../components/layout";\n` + 
  `import { ${sharedExports.join(', ')} } from "../shared";\n\n` + adminContentOrigin;
fs.writeFileSync('src/features/admin/index.jsx', adminJs);

// Write Learner
let learnerJs = baseImports + `\nimport { ${dataExports.join(', ')} } from "../../data/mockData";\n` +
  `import { ${uiExports.join(', ')} } from "../../components/ui";\n` +
  `import { ${layoutExports.join(', ')} } from "../../components/layout";\n` + 
  `import { ${sharedExports.join(', ')} } from "../shared";\n\n` + learnerContentOrigin;
fs.writeFileSync('src/features/learner/index.jsx', learnerJs);

// Write App.jsx
let appJs = baseImports + `\nimport { ${dataExports.join(', ')} } from "./data/mockData";\n` +
  `import { ${uiExports.join(', ')} } from "./components/ui";\n` +
  `import { ${layoutExports.join(', ')} } from "./components/layout";\n` +
  `import { ${sharedExports.join(', ')} } from "./features/shared";\n` +
  `import { ${adminExports.join(', ')} } from "./features/admin";\n` +
  `import { ${learnerExports.join(', ')} } from "./features/learner";\n\n` +
  getSectionsContent(groups.styles) + "\n\n" + getSectionsContent(groups.app);

// Keep export default function LMSPlatform
appJs = appJs.replace(/\nexport const export default function/g, '\nexport default function');
fs.writeFileSync('src/App.jsx', appJs);

console.log('Split completed successfully');
