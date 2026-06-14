import { useState } from 'react';
import { BaseNode, fieldLabel, fieldSelect } from './base';
import { TRANSFORM_NODE_HANDLES } from '../../constants/nodes';

export const TransformNode = ({ id, data }) => {
    const [transform, setTransform] = useState(data?.transform || 'uppercase');

    return (
        <BaseNode id={id} nodeType="transform" title="Transform" inputHandles={TRANSFORM_NODE_HANDLES.inputs} outputHandles={TRANSFORM_NODE_HANDLES.outputs}>
            <div>
                {fieldLabel('Operation')}
                {fieldSelect({
                    value: transform,
                    onChange: (e) => setTransform(e.target.value),
                    children: (
                        <>
                            <option value="uppercase">Uppercase</option>
                            <option value="lowercase">Lowercase</option>
                            <option value="trim">Trim whitespace</option>
                            <option value="reverse">Reverse</option>
                            <option value="json_parse">JSON Parse</option>
                            <option value="json_stringify">JSON Stringify</option>
                        </>
                    ),
                })}
            </div>
        </BaseNode>
    );
};
