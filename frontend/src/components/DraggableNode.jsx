import { NODE_ACCENT } from '../styles/theme';

export const DraggableNode = ({ type, label, icon: Icon }) => {
  const accent = NODE_ACCENT[type] || '#94a3b8';

  const onDragStart = (event) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        padding: '6px 12px 6px 8px',
        borderRadius: 8,
        cursor: 'grab',
        userSelect: 'none',
        background: `${accent}12`,
        border: `1px solid ${accent}30`,
        transition: 'all 0.15s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `${accent}20`;
        e.currentTarget.style.borderColor = `${accent}60`;
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = `0 3px 10px ${accent}25`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = `${accent}12`;
        e.currentTarget.style.borderColor = `${accent}30`;
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      onMouseDown={(e) => { e.currentTarget.style.cursor = 'grabbing'; }}
      onMouseUp={(e) => { e.currentTarget.style.cursor = 'grab'; }}
    >
      {Icon && <Icon size={15} color={accent} />}
      <span style={{ fontSize: 12, fontWeight: 500, color: '#475569' }}>{label}</span>
    </div>
  );
};
