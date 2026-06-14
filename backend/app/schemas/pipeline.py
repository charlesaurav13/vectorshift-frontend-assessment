from pydantic import BaseModel
from typing import Any


class Pipeline(BaseModel):
    nodes: list[dict[str, Any]]
    edges: list[dict[str, Any]]


class PipelineResult(BaseModel):
    num_nodes: int
    num_edges: int
    is_dag: bool
