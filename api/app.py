import os
import json
import pandas as pd
import numpy as np
from dotenv import load_dotenv
from openai import OpenAI
from .models.data import ListColumns

# from logging.config import Logger

# logger = Logger(name="CSV",level=0)

load_dotenv(override=True)

def read_csv(file_path:str):
  """
  Returns the columns from .xlsx
  """
  context = {}
  path,extension = os.path.splitext(file_path)
  file_name = os.path.basename(path)
  print(f"extension -{extension}, filename {file_name}")
  if extension == '.xlsx':
    df = pd.read_excel(file_path)
  # logger.info(df.head())
    print(df.head())
    listed_columns = df.columns
    print(f"There are {len(listed_columns)} columns, Columns names {listed_columns}")
    context["file_name"] = file_name
    context["extension"] = extension
    context["list_columns"] = listed_columns
    context["sample_data"] = df.head()
    return context

def column_analysis(context:dict):
  columns = context.get("list_columns")
  sample_data = context.get("sample_data")
  # print(columns,sample_data)
  prompt = f"""
  You are an senior data scientist and you need to find the columns that can show the potential visulization and further feature engineering. You will be given the coumns names and the columns data examples so that you can provide the reason and column name for the visulaization you need to have at least two columns name that can be shown like line chart, histogram etc.
  Columns are {columns} \n\n
  Sample data {sample_data}
  """
  # print(prompt)

  client = OpenAI(
      api_key=os.environ.get("GROQ_API_KEY"),
      base_url="https://api.groq.com/openai/v1",
  )

  response = client.chat.completions.create(
      messages=[
        {"role":"user","content":prompt}
      ],
      model="meta-llama/llama-4-scout-17b-16e-instruct",
      response_format={
        "type": "json_schema",
        "json_schema": {
            "name": "support_ticket_classification",
            "schema": ListColumns.model_json_schema()
        }
      }
        )
  raw_result = json.loads(response.choices[0].message.content or "{}")
  result = ListColumns.model_validate(raw_result)
  # print(result.model_dump_json(indent=2))

  return result.model_dump_json(indent=2)




if __name__ == "__main__":
  data = read_csv(file_path="D:\ecommerce_finance_analyzer\samples\Retail-Store-Transactions.xlsx")
  # print((data))
  print(column_analysis(data))
  