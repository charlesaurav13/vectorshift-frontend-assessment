import { DraggableNode } from './DraggableNode';
import { TOOLBAR_NODES } from '../constants/toolbar';

export const PipelineToolbar = () => (
  <div style={{
    background: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '10px 20px',
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
  }}>
    <div style={{ display: 'flex', flexDirection: 'column', minWidth: 90 }}>
      <span style={{ fontSize: 15, fontWeight: 700, color: '#6366f1', letterSpacing: '-0.02em' }}>VectorShift</span>
      <span style={{ fontSize: 10, color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Pipeline Builder</span>
    </div>

    <div style={{ width: 1, height: 36, background: '#e2e8f0' }} />

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {TOOLBAR_NODES.map((n) => (
        <DraggableNode key={n.type} type={n.type} label={n.label} icon={n.icon} />
      ))}
    </div>
  </div>
);
