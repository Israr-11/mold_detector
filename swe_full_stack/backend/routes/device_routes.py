from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from models.device import Device
from config.database import get_db

router = APIRouter()

@router.post("/devices", response_model=dict)
async def create_device(
    device_uid: str,
    name: str,
    location: str = None,
    db: Session = Depends(get_db)
):
    """
    **Create New Device**
    
    Register a new ESP32 device in the system.
    """
    device = Device(
        device_uid=device_uid,
        name=name,
        location=location,
        is_active=True
    )
    db.add(device)
    db.commit()
    db.refresh(device)
    
    return {
        "message": "Device created successfully",
        "device": device.to_dict()
    }

@router.get("/devices", response_model=dict)
async def list_devices(db: Session = Depends(get_db)):
    """**List All Devices**"""
    devices = db.query(Device).all()
    return {
        "devices": [d.to_dict() for d in devices]
    }