from flask import Flask, request, jsonify

app = Flask(__name__)

@app.get("/health")
def health():
    return {"status": "healthy", "service": "order-service"}

@app.post("/api/orders")
def create_order():
    data = request.get_json()
    new_order = {
        "id": 42,
        "productId": data.get("productId"),
        "status": "created"
    }
    return jsonify(new_order), 201

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)