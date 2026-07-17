import React from 'react';
import { Check, X, Calendar } from 'lucide-react';

function Dashboard({ medications, onStatusChange }) {
  // Helper to color borders dynamically based on priority
  const getPriorityColor = (priority) => {
    if (priority === 'high') return 'var(--danger)';
    if (priority === 'medium') return '#f59e0b';
    return '#3b82f6';
  };

  return (
    <div className="card">
      <h2>
        <Calendar size={22} color="var(--primary)" />
        Today's Routine
      </h2>

      {medications.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', margin: '2rem 0', fontWeight: '500' }}>
          Your schedule is clear right now.
        </p>
      ) : (
        <ul className="med-list">
          {medications.map((med) => (
            <li 
              key={med.id} 
              className="med-item"
              style={{ borderLeftColor: getPriorityColor(med.priority) }} // Accent Border Assignment
            >
              <div className="med-info">
                <h3 style={{ 
                  textDecoration: med.status === 'taken' ? 'line-through' : 'none', 
                  color: med.status === 'taken' ? 'var(--text-muted)' : 'var(--text-main)' 
                }}>
                  {med.name}
                  <span className={`priority-dot priority-${med.priority}`} title={`${med.priority} priority`} />
                </h3>
                <p>{med.dosage} | <span style={{fontWeight: '700'}}>{med.time}</span></p>
              </div>

              <div className="action-buttons">
                {med.status === 'pending' ? (
                  <>
                    <button className="btn-action taken" onClick={() => onStatusChange(med.id, 'taken')}>
                      <Check size={14} />
                    </button>
                    <button className="btn-action missed" onClick={() => onStatusChange(med.id, 'missed')}>
                      <X size={14} />
                    </button>
                  </>
                ) : (
                  <span className={`status-badge ${med.status}`}>
                    {med.status}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;