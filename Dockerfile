FROM python:3.14.3

WORKDIR /app

COPY backend /app/backend
COPY frontend/build /app/frontend/build

RUN pip install flask flask_sqlalchemy flask_cors

EXPOSE 5000

CMD ["python", "backend/app.py"]