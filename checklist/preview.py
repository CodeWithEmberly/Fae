"""Build a stand-alone preview: python3 preview.py OUT.html [baby] [caregiver]
Runs the real Code.gs logic in the browser, with ticks kept on that device."""
import json, sys
from pathlib import Path
here = Path(__file__).parent
out, baby, carer = (sys.argv[1:] + ["Baby", "Caregiver"][len(sys.argv) - 2:])[:3]
mock = """
<p class="wrap" style="padding-block:12px;color:#fff;margin-top:-120px;position:relative">Preview. Ticks and notes stay on this device and are not shared. <span style="position:fixed;right:12px;bottom:12px;z-index:5;display:flex;gap:8px"><button type="button" id="pv0" hidden style="background:var(--field);border-color:var(--ink);font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25)">Back to today</button><button type="button" id="pv" style="background:var(--accent);color:var(--bg);border:0;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.25)">See the next day</button></span></p>
<script>
%s
{
  DEFAULTS.Settings[1][1] = %s; DEFAULTS.Settings[2][1] = %s;
  let log = [['Date','Item','Status','Reason','Time']];
  try { log = JSON.parse(localStorage.getItem('checklist-log')) || log; } catch (e) {}
  // Rows saved by the first preview had four columns.
  log = log.map(r => r.length > 4 ? r : r[1].startsWith('note:') ? [r[0], r[1], 'Note', r[2], r[3]] : [r[0], r[1], r[2] ? 'Done' : '', '', r[3]]);
  let ahead = 0;
  const today = () => new Date(Date.now() + ahead * 864e5).toLocaleDateString('en-CA');
  const step = n => { ahead = n; document.getElementById('pv0').hidden = !ahead; document.dispatchEvent(new Event('visibilitychange')); scrollTo(0, 0); };
  document.getElementById('pv').addEventListener('click', () => step(ahead >= 7 ? 0 : ahead + 1));
  document.getElementById('pv0').addEventListener('click', () => step(0));
  const api = {
    getDay: lang => { const d = buildDay({ ...DEFAULTS, Log: log }, today(), lang); delete d.missing; return d; },
    save(date, item, status, reason, lang) {
      if (date !== today() && !(PLAN.includes(item) && date === daysBefore(today(), -1))) return { ...api.getDay(lang), stale: true };
      log = log.filter(r => r[0] !== date || r[1] !== item);
      log.push([date, item, status, reason || '', new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })]);
      try { localStorage.setItem('checklist-log', JSON.stringify(log)); } catch (e) {}
      return api.getDay(lang);
    } };
  window.google = { script: { run: { withSuccessHandler: ok => ({ withFailureHandler: no => ({
    getDay: lang => setTimeout(() => ok(api.getDay(lang))),
    save: (...a) => setTimeout(() => ok(api.save(...a))) }) }) } } };
}
</script>""" % ((here / "Code.gs").read_text(), json.dumps(baby), json.dumps(carer))
Path(out).write_text((here / "Index.html").read_text().replace("<!--PREVIEW-->", mock))
