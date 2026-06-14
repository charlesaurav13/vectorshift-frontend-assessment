import { useState, useMemo, useRef, useEffect } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './base';
import { extractVariables } from '../../utils/variables';

const canvas = document.createElement('canvas');
function measureTextWidth(text, font = '12px monospace') {
    const ctx = canvas.getContext('2d');
    ctx.font = font;
    return Math.max(...text.split('\n').map((line) => ctx.measureText(line).width));
}

export const TextNode = ({ id, data }) => {
    const [currText, setCurrText] = useState(data?.text || '{{input}}');
    const textareaRef = useRef(null);
    const updateNodeInternals = useUpdateNodeInternals();

    const variables = useMemo(() => extractVariables(currText), [currText]);

    useEffect(() => {
        const el = textareaRef.current;
        if (!el) return;
        el.style.height = 'auto';
        el.style.height = `${el.scrollHeight}px`;
    }, [currText]);

    const dynamicWidth = useMemo(() => {
        const measured = measureTextWidth(currText);
        return Math.max(220, Math.min(480, measured + 60));
    }, [currText]);

    useEffect(() => {
        updateNodeInternals(id);
    }, [variables.length, id, updateNodeInternals]);

    const inputHandles = variables.map((v) => ({ id: v, label: v }));
    const outputHandles = [{ id: 'output', label: 'output' }];

    return (
        <BaseNode
            id={id}
            nodeType="text"
            title="Text"
            inputHandles={inputHandles}
            outputHandles={outputHandles}
            style={{ width: dynamicWidth }}
        >
            {variables.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 4 }}>
                    {variables.map((v) => (
                        <span
                            key={v}
                            style={{
                                background: '#064e3b',
                                color: '#6ee7b7',
                                borderRadius: 4,
                                padding: '1px 6px',
                                fontSize: 10,
                                fontFamily: 'monospace',
                            }}
                        >
                            {`{{${v}}}`}
                        </span>
                    ))}
                </div>
            )}
            <textarea
                ref={textareaRef}
                value={currText}
                onChange={(e) => setCurrText(e.target.value)}
                rows={2}
                style={{
                    background: '#0f1117',
                    border: '1px solid #374151',
                    borderRadius: 5,
                    color: '#e2e8f0',
                    padding: '6px 8px',
                    fontSize: 12,
                    outline: 'none',
                    width: '100%',
                    boxSizing: 'border-box',
                    resize: 'none',
                    fontFamily: 'monospace',
                    lineHeight: 1.5,
                    overflow: 'hidden',
                }}
            />
        </BaseNode>
    );
};
