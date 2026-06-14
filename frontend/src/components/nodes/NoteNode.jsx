import { useState } from 'react';
import { BaseNode } from './base';

export const NoteNode = ({ id, data }) => {
    const [text, setText] = useState(data?.text || 'Add a note...');

    return (
        <BaseNode id={id} nodeType="note" title="Note">
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                style={{
                    background: '#1c1a0d',
                    border: '1px solid #92400e',
                    borderRadius: 5,
                    color: '#fde68a',
                    padding: '6px 8px',
                    fontSize: 12,
                    outline: 'none',
                    width: '100%',
                    boxSizing: 'border-box',
                    resize: 'vertical',
                    fontFamily: 'monospace',
                    lineHeight: 1.5,
                }}
            />
        </BaseNode>
    );
};
