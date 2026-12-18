FROM oven/bun:1 AS web
WORKDIR /web
COPY frontend/package.json frontend/bun.lock ./
RUN bun install --frozen-lockfile
COPY frontend/ ./
RUN bun run build

FROM golang:1.27-alpine AS api
WORKDIR /src
COPY backend/go.mod backend/go.sum ./
RUN go mod download
COPY backend/ ./
RUN CGO_ENABLED=0 GOOS=linux go build -trimpath -ldflags="-s -w" -o /out/api ./cmd/api \
    && mkdir -p /out/data

FROM gcr.io/distroless/static-debian12:nonroot
WORKDIR /app
COPY --from=api /out/api /app/api
COPY --from=api --chown=nonroot:nonroot /out/data /app/data
COPY --from=web /web/dist /app/public
ENV PORT=8080 \
    STATIC_DIR=/app/public \
    DB_PATH=/app/data/eneba.db
EXPOSE 8080
USER nonroot:nonroot
ENTRYPOINT ["/app/api"]
