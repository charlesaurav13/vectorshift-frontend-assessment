import { useState } from 'react';
import { BaseNode, fieldLabel, fieldInput, fieldSelect } from './base';
import { OUTPUT_NODE_HANDLES } from '../../constants/nodes';

export const OutputNode = ({ id, data }) => {
    const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
    const [outputType, setOutputType] = useState(data.outputType || 'Text');

    return (
        <BaseNode id={id} nodeType="output" title="Output" inputHandles={OUTPUT_NODE_HANDLES.inputs}>
            <div>
                {fieldLabel('Name')}
                {fieldInput({ type: 'text', value: currName, onChange: (e) => setCurrName(e.target.value) })}
            </div>
            <div>
                {fieldLabel('Type')}
                {fieldSelect({
                    value: outputType,
                    onChange: (e) => setOutputType(e.target.value),
                    children: (
                        <>
                            <option value="Text">Text</option>
                            <option value="Image">Image</option>
                        </>
                    ),
                })}
            </div>
        </BaseNode>
    );
};
