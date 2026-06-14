import { useState } from 'react';
import { BaseNode, fieldLabel, fieldInput, fieldSelect } from './base';
import { FILTER_NODE_HANDLES } from '../../constants/nodes';

export const FilterNode = ({ id, data }) => {
    const [field, setField] = useState(data?.field || '');
    const [operator, setOperator] = useState(data?.operator || 'eq');
    const [value, setValue] = useState(data?.value || '');

    return (
        <BaseNode id={id} nodeType="filter" title="Filter" inputHandles={FILTER_NODE_HANDLES.inputs} outputHandles={FILTER_NODE_HANDLES.outputs}>
            <div>
                {fieldLabel('Field')}
                {fieldInput({ type: 'text', value: field, onChange: (e) => setField(e.target.value), placeholder: 'e.g. status' })}
            </div>
            <div>
                {fieldLabel('Operator')}
                {fieldSelect({
                    value: operator,
                    onChange: (e) => setOperator(e.target.value),
                    children: (
                        <>
                            <option value="eq">equals</option>
                            <option value="neq">not equals</option>
                            <option value="gt">greater than</option>
                            <option value="lt">less than</option>
                            <option value="contains">contains</option>
                        </>
                    ),
                })}
            </div>
            <div>
                {fieldLabel('Value')}
                {fieldInput({ type: 'text', value, onChange: (e) => setValue(e.target.value), placeholder: 'compare value' })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                <span>↑ pass</span>
                <span>↓ fail</span>
            </div>
        </BaseNode>
    );
};
