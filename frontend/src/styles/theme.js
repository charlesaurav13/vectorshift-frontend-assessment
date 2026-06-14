export const NODE_COLORS = {
    input:     { header: '#6366f1', border: '#e0e7ff', bg: '#ffffff', dot: '#6366f1' },
    output:    { header: '#0ea5e9', border: '#e0f2fe', bg: '#ffffff', dot: '#0ea5e9' },
    llm:       { header: '#8b5cf6', border: '#ede9fe', bg: '#ffffff', dot: '#8b5cf6' },
    text:      { header: '#10b981', border: '#d1fae5', bg: '#ffffff', dot: '#10b981' },
    note:      { header: '#f59e0b', border: '#fef3c7', bg: '#ffffff', dot: '#f59e0b' },
    filter:    { header: '#ef4444', border: '#fee2e2', bg: '#ffffff', dot: '#ef4444' },
    transform: { header: '#3b82f6', border: '#dbeafe', bg: '#ffffff', dot: '#3b82f6' },
    merge:     { header: '#a855f7', border: '#f3e8ff', bg: '#ffffff', dot: '#a855f7' },
    api:       { header: '#14b8a6', border: '#ccfbf1', bg: '#ffffff', dot: '#14b8a6' },
    default:   { header: '#94a3b8', border: '#f1f5f9', bg: '#ffffff', dot: '#94a3b8' },
};

export const NODE_ACCENT = {
    customInput:  NODE_COLORS.input.header,
    llm:          NODE_COLORS.llm.header,
    customOutput: NODE_COLORS.output.header,
    text:         NODE_COLORS.text.header,
    note:         NODE_COLORS.note.header,
    filter:       NODE_COLORS.filter.header,
    transform:    NODE_COLORS.transform.header,
    merge:        NODE_COLORS.merge.header,
    api:          NODE_COLORS.api.header,
};

export const MINIMAP_COLORS = {
    customInput:  NODE_COLORS.input.header,
    customOutput: NODE_COLORS.output.header,
    llm:          NODE_COLORS.llm.header,
    text:         NODE_COLORS.text.header,
    note:         NODE_COLORS.note.header,
    filter:       NODE_COLORS.filter.header,
    transform:    NODE_COLORS.transform.header,
    merge:        NODE_COLORS.merge.header,
    api:          NODE_COLORS.api.header,
};
