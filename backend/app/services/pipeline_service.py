def check_is_dag(nodes: list[dict], edges: list[dict]) -> bool:
    node_ids = {n["id"] for n in nodes}
    adj: dict[str, list[str]] = {nid: [] for nid in node_ids}

    for edge in edges:
        src, tgt = edge.get("source"), edge.get("target")
        if src in adj and tgt in adj:
            adj[src].append(tgt)

    color = {nid: 0 for nid in node_ids}

    def has_cycle(node: str) -> bool:
        color[node] = 1
        for neighbor in adj[node]:
            if color[neighbor] == 1:
                return True
            if color[neighbor] == 0 and has_cycle(neighbor):
                return True
        color[node] = 2
        return False

    return not any(has_cycle(nid) for nid in node_ids if color[nid] == 0)
