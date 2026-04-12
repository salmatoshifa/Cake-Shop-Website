from flask import Flask, request, jsonify, render_template
import json

app = Flask(__name__)

# In-memory storage for orders (use a database in production)
orders = []

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/orders', methods=['POST'])
def create_order():
    data = request.get_json()
    order = {
        'id': len(orders) + 1,
        'items': data['items'],
        'total': data['total'],
        'status': 'pending'
    }
    orders.append(order)
    return jsonify({'order_id': order['id'], 'message': 'Order created successfully'})

@app.route('/api/orders/<int:order_id>', methods=['GET'])
def get_order(order_id):
    order = next((o for o in orders if o['id'] == order_id), None)
    if order:
        return jsonify(order)
    return jsonify({'error': 'Order not found'}), 404

@app.route('/api/payment', methods=['POST'])
def process_payment():
    data = request.get_json()
    # Simulate payment processing
    # In real implementation, integrate with PayPal API
    return jsonify({'status': 'success', 'message': 'Payment processed'})

if __name__ == '__main__':
    app.run(debug=True)
