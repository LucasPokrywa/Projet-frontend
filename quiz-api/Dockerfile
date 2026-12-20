FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .
RUN python -m pip install -r requirements.txt

COPY . .
CMD ["python", "-m", "gunicorn", "--bind", "0.0.0.0:5000", "app:app"]