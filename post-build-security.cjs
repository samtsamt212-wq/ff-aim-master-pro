// سكربت أمان: يشتغل تلقائياً بعد كل بناء (npm run build)
// 1) يحذف أي ملف .js.map أو .css.map متبقي (خرائط المصدر تكشف الكود الأصلي بالكامل)
// 2) يشفّر أسماء المتغيرات/الدوال بالجافاسكربت النهائي لصعوبة قراءته

const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');

function walk(dir, cb) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, cb);
    else cb(full);
  }
}

// 1) حذف أي source maps متبقية (أهم خطوة أمنية)
let removed = 0;
walk(distDir, (file) => {
  if (file.endsWith('.map')) {
    fs.unlinkSync(file);
    removed++;
  }
});
console.log(`[security] تم حذف ${removed} ملف خريطة مصدر (.map)`);

// 2) تشفير أسماء المتغيرات بملفات الجافاسكربت الرئيسية (تشفير إضافي فوق minify)
let obfuscator;
try {
  obfuscator = require('javascript-obfuscator');
} catch (e) {
  console.warn('[security] تحذير: مكتبة javascript-obfuscator غير مثبتة، تم تخطي هذي الخطوة');
  process.exit(0);
}

walk(distDir, (file) => {
  if (file.endsWith('.js') && !file.includes('sw.js') && !file.includes('workbox') && !file.includes('registerSW')) {
    const code = fs.readFileSync(file, 'utf8');
    const result = obfuscator.obfuscate(code, {
      compact: true,
      controlFlowFlattening: false, // false يحافظ على الأداء (true يبطئ التطبيق كثير)
      deadCodeInjection: false,
      identifierNamesGenerator: 'hexadecimal',
      renameGlobals: false,
      selfDefending: true,
      stringArray: true,
      stringArrayEncoding: ['base64'],
      stringArrayThreshold: 0.75,
      disableConsoleOutput: true
    });
    fs.writeFileSync(file, result.getObfuscatedCode(), 'utf8');
  }
});
console.log('[security] تم تشفير أسماء المتغيرات بنجاح');
