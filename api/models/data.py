from typing import List
from pydantic import BaseModel




class ColumnName(BaseModel):
  column_name:str
  description:str

class VisualizationData(BaseModel):
  column_name_first:str
  column_name_second:str
  description:str

class ListColumns(BaseModel):
  columns:List[ColumnName]
  visualization:List[VisualizationData]




