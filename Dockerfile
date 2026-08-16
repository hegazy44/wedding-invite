# Multi-stage build: compiles the Angular frontend, copies it into the
# Spring Boot backend's static resources, then builds a single runnable jar.
# The final image only needs a JRE - everything is served from one process/port.

# ---- Stage 1: build Angular ----
FROM node:22-slim AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci
COPY frontend/ ./
RUN npx ng build --configuration production

# ---- Stage 2: build Spring Boot ----
FROM maven:3.9-eclipse-temurin-21 AS backend-build
WORKDIR /app/backend
COPY backend/pom.xml ./
RUN mvn -q -B dependency:go-offline
COPY backend/src ./src
COPY --from=frontend-build /app/frontend/dist/frontend/browser ./src/main/resources/static
RUN mvn -q -B clean package -DskipTests

# ---- Stage 3: runtime ----
FROM eclipse-temurin:21-jre-jammy
WORKDIR /app
COPY --from=backend-build /app/backend/target/wedding-invite.jar ./app.jar

# Persist the H2 database file and uploaded photos/videos outside the container.
VOLUME ["/app/data"]
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
