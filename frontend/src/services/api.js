const BASE_URL = 'http://127.0.0.1:8000';

export async function parsePipeline(nodes, edges) {
    const res = await fetch(`${BASE_URL}/pipelines/parse`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
    });
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    return res.json();
}
