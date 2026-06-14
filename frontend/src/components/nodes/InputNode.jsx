import { useState } from 'react';
import { BaseNode, fieldLabel, fieldInput, fieldSelect } from './base';
import { INPUT_NODE_HANDLES } from '../../constants/nodes';

export const InputNode = ({ id, data }) => {
    const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
    const [inputType, setInputType] = useState(data.inputType || 'Text');

    return (
        <BaseNode id={id} nodeType="input" title="Input" outputHandles={INPUT_NODE_HANDLES.outputs}>
            <div>
                {fieldLabel('Name')}
                {fieldInput({ type: 'text', value: currName, onChange: (e) => setCurrName(e.target.value) })}
            </div>
            <div>
                {fieldLabel('Type')}
                {fieldSelect({
                    value: inputType,
                    onChange: (e) => setInputType(e.target.value),
                    children: (
                        <>
                            <option value="Text">Text</option>
                            <option value="File">File</option>
                        </>
                    ),
                })}
            </div>
        </BaseNode>
    );
};
