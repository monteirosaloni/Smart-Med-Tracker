import React from 'react';
import { ShieldCheck, Flame } from 'lucide-react';

function AdherenceStats({ medications, streak }) {
  const totalScheduled = medications.length;
  const takenCount = medications.filter(med => med.status === 'taken').length;
  const missedCount = medications.filter(med => med.status === 'missed').length;
  
  const adherenceRate = totalScheduled > 0 
    ? Math.round((takenCount / totalScheduled) * 100) 
    : 0;

  return (
    <div className="card" style={{ gridColumn: '1 / -1' }}>
      <h2>
        <ShieldCheck size={24} color="var(--primary)" />
        Health Performance Statistics
      </h2>
      
      <div className="stats-strip">
        <div className="stat-box">
          <div className="stat-value" style={{ color: 'var(--primary)' }}>{totalScheduled}</div>
          <div className="stat-label">Tasks</div>
        </div>
        
        <div className="stat-box">
          <div className="stat-value" style={{ color: 'var(--success)' }}>{takenCount}</div>
          <div className="stat-label">Taken</div>
        </div>

        <div className="stat-box">
          <div className="stat-value" style={{ color: 'var(--danger)' }}>{missedCount}</div>
          <div className="stat-label">Missed</div>
        </div>

        {/* Gamified Streak Box */}
        <div className="stat-box" style={{ background: 'linear-gradient(145deg, var(--surface), #fff7ed)' }}>
          <div className="stat-value" style={{ color: '#f97316', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px' }}>
            <Flame size={20} fill="#f97316" />
            {streak}
          </div>
          <div className="stat-label">Day Streak</div>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'between', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
          <span>ADHERENCE PROGRESSION SCORE</span>
          <span style={{ float: 'right' }}>{adherenceRate}%</span>
        </div>
        <div style={{ width: '100%', backgroundColor: 'var(--border)', height: '10px', borderRadius: '20px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${adherenceRate}%`, 
            background: 'linear-gradient(to right, #4f46e5, #10b981)', 
            height: '100%', 
            transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)' 
          }} />
        </div>
      </div>
    </div>
  );
}

export default AdherenceStats;