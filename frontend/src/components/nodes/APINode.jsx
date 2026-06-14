import { useState } from 'react';
import { BaseNode, fieldLabel, fieldInput, fieldSelect } from './base';
import { API_NODE_HANDLES } from '../../constants/nodes';

export const APINode = ({ id, data }) => {
    const [url, setUrl] = useState(data?.url || '');
    const [method, setMethod] = useState(data?.method || 'GET');

    return (
        <BaseNode id={id} nodeType="api" title="API Call" inputHandles={API_NODE_HANDLES.inputs} outputHandles={API_NODE_HANDLES.outputs}>
            <div>
                {fieldLabel('Method')}
                {fieldSelect({
                    value: method,
                    onChange: (e) => setMethod(e.target.value),
                    children: (
                        <>
                            <option value="GET">GET</option>
                            <option value="POST">POST</option>
                            <option value="PUT">PUT</option>
                            <option value="DELETE">DELETE</option>
                        </>
                    ),
                })}
            </div>
            <div>
                {fieldLabel('URL')}
                {fieldInput({ type: 'text', value: url, onChange: (e) => setUrl(e.target.value), placeholder: '' })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                <span>↑ response</span>
                <span>↓ error</span>
            </div>
        </BaseNode>
    );
};
