import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend
} from 'recharts';

const BLUE = '#2563eb';
const GREEN = '#059669';
const AMBER = '#d97706';
const RED = '#dc2626';
const NAVY = '#1F3864';

// ── KPI Card ──
function KPICard({ label, value, sub, color }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: '18px 20px', flex: 1, minWidth: 150 }}>
      <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: color || NAVY }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ── Insight Box ──
function Insight({ head, body, color }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderLeft: `3px solid ${color}`, borderRadius: 10, padding: '14px 16px', flex: 1, minWidth: 200 }}>
      <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color, marginBottom: 6 }}>{head}</div>
      <div style={{ fontSize: 13, lineHeight: 1.6 }}>{body}</div>
    </div>
  );
}

// ── Metric Row ──
function MetricRow({ metric, goomti, industry, gap, good }) {
  return (
    <tr style={{ borderBottom: '1px solid #f0f2f8' }}>
      <td style={{ padding: '10px 12px', fontSize: 13 }}>{metric}</td>
      <td style={{ padding: '10px 12px', fontWeight: 700, color: good ? GREEN : RED, fontSize: 13 }}>{goomti}</td>
      <td style={{ padding: '10px 12px', fontSize: 13, color: '#6b7280' }}>{industry}</td>
      <td style={{ padding: '10px 12px', fontWeight: 600, color: good ? GREEN : RED, fontSize: 13 }}>{gap}</td>
    </tr>
  );
}

// ── Main App ──
export default function App() {
  // Interactive calculator state
  const [returnPct, setReturnPct] = useState(10);
  const [avgOrder, setAvgOrder] = useState(45);
  const [dormant, setDormant] = useState(108);

  // Fixed data
  const totalCustomers = 124;
  const repeatCustomers = 16;
  const oneTimeCustomers = 108;
  const repeatRate = 13;
  const avgDaysBetween = 25.5;

  // Calculated
  const opportunity = Math.round(dormant * (returnPct / 100) * avgOrder);
  const customersReturning = Math.round(dormant * (returnPct / 100));

  // Retention model data
  const retentionModel = [5, 10, 15, 20, 25, 30].map(pct => ({
    label: `${pct}%`,
    revenue: Math.round(dormant * (pct / 100) * avgOrder),
    customers: Math.round(dormant * (pct / 100))
  }));

  // Pie chart data
  const pieData = [
    { name: 'One-time (87%)', value: oneTimeCustomers, fill: '#fee2e2' },
    { name: 'Returning (13%)', value: repeatCustomers, fill: GREEN },
  ];

  // Historical orders
  const historicalOrders = [
    { month: 'Jan 2026', delivery: 28, pickup: 29 },
    { month: 'Feb 2026', delivery: 30, pickup: 19 },
    { month: 'Mar 2026', delivery: 17, pickup: 24 },
  ];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f4f6fb', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #e2e6f0', padding: '0 28px', height: 58, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #c9a96e, #a07840)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>G</div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700 }}>Goomti Retention Dashboard</div>
            <div style={{ fontSize: 10, color: '#6b7280' }}>Customer Analysis & Re-engagement Calculator</div>
          </div>
        </div>
        <div style={{ fontSize: 11, color: '#6b7280', background: '#f4f6fb', border: '1px solid #e2e6f0', padding: '4px 12px', borderRadius: 20 }}>
          May–Jun 2026
        </div>
      </div>

      <div style={{ padding: 24 }}>

        {/* KPI Row */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 20, flexWrap: 'wrap' }}>
          <KPICard label="Unique Customers" value={totalCustomers} sub="online/delivery channel" />
          <KPICard label="Repeat Customers" value={repeatCustomers} sub="only 13% return" color={RED} />
          <KPICard label="One-Time Buyers" value={oneTimeCustomers} sub="87% never returned" color={AMBER} />
          <KPICard label="Repeat Rate" value={`${repeatRate}%`} sub="industry avg: 25–40%" color={RED} />
          <KPICard label="Avg Days Between Orders" value={avgDaysBetween} sub="repeat customers only" />
          <KPICard label="Orders per Customer" value="1.19" sub="industry avg: 2.5–3.5" color={RED} />
        </div>

        {/* Top two charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>

          {/* Pie chart */}
          <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: 20 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Repeat vs One-Time Customers</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 8 }}>87% of customers never came back</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={2}>
                    {pieData.map((entry, i) => <Cell key={i} fill={entry.fill} stroke="none" />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 36, fontWeight: 700, color: RED, lineHeight: 1 }}>87%</div>
                  <div style={{ fontSize: 12, color: '#9ca3af' }}>One-time · 108 customers</div>
                </div>
                <div>
                  <div style={{ fontSize: 36, fontWeight: 700, color: GREEN, lineHeight: 1 }}>13%</div>
                  <div style={{ fontSize: 12, color: '#9ca3af' }}>Returning · 16 customers</div>
                </div>
              </div>
            </div>
          </div>

          {/* Historical orders */}
          <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: 20 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Historical Monthly Orders</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 16 }}>Online channel · Jan–Mar 2026</div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={historicalOrders}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="delivery" name="Delivery" fill={BLUE} radius={[3, 3, 0, 0]} />
                <Bar dataKey="pickup" name="Pick-up" fill={GREEN} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ── INTERACTIVE CALCULATOR ── */}
        <div style={{ background: '#fff', border: `2px solid ${BLUE}`, borderRadius: 12, padding: 24, marginBottom: 16 }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4, color: NAVY }}>
            🧮 Re-engagement Revenue Calculator
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af', marginBottom: 20 }}>
            Adjust the sliders to model different re-engagement scenarios
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, marginBottom: 24 }}>

            {/* Slider 1 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>% Dormant Customers Returning</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: BLUE }}>{returnPct}%</span>
              </div>
              <input type="range" min="1" max="50" value={returnPct}
                onChange={e => setReturnPct(Number(e.target.value))}
                style={{ width: '100%', accentColor: BLUE }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#9ca3af', marginTop: 4 }}>
                <span>1%</span><span>50%</span>
              </div>
            </div>

            {/* Slider 2 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Average Order Value (£)</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: GREEN }}>£{avgOrder}</span>
              </div>
              <input type="range" min="20" max="80" value={avgOrder}
                onChange={e => setAvgOrder(Number(e.target.value))}
                style={{ width: '100%', accentColor: GREEN }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#9ca3af', marginTop: 4 }}>
                <span>£20</span><span>£80</span>
              </div>
            </div>

            {/* Slider 3 */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 600 }}>Dormant Customer Pool</span>
                <span style={{ fontSize: 16, fontWeight: 700, color: AMBER }}>{dormant}</span>
              </div>
              <input type="range" min="50" max="200" value={dormant}
                onChange={e => setDormant(Number(e.target.value))}
                style={{ width: '100%', accentColor: AMBER }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#9ca3af', marginTop: 4 }}>
                <span>50</span><span>200</span>
              </div>
            </div>
          </div>

          {/* Result box */}
          <div style={{ background: '#f0f7ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>Estimated monthly revenue recovery</div>
              <div style={{ fontSize: 42, fontWeight: 700, color: BLUE }}>£{opportunity.toLocaleString()}</div>
              <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>
                {customersReturning} customers × £{avgOrder} avg order
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>At zero acquisition cost</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: GREEN }}>+{returnPct}% retention</div>
              <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>
                {customersReturning} of {dormant} dormant customers
              </div>
            </div>
          </div>
        </div>

        {/* Retention model chart */}
        <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>Retention Opportunity Model</div>
          <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 16 }}>
            Monthly revenue at different return rates · £{avgOrder} avg order · {dormant} dormant customers
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={retentionModel}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={v => `£${v}`} />
              <Tooltip formatter={(v, name) => [name === 'revenue' ? `£${v}` : v, name === 'revenue' ? 'Revenue' : 'Customers']} />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]} name="revenue">
                {retentionModel.map((entry, i) => (
                  <Cell key={i} fill={entry.label === `${returnPct}%` ? BLUE : '#bfdbfe'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Benchmark Table */}
        <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Goomti vs Industry Benchmark</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e6f0' }}>
                {['Metric', 'Goomti', 'Industry Avg', 'Gap'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <MetricRow metric="Repeat Rate" goomti="13%" industry="25–40%" gap="−12 to −27pp" good={false} />
              <MetricRow metric="Orders per Customer" goomti="1.19" industry="2.5–3.5" gap="−1.3 to −2.3" good={false} />
              <MetricRow metric="Days Between Orders" goomti="25.5 days" industry="14–21 days" gap="+4 to +11 days" good={false} />
              <MetricRow metric="Avg Order Value" goomti="£45.12" industry="£25–40" gap="+£5 to +£20" good={true} />
            </tbody>
          </table>
        </div>

        {/* Insight boxes */}
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Insight head="Critical Retention Gap" body="At 1.19 orders/customer, almost everyone is a first-timer. Industry benchmark is 2.5–3.5/year. This is the biggest revenue lever available." color={RED} />
          <Insight head="Re-engagement Value" body={`Win back just ${returnPct}% of ${dormant} dormant customers (≈${customersReturning} people) = +£${opportunity.toLocaleString()}/month at zero acquisition cost.`} color={GREEN} />
          <Insight head="25-Day Window" body="Repeat customers return every 25.5 days. A 'Come back within 30 days' loyalty offer aligns perfectly with this natural rhythm." color={BLUE} />
        </div>

      </div>
    </div>
  );
}
