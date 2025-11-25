# Build stage
FROM golang:1.21 AS build
WORKDIR /app
COPY . .
RUN go build -o app

# Runtime stage
FROM gcr.io/distroless/base-debian12
WORKDIR /app
COPY --from=build /app/app .
EXPOSE 8080
CMD ["./app"]
