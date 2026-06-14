import { InputNode }     from '../components/nodes/InputNode';
import { LLMNode }       from '../components/nodes/LLMNode';
import { OutputNode }    from '../components/nodes/OutputNode';
import { TextNode }      from '../components/nodes/TextNode';
import { NoteNode }      from '../components/nodes/NoteNode';
import { FilterNode }    from '../components/nodes/FilterNode';
import { TransformNode } from '../components/nodes/TransformNode';
import { MergeNode }     from '../components/nodes/MergeNode';
import { APINode }       from '../components/nodes/APINode';

export const GRID_SIZE = 20;

export const PRO_OPTIONS = { hideAttribution: true };

export const NODE_TYPES = {
    customInput:  InputNode,
    llm:          LLMNode,
    customOutput: OutputNode,
    text:         TextNode,
    note:         NoteNode,
    filter:       FilterNode,
    transform:    TransformNode,
    merge:        MergeNode,
    api:          APINode,
};
