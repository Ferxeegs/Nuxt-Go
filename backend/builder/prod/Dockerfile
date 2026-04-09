# Dockerfile prod
FROM golang:1.24-bookworm AS builder

WORKDIR /src

COPY go.mod go.sum ./
RUN go mod download

COPY . .

RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-w -s" -o /out/go-base .

FROM alpine:3.21

# Buat group dan user non-root bernama 'appuser'
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

RUN apk add --no-cache ca-certificates tzdata

WORKDIR /app

COPY --from=builder /out/go-base ./main
COPY templates ./templates

# Ubah kepemilikan file ke appuser
RUN chown -R appuser:appgroup /app

# Gunakan user non-root tersebut
USER appuser

EXPOSE 3000

CMD ["./main", "serve"]