'''from fastapi import APIRouter
from services.database_service import get_scans_by_user_id

router = APIRouter(prefix="/history", tags=["History"])


@router.get("/{user_id}")
def history(user_id: str):
    scans = get_scans_by_user_id(user_id)
    return {"user_id": user_id, "history": scans}
    '''

from fastapi import APIRouter

router = APIRouter(prefix="/history", tags=["History"])


@router.get("/{user_id}")
def history(user_id: str):
    return {
        "user_id": user_id,
        "history": [
            {
                "scan_id": "001",
                "prediction": "PNEUMONIA",
                "confidence": 96.4,
                "image_url": "uploads/xrays/sample1.jpg"
            },
            {
                "scan_id": "002",
                "prediction": "NORMAL",
                "confidence": 91.2,
                "image_url": "uploads/xrays/sample2.jpg"
            }
        ]
    }