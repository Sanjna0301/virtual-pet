from flask import Flask, request, jsonify, send_from_directory
import os

app = Flask(__name__, static_folder='.', static_url_path='')

pets = {}

def ensure_pet(name):
    if name not in pets:
        pets[name] = {'hunger': 5, 'happiness': 5, 'sleepy': False, 'alive': True}
    return pets[name]

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/api/action', methods=['POST'])
def action():
    data = request.get_json() or {}
    name = data.get('name')
    act = data.get('action')
    if not name or not act:
        return jsonify({'message': 'name and action required'}), 400

    pet = ensure_pet(name)

    if not pet['alive']:
        return jsonify({'message': f"{name} is no longer with us."})

    if act == 'feed':
        pet['hunger'] = max(0, pet['hunger'] - 2)
        return jsonify({'message': f'You feed {name}.'})
    elif act == 'play':
        pet['happiness'] = min(10, pet['happiness'] + 2)
        return jsonify({'message': f'You play with {name}.'})
    elif act == 'sleep':
        pet['sleepy'] = False
        return jsonify({'message': f'{name} is now sleeping.'})
    elif act == 'status':
        return jsonify({'message': f"{name} — hunger: {pet['hunger']}, happiness: {pet['happiness']}."})
    elif act == 'exit':
        pet['alive'] = False
        return jsonify({'message': f'Goodbye {name}, will miss you.'})
    else:
        return jsonify({'message': 'wrong choice'})

if __name__ == '__main__':
    # app.run(debug=True)
      port = int(os.environ.get("PORT", 5000))
      app.run(host="0.0.0.0", port=port)
    

    