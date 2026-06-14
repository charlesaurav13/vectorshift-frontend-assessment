import { TbLogin2, TbLogout2, TbBrain, TbFileText, TbNote, TbFilter, TbTransform, TbGitMerge, TbApi } from 'react-icons/tb';

export const TOOLBAR_NODES = [
    { type: 'customInput',  label: 'Input',     icon: TbLogin2 },
    { type: 'customOutput', label: 'Output',    icon: TbLogout2 },
    { type: 'llm',          label: 'LLM',       icon: TbBrain },
    { type: 'text',         label: 'Text',      icon: TbFileText },
    { type: 'note',         label: 'Note',      icon: TbNote },
    { type: 'filter',       label: 'Filter',    icon: TbFilter },
    { type: 'transform',    label: 'Transform', icon: TbTransform },
    { type: 'merge',        label: 'Merge',     icon: TbGitMerge },
    { type: 'api',          label: 'API Call',  icon: TbApi },
];
