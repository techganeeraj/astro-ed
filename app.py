from flask import Flask, render_template, request, redirect, url_for, jsonify
import os
import google.generativeai as genai
from datetime import datetime

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'  # Change this in production

# Configure Gemini Pro
api_key = os.environ.get('GEMINI_API_KEY')

# Set environment to avoid Vertex AI conflicts
os.environ['GOOGLE_GENAI_USE_VERTEX'] = 'false'

if api_key:
    genai.configure(api_key=api_key)
    model = genai.GenerativeModel('gemini-2.5-flash')
else:
    model = None
    print("⚠️  WARNING: GEMINI_API_KEY not set. Astrology features will not work.")

# Areas of interest options
AREAS_OF_INTEREST = [
    'Artificial Intelligence & Machine Learning',
    'Computer Science & Programming',
    'Data Science & Analytics',
    'Cybersecurity',
    'Robotics & Automation',
    'Biotechnology & Genetics',
    'Environmental Science',
    'Space Technology & Astronomy',
    'Digital Marketing & E-commerce',
    'Game Development',
    'Web Development',
    'Mobile App Development',
    'Blockchain Technology',
    'Virtual Reality & Augmented Reality',
    'Digital Art & Design',
    'Engineering (Mechanical/Electrical/Civil)',
    'Medicine & Healthcare',
    'Business & Entrepreneurship',
    'Finance & Investment',
    'Psychology & Human Behavior',
    'Others'
]

@app.route('/')
def index():
    return render_template('index.html', areas_of_interest=AREAS_OF_INTEREST)

@app.route('/submit', methods=['POST'])
def submit_form():
    form_data = {
        'name': request.form.get('name'),
        'email': request.form.get('email'),
        'mobile': request.form.get('mobile'),
        'current_class': request.form.get('current_class'),
        'last_year_score': request.form.get('last_year_score'),
        'areas_of_interest': request.form.get('areas_of_interest'),
        'other_interest': request.form.get('other_interest'),
        'date_of_birth': request.form.get('date_of_birth'),
        'birth_city': request.form.get('birth_city'),
        'birth_country': request.form.get('birth_country')
    }
    return render_template('result.html', data=form_data)

@app.route('/astrology-report', methods=['POST'])
def generate_astrology_report():
    try:
        # Check if Gemini is configured
        if model is None:
            return jsonify({
                'success': False,
                'error': 'Gemini API is not configured. Please set GEMINI_API_KEY environment variable.'
            }), 500
        
        # Get user data from the form
        user_data = request.get_json()
        
        # Create the prompt for Gemini Pro
        prompt = f"""
        As an expert astrologer and educational counselor, create a detailed astrological report for this individual based on their birth details and educational profile:

        Personal Information:
        - Name: {user_data['name']}
        - Date of Birth: {user_data['date_of_birth']}
        - Place of Birth: {user_data['birth_city']}, {user_data['birth_country']}
        - Current Academic Level: {user_data['current_class']}
        - Academic Performance: {user_data['last_year_score']}%
        - Primary Interest: {user_data['areas_of_interest']}
        {f"- Specific Interests: {user_data['other_interest']}" if user_data.get('other_interest') else ""}

        IMPORTANT: Format your response with clear numbered sections and use markdown formatting. Each main section should start with a number and be in bold like this: "1. **Section Title**:"

        Based on astrological principles and birth chart analysis, provide exactly these 6 sections:

        1. **Astrological Profile**: Key planetary positions and their influence on personality and career prospects. Include specific astrological placements and their meanings.
        
        2. **Areas of Excellence**: Detailed analysis of 3-5 specific career fields where this person can excel based on their astrological configuration. Use bullet points for each career area.
        
        3. **Areas to Approach with Caution**: 2-3 fields that may present challenges based on their astrological makeup. Explain why these areas might be challenging.
        
        4. **Educational Recommendations**: Specific courses, skills, or educational paths that align with their astrological strengths. Include both subjects and learning approaches.
        
        5. **Timing Guidance**: Favorable periods for making career decisions or educational transitions. Include specific timeframes and planetary influences.
        
        6. **Personal Development**: Astrological insights for enhancing natural talents and overcoming potential weaknesses. Provide actionable advice.

        Use bullet points (-) for lists within sections. Make the report comprehensive, professional, and inspiring while being practical and actionable.
        """
        
        # Generate response using Gemini Pro
        response = model.generate_content(prompt)
        
        return jsonify({
            'success': True,
            'report': response.text
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000) 