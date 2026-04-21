import { useState } from 'react';
import { Users, Calendar, Clock } from 'lucide-react';

function formatDate(d) {
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function buildDateOptions() {
  const out = [];
  const today = new Date();
  for (let i = 0; i < 30; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    out.push({
      value: d.toISOString().slice(0, 10),
      label: formatDate(d),
    });
  }
  return out;
}

const times = [
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
];

export default function BookingBar() {
  const dateOptions = buildDateOptions();
  const [people, setPeople] = useState('2 people');
  const [date, setDate] = useState(dateOptions[0].value);
  const [time, setTime] = useState('7:00 PM');
  const [toast, setToast] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    const selection = { people, date, time };
    console.log('Table request:', selection);
    setToast(`Table for ${people} on ${formatDate(new Date(date))} at ${time} — we'll confirm by email.`);
    window.setTimeout(() => setToast(''), 4000);
  }

  return (
    <section id="reservation" className="container-x relative -mt-20 md:-mt-16">
      <form
        onSubmit={onSubmit}
        className="rounded-xl bg-brand-cream p-4 shadow-card ring-1 ring-brand-ink/5 md:p-5"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <Field icon={<Users size={16} />}>
            <select
              aria-label="Party size"
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              className="w-full bg-transparent text-sm text-brand-ink focus:outline-none"
            >
              {['1 person', '2 people', '3 people', '4 people', '5 people', '6+ people'].map(
                (p) => (
                  <option key={p}>{p}</option>
                )
              )}
            </select>
          </Field>

          <Field icon={<Calendar size={16} />}>
            <select
              aria-label="Date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-transparent text-sm text-brand-ink focus:outline-none"
            >
              {dateOptions.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </Field>

          <Field icon={<Clock size={16} />}>
            <select
              aria-label="Time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full bg-transparent text-sm text-brand-ink focus:outline-none"
            >
              {times.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>

        <button type="submit" className="btn-primary mt-3 w-full rounded-lg py-3.5 text-[13px]">
          Book a table
        </button>
      </form>

      {toast && (
        <div
          role="status"
          className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-brand-ink px-5 py-3 text-sm text-brand-cream shadow-card"
        >
          {toast}
        </div>
      )}
    </section>
  );
}

function Field({ icon, children }) {
  return (
    <label className="flex items-center gap-3 rounded-lg border border-brand-ink/10 bg-white/80 px-4 py-3">
      <span className="text-brand-muted">{icon}</span>
      <span className="flex-1">{children}</span>
    </label>
  );
}
