import { useState, useEffect } from 'react';
import { useUpdateNodeInternals } from 'reactflow';
import { BaseNode, fieldLabel, fieldSelect } from './base';
import { MERGE_NODE_HANDLES } from '../../constants/nodes';

export const MergeNode = ({ id, data }) => {
    const [inputCount, setInputCount] = useState(data?.inputCount || 2);
    const [strategy, setStrategy] = useState(data?.strategy || 'concat');
    const updateNodeInternals = useUpdateNodeInternals();

    useEffect(() => {
        updateNodeInternals(id);
    }, [inputCount, id, updateNodeInternals]);

    const inputHandles = Array.from({ length: inputCount }, (_, i) => ({
        id: `input_${i + 1}`,
        label: `input ${i + 1}`,
    }));

    return (
        <BaseNode id={id} nodeType="merge" title="Merge" inputHandles={inputHandles} outputHandles={MERGE_NODE_HANDLES.outputs}>
            <div>
                {fieldLabel('Inputs')}
                {fieldSelect({
                    value: inputCount,
                    onChange: (e) => setInputCount(Number(e.target.value)),
                    children: (
                        <>
                            <option value={2}>2</option>
                            <option value={3}>3</option>
                            <option value={4}>4</option>
                        </>
                    ),
                })}
            </div>
            <div>
                {fieldLabel('Strategy')}
                {fieldSelect({
                    value: strategy,
                    onChange: (e) => setStrategy(e.target.value),
                    children: (
                        <>
                            <option value="concat">Concatenate</option>
                            <option value="join_newline">Join (newline)</option>
                            <option value="join_comma">Join (comma)</option>
                            <option value="array">As array</option>
                        </>
                    ),
                })}
            </div>
        </BaseNode>
    );
};
