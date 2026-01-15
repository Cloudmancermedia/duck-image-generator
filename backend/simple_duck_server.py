"""
Simple Duck Generator Server - Serves pre-generated fallback ducks
No external dependencies needed beyond Flask
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import base64
import os
import glob
import random

app = Flask(__name__)
CORS(app)


@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "Quack! Duck generator is ready!"})


@app.route('/api/duck/generate', methods=['POST'])
def generate_duck():
    """
    Generate a duck image (serves pre-generated fallback ducks)
    
    Request body:
    {
        "description": "a duck wearing sunglasses"
    }
    """
    try:
        data = request.get_json()
        
        if not data or 'description' not in data:
            return jsonify({
                "error": "Quack! Please provide a duck description.",
                "message": "Missing 'description' field in request"
            }), 400
        
        description = data['description']
        
        # Validate that description mentions duck
        if 'duck' not in description.lower():
            return jsonify({
                "error": "Quack quack! That doesn't sound like a duck...",
                "message": "Description must include the word 'duck'"
            }), 400
        
        # Get a random fallback duck
        image_data = get_fallback_duck()
        
        if image_data:
            return jsonify({
                "image": image_data,
                "message": "Quack quack! Your duck is ready!",
                "prompt_used": description,
                "is_fallback": True,
                "success": True
            })
        else:
            return jsonify({
                "error": "Quack! No ducks available right now...",
                "message": "No fallback ducks found",
                "success": False
            }), 500
    
    except Exception as e:
        print(f"❌ Error: {e}")
        return jsonify({
            "error": "Quack! Something went wrong...",
            "message": str(e),
            "success": False
        }), 500


def get_fallback_duck():
    """Get a random fallback duck image"""
    output_dir = os.path.join(os.path.dirname(__file__), 'output')
    png_files = glob.glob(os.path.join(output_dir, '*.png'))
    
    if not png_files:
        return None
    
    random_duck = random.choice(png_files)
    
    try:
        with open(random_duck, 'rb') as f:
            image_data = base64.b64encode(f.read()).decode('utf-8')
        return f"data:image/png;base64,{image_data}"
    except Exception as e:
        print(f"❌ Error reading duck: {e}")
        return None


if __name__ == '__main__':
    port = 8081
    output_dir = os.path.join(os.path.dirname(__file__), 'output')
    fallback_count = len(glob.glob(os.path.join(output_dir, '*.png')))
    
    print("\n" + "="*50)
    print("🦆 Simple Duck Generator Server")
    print("="*50)
    print(f"✅ Starting on port {port}...")
    print(f"🦆 Fallback ducks available: {fallback_count}")
    print(f"✅ Ready to serve ducks!")
    print(f"\n🔗 Health: http://localhost:{port}/health")
    print(f"🔗 Generate: http://localhost:{port}/api/duck/generate")
    print("="*50 + "\n")
    
    app.run(host='0.0.0.0', port=port, debug=False)
