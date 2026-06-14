import { useState } from 'react';
import { useStore } from '../store';
import { shallow } from 'zustand/shallow';
import { parsePipeline } from '../services/api';
import { TbPlayerPlay, TbLoader2 } from 'react-icons/tb';
import toast from 'react-hot-toast';

const selector = (state) => ({ nodes: state.nodes, edges: state.edges });

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (nodes.length === 0) {
      toast('Pipeline is empty. Add some nodes first.', { icon: '⚠️' });
      return;
    }
    setLoading(true);
    try {
      const { num_nodes, num_edges, is_dag } = await parsePipeline(nodes, edges);
      toast.success(
        `${num_nodes} nodes · ${num_edges} edges · DAG: ${is_dag}`,
        { duration: 4000 }
      );
    } catch (err) {
      toast.error('Failed to reach backend. Is it running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      padding: '10px 20px',
      background: '#ffffff',
      borderTop: '1px solid #e2e8f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
    }}>
      <span style={{ fontSize: 12, color: '#94a3b8', position: 'absolute', left: 20 }}>
        {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
      </span>
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          display: 'flex', alignItems: 'center', gap: 7,
          background: loading ? '#e0e7ff' : '#6366f1',
          color: loading ? '#6366f1' : '#ffffff',
          border: 'none',
          borderRadius: 8,
          padding: '8px 18px',
          fontSize: 13,
          fontWeight: 600,
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: loading ? 'none' : '0 2px 12px rgba(99,102,241,0.3)',
          transition: 'all 0.2s ease',
          fontFamily: 'Inter, sans-serif',
        }}
        onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = '#4f46e5'; }}
        onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = '#6366f1'; }}
      >
        {loading ? <TbLoader2 size={15} /> : <TbPlayerPlay size={15} />}
        {loading ? 'Analyzing…' : 'Run Pipeline'}
      </button>
    </div>
  );
};
