// Node.js script to generate art.json and cosplay.json automatically
const fs = require('fs');
const path = require('path');

const folders = ['art', 'cosplay'];

folders.forEach(folder => {
  const dirPath = path.join(__dirname, folder);
  const files = fs.readdirSync(dirPath)
    .filter(f => /\.(jpe?g|png)$/i.test(f)) // only jpg, jpeg, png
    .map(f => `${folder}/${f}`);

  fs.writeFileSync(`${folder}.json`, JSON.stringify(files, null, 2));
  console.log(`${folder}.json generated with ${files.length} files`);
});
