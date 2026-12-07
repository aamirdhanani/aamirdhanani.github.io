// Export every Garmin Connect activity (summary fields) to .garmin-export/ (git-ignored).
//   node scripts/export-garmin.cjs [--env path/to/.env] [--token path/to/.garmin-token.txt]
// Auth: the saved session token if it still works, else GARMIN_EMAIL / GARMIN_PASSWORD from .env.
const fs = require('fs');
const path = require('path');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const ROOT = path.join(__dirname, '..');
require('dotenv').config({ path: arg('--env', path.join(ROOT, '.env')), quiet: true });
const { GarminConnect } = require('garmin-connect');

const OUT = path.join(ROOT, '.garmin-export');
const tokenFile = arg('--token', path.join(ROOT, '.garmin-token.txt'));

async function auth(client) {
  if (fs.existsSync(tokenFile)) {
    try {
      const t = JSON.parse(Buffer.from(fs.readFileSync(tokenFile, 'utf8').trim(), 'base64').toString('utf8'));
      client.loadToken(t.oauth1, t.oauth2);
      await client.getActivities(0, 1);
      console.log('Signed in with the saved session token.');
      return;
    } catch (e) { console.log(`Saved token didn't work (${e.message}); trying email/password.`); }
  }
  if (!process.env.GARMIN_EMAIL || !process.env.GARMIN_PASSWORD) throw new Error('No working token and no GARMIN_EMAIL/GARMIN_PASSWORD in .env');
  await client.login(process.env.GARMIN_EMAIL, process.env.GARMIN_PASSWORD);
  console.log('Signed in with email/password.');
}

(async () => {
  const client = new GarminConnect({ username: process.env.GARMIN_EMAIL, password: process.env.GARMIN_PASSWORD });
  await auth(client);
  const all = [];
  for (let start = 0; ; start += 100) {
    const batch = await client.getActivities(start, 100);
    if (!batch || !batch.length) break;
    all.push(...batch);
    process.stdout.write(`\r${all.length} activities`);
  }
  console.log();
  const rows = all.map((a) => ({
    id: a.activityId,
    name: a.activityName,
    type: a.activityType?.typeKey,
    start: a.startTimeLocal,
    km: +(((a.distance || 0) / 1000).toFixed(2)),
    duration_s: Math.round(a.duration || 0),
    moving_s: Math.round(a.movingDuration || a.duration || 0),
    elev_gain_m: Math.round(a.elevationGain || 0),
    avg_hr: a.averageHR ?? null,
    location: a.locationName ?? null,
  }));
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'activities-raw.json'), JSON.stringify(all, null, 1));
  fs.writeFileSync(path.join(OUT, 'activities.json'), JSON.stringify(rows, null, 1));
  const cols = Object.keys(rows[0] || {});
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => JSON.stringify(r[c] ?? '')).join(','))].join('\n');
  fs.writeFileSync(path.join(OUT, 'activities.csv'), csv + '\n');
  console.log(`Wrote ${rows.length} activities to .garmin-export/ (activities.csv, activities.json, activities-raw.json)`);
})().catch((e) => { console.error('Export failed:', e.message); process.exit(1); });
