# Dockerfile local
FROM golang:1.24-bookworm

RUN apt-get update && apt-get install -y --no-install-recommends curl \
  && rm -rf /var/lib/apt/lists/*

# Install Air untuk Hot Reload
RUN go install github.com/air-verse/air@latest

WORKDIR /app

ENV CGO_ENABLED=0

COPY go.mod go.sum ./
RUN go mod download

COPY . .

EXPOSE 3000

# Ubah CMD menggunakan air, bukan go run
CMD ["air", "-c", ".air.toml"]