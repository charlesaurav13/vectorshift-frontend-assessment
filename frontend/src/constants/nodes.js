export const INPUT_NODE_HANDLES = {
    outputs: [{ id: 'value', label: 'value' }],
};

export const OUTPUT_NODE_HANDLES = {
    inputs: [{ id: 'value', label: 'value' }],
};

export const LLM_NODE_HANDLES = {
    inputs: [
        { id: 'system', label: 'system', style: { top: '33%' } },
        { id: 'prompt', label: 'prompt', style: { top: '67%' } },
    ],
    outputs: [{ id: 'response', label: 'response' }],
};

export const FILTER_NODE_HANDLES = {
    inputs:  [{ id: 'data', label: 'data' }],
    outputs: [
        { id: 'pass', label: 'pass', style: { top: '35%' } },
        { id: 'fail', label: 'fail', style: { top: '65%' } },
    ],
};

export const TRANSFORM_NODE_HANDLES = {
    inputs:  [{ id: 'input',  label: 'input' }],
    outputs: [{ id: 'output', label: 'output' }],
};

export const MERGE_NODE_HANDLES = {
    outputs: [{ id: 'merged', label: 'merged' }],
};

export const API_NODE_HANDLES = {
    inputs:  [{ id: 'params', label: 'params' }],
    outputs: [
        { id: 'response', label: 'response', style: { top: '40%' } },
        { id: 'error',    label: 'error',    style: { top: '70%' } },
    ],
};
