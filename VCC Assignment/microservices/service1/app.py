from flask import Flask, jsonify
import requests

app = Flask(__name__)

# IMPORTANT: Change this IP to your VM2's actual IP address
VM2_IP = "192.168.29.253"
VM2_PORT = "5001"

@app.route('/')
def home():
    return jsonify({
        "service": "Service 1",
        "status": "running",
        "host": "VM1"
    })

@app.route('/health')
def health():
    return jsonify({"status": "healthy"})

@app.route('/get-data-from-service2')
def get_data_from_service2():
    """
    This endpoint calls Service 2 running on VM2
    and returns the response back to the caller
    """
    try:
        # Call Service 2's /get-name endpoint
        response = requests.get(f"http://{VM2_IP}:{VM2_PORT}/get-name")
        data = response.text
        
        return jsonify({
            "message": "Successfully fetched from Service 2",
            "data_from_service2": data,
            "source": "VM1 -> VM2"
        })
    except requests.exceptions.ConnectionError:
        return jsonify({
            "error": "Could not connect to Service 2",
            "details": f"Make sure Service 2 is running on {VM2_IP}:{VM2_PORT}"
        }), 500

if __name__ == '__main__':
    # Run on all interfaces so it's accessible from outside
    app.run(host='0.0.0.0', port=5000, debug=True)
