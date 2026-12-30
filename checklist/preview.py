"""Build a stand-alone preview: python3 preview.py OUT.html [baby] [caregiver]
Runs the real Code.gs logic in the browser, with ticks kept on that device."""
import json, sys
from pathlib import Path
here = Path(__file__).parent
out, baby, carer = (sys.argv[1:] + ["Baby", "Caregiver"][len(sys.argv) - 2:])[:3]
mock = """
<p class="wrap" style="padding-block:12px;color:var(--soft)">Preview. Ticks and notes stay on this device and are not shared.</p>
<script>
%s
{
  DEFAULTS.Settings[1][1] = %s; DEFAULTS.Settings[2][1] = %s;
  let log = [['Date','Item','Value','Time']];
  try { log = JSON.parse(localStorage.getItem('checklist-log')) || log; } catch (e) {}
  const today = () => new Date().toLocaleDateString('en-CA');
  const api = {
    getDay: () => buildDay({ ...DEFAULTS, Log: log }, today()),
    save(date, item, value) {
      if (date !== today()) return { ...api.getDay(), stale: true };
      log = log.filter(r => r[0] !== date || r[1] !== item);
      log.push([date, item, value === true ? 'done' : value || '', new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })]);
      try { localStorage.setItem('checklist-log', JSON.stringify(log)); } catch (e) {}
      return api.getDay();
    } };
  window.google = { script: { run: { withSuccessHandler: ok => ({ withFailureHandler: no => ({
    getDay: () => setTimeout(() => ok(api.getDay())),
    save: (...a) => setTimeout(() => ok(api.save(...a))) }) }) } } };
}
</script>""" % ((here / "Code.gs").read_text(), json.dumps(baby), json.dumps(carer))
Path(out).write_text((here / "Index.html").read_text().replace("<!--PREVIEW-->", mock))
