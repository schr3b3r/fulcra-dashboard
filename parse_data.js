const fs = require('fs');

const readJsonl = (file) => {
    if (!fs.existsSync(file)) return [];
    const content = fs.readFileSync(file, 'utf-8');
    return content.trim().split('\n').map(line => {
        try { return JSON.parse(line); } catch (e) { return null; }
    }).filter(Boolean);
};

const calendar = readJsonl('calendar.jsonl');
const heartRate = readJsonl('heartrate.jsonl');

fs.writeFileSync('data.json', JSON.stringify({ calendar, heartRate }, null, 2));
console.log("Wrote data.json");
