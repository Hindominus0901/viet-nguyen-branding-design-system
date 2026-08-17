/* Form đặt lịch — từng câu một, bắt buộc điền hết, POST lên Worker. */
function CoachingForm() {
  const C = window.COACHING;
  const F = C.form;
  const steps = F.steps;
  const [i, setI] = React.useState(0);
  const [vals, setVals] = React.useState({});
  const [other, setOther] = React.useState('');
  const [err, setErr] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const inputRef = React.useRef(null);
  const step = steps[i];
  const total = steps.length;

  React.useEffect(() => {
    setErr('');
    const v = vals[steps[i].key] || '';
    setOther(v.indexOf('Khác:') === 0 ? v.slice(5).trim() : '');
    const t = setTimeout(() => { if (inputRef.current) inputRef.current.focus(); }, 80);
    return () => clearTimeout(t);
  }, [i]);

  function setVal(k, v) {
    setVals(prev => Object.assign({}, prev, { [k]: v }));
  }

  function currentValue() {
    const v = (vals[step.key] || '').trim();
    if (step.allowOther && (v === 'Khác' || v.indexOf('Khác:') === 0)) {
      const note = other.trim() || (v.indexOf('Khác:') === 0 ? v.slice(5).trim() : '');
      return note ? ('Khác: ' + note) : '';
    }
    return v;
  }

  function valid() {
    const v = currentValue();
    if (!v) return false;
    if (step.type === 'tel') return /^(0|\+84)[0-9]{8,10}$/.test(v.replace(/[\s.-]/g, ''));
    if (step.type === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (step.type === 'text') return v.length >= 2;
    return true;
  }

  function goNext() {
    if (busy) return;
    if (!valid()) { setErr(F.errorVal); return; }
    const v = currentValue();
    setVal(step.key, v);
    setErr('');
    if (i < total - 1) setI(i + 1);
    else submit(Object.assign({}, vals, { [step.key]: v }));
  }

  function goBack() {
    if (i === 0) return;
    setErr('');
    setI(i - 1);
  }

  function pick(opt) {
    if (busy) return;
    setVal(step.key, opt);
    setErr('');
    if (opt === 'Khác') return;
    setTimeout(() => {
      if (i < total - 1) setI(i + 1);
      else submit(Object.assign({}, vals, { [step.key]: opt }));
    }, 180);
  }

  function onKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      goNext();
    }
  }

  function submit(payload) {
    if (busy) return;
    const api = (C.apiUrl || '').trim();
    if (!api) { setErr(F.errorApi); return; }
    setBusy(true);
    setErr('');
    const body = {
      name: payload.name,
      phone: payload.phone.replace(/[\s.-]/g, ''),
      email: payload.email,
      brand: payload.brand,
      industry: payload.industry,
      revenue: payload.revenue,
      stuck: payload.stuck,
      audit_goal: payload.audit_goal,
      call_window: payload.call_window
    };
    const url = /\/book$/.test(api.replace(/\/$/, '')) ? api.replace(/\/$/, '') : api.replace(/\/$/, '') + '/book';
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.text().then(function (t) {
        var j = {};
        try { j = t ? JSON.parse(t) : {}; } catch (e) {}
        return { ok: r.ok, j: j };
      });
    }).then(function (res) {
      setBusy(false);
      if (!res.ok) { setErr((res.j && res.j.error) || F.errorNet); return; }
      setDone(true);
    }).catch(function () {
      setBusy(false);
      setErr(F.errorNet);
    });
  }

  if (done) {
    return (
      <div className="cf-done">
        <h3>{F.thanksTitle}</h3>
        <p>{F.thanksBody}</p>
      </div>
    );
  }

  const raw = vals[step.key] || '';
  const selected = raw.indexOf('Khác:') === 0 ? 'Khác' : raw;
  const showOther = step.allowOther && selected === 'Khác';

  return (
    <div className="cf">
      <div className="cf-gift">
        <h3>{F.h2}</h3>
        <p>{F.gift}</p>
        <div className="cf-scarce">{F.scarcity(C.slotsPerWeek)}</div>
      </div>
      <div className="cf-meta">
        <span>Câu {i + 1} / {total}</span>
        <span>Bắt buộc điền hết</span>
      </div>
      <div className="cf-bar"><i style={{width: ((i + (valid() ? 1 : 0)) / total * 100) + '%'}}></i></div>
      <h3 className="cf-q" key={step.key}>{step.q}</h3>
      {step.type === 'choice' ? (
        <div>
          <div className="cf-chips">
            {step.options.concat(step.allowOther ? ['Khác'] : []).map(opt => (
              <button key={opt} type="button" className="cf-chip" data-on={selected === opt ? '1' : '0'}
                onClick={() => pick(opt)}>{opt}</button>
            ))}
          </div>
          {showOther ? (
            <input ref={inputRef} className="cf-field" style={{marginTop: 22}} placeholder={F.otherPh}
              value={other} onChange={e => setOther(e.target.value)} onKeyDown={onKey} />
          ) : null}
        </div>
      ) : (
        <input ref={inputRef} className="cf-field" type={step.type === 'email' ? 'email' : step.type === 'tel' ? 'tel' : 'text'}
          inputMode={step.inputMode || 'text'} autoComplete={step.auto || 'off'} placeholder={step.ph || ''}
          value={selected} onChange={e => { setVal(step.key, e.target.value); setErr(''); }} onKeyDown={onKey} />
      )}
      <div className="cf-err">{err}</div>
      <div className="cf-nav">
        <button type="button" className="cf-btn cf-btn-ghost" onClick={goBack} disabled={i === 0 || busy}>{F.back}</button>
        <span className="cf-hint">{step.type === 'choice' && !showOther ? '' : F.enterHint}</span>
        <button type="button" className="cf-btn cf-btn-gold" onClick={goNext} disabled={busy}>
          {busy ? F.sending : (i === total - 1 ? F.submit : F.next)}
        </button>
      </div>
    </div>
  );
}

window.CoachingForm = CoachingForm;
