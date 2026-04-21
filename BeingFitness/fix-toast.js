const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(dirPath);
  });
}

walkDir('./src/app/dashboard', (filePath) => {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    if (content.includes('useToast')) {
      content = content.replace(/,\s*useToast/g, '');
      content = content.replace(/useToast\s*,?/g, '');
      content = content.replace(/const toast\s*=\s*useToast\(\);/g, 'const toast = (o: any) => window.alert((o.title ? o.title + ": " : "") + o.description);');
      fs.writeFileSync(filePath, content);
      console.log('Fixed', filePath);
    }
  }
});
