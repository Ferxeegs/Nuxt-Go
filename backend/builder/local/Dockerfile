# Development: source di-mount dari host; Air untuk hot reload.
FROM golang:1.24-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends curl \
  && rm -rf /var/lib/apt/lists/*

# Air: @latest (v1.65+) membutuhkan Go 1.25 — pin ke v1.61.0 agar cocok dengan Go 1.24 di image.
RUN go install github.com/air-verse/air@v1.61.0

WORKDIR /app

ENV CGO_ENABLED=0

COPY go.mod go.sum ./
RUN go mod download

COPY . .

EXPOSE 3000

CMD ["air", "-c", ".air.toml"]
