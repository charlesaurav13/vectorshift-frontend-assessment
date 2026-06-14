from fastapi import APIRouter
from app.schemas.pipeline import Pipeline, PipelineResult
from app.services.pipeline_service import check_is_dag

router = APIRouter()


@router.post("/parse", response_model=PipelineResult)
def parse_pipeline(pipeline: Pipeline):
    return PipelineResult(
        num_nodes=len(pipeline.nodes),
        num_edges=len(pipeline.edges),
        is_dag=check_is_dag(pipeline.nodes, pipeline.edges),
    )
