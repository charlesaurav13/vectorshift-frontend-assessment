import { Handle, Position } from 'reactflow';
import { useStore } from '../../../store';
import { NODE_COLORS } from '../../../styles/theme';
import { TbX } from 'react-icons/tb';

export const BaseNode = ({
  id,
  nodeType = 'default',
  title,
  inputHandles = [],
  outputHandles = [],
  children,
  style = {},
}) => {
  const colors = NODE_COLORS[nodeType] || NODE_COLORS.default;
  const deleteNode = useStore((s) => s.deleteNode);

  const spacing = (index, total) =>
    total === 1 ? '50%' : `${((index + 1) / (total + 1)) * 100}%`;

  return (
    <div style={{
      background: '#ffffff',
      border: `1px solid ${colors.border}`,
      borderTop: `3px solid ${colors.header}`,
      borderRadius: 12,
      minWidth: 230,
      boxShadow: '0 2px 16px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.05)',
      fontFamily: 'Inter, sans-serif',
      fontSize: 12,
      color: '#1e293b',
      ...style,
    }}>

      {/* Input handles */}
      {inputHandles.map((h, i) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={`${id}-${h.id}`}
          title={h.label || h.id}
          style={{
            width: 10, height: 10,
            background: '#ffffff',
            border: `2px solid ${colors.header}`,
            borderRadius: '50%',
            top: spacing(i, inputHandles.length),
            ...h.style,
          }}
        />
      ))}

      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '9px 12px 8px',
        borderBottom: `1px solid ${colors.border}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: colors.header,
          }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: '#1e293b', letterSpacing: '0.01em' }}>
            {title}
          </span>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); deleteNode(id); }}
          style={{
            background: 'transparent', border: 'none',
            color: '#cbd5e1', cursor: 'pointer',
            padding: 2, borderRadius: 4, lineHeight: 0,
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#94a3b8')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#cbd5e1')}
        >
          <TbX size={13} />
        </button>
      </div>

      {/* Body */}
      <div style={{ padding: '10px 12px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {children}
      </div>

      {/* Output handles */}
      {outputHandles.map((h, i) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={`${id}-${h.id}`}
          title={h.label || h.id}
          style={{
            width: 10, height: 10,
            background: '#ffffff',
            border: `2px solid ${colors.header}`,
            borderRadius: '50%',
            top: spacing(i, outputHandles.length),
            ...h.style,
          }}
        />
      ))}
    </div>
  );
};

export const fieldLabel = (text) => (
  <span style={{ fontSize: 11, fontWeight: 500, color: '#94a3b8', display: 'block', marginBottom: 3 }}>
    {text}
  </span>
);

export const fieldInput = (props) => (
  <input
    {...props}
    style={{
      background: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: 6,
      color: '#1e293b',
      padding: '5px 9px',
      fontSize: 12,
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      transition: 'border-color 0.15s',
      ...props.style,
    }}
    onFocus={(e) => { e.target.style.borderColor = '#6366f1'; props.onFocus?.(e); }}
    onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; props.onBlur?.(e); }}
  />
);

export const fieldSelect = (props) => (
  <select
    {...props}
    style={{
      background: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: 6,
      color: '#1e293b',
      padding: '5px 9px',
      fontSize: 12,
      outline: 'none',
      width: '100%',
      boxSizing: 'border-box',
      cursor: 'pointer',
      ...props.style,
    }}
  />
);
