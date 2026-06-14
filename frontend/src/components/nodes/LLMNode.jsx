import { useState } from 'react';
import { BaseNode, fieldLabel, fieldSelect } from './base';
import { LLM_NODE_HANDLES } from '../../constants/nodes';

export const LLMNode = ({ id, data }) => {
    const [model, setModel] = useState(data?.model || 'gpt-4o');

    return (
        <BaseNode id={id} nodeType="llm" title="LLM" inputHandles={LLM_NODE_HANDLES.inputs} outputHandles={LLM_NODE_HANDLES.outputs}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94a3b8', marginBottom: 2 }}>
                <span>system</span>
                <span>prompt</span>
            </div>
            <div>
                {fieldLabel('Model')}
                {fieldSelect({
                    value: model,
                    onChange: (e) => setModel(e.target.value),
                    children: (
                        <>
                            <option value="gpt-4o">GPT-4o</option>
                            <option value="gpt-4o-mini">GPT-4o Mini</option>
                            <option value="claude-sonnet-4-6">Claude Sonnet 4.6</option>
                            <option value="claude-haiku-4-5">Claude Haiku 4.5</option>
                        </>
                    ),
                })}
            </div>
        </BaseNode>
    );
};
