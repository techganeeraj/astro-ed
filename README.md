# EduFuture Explorer 🚀

A futuristic educational exploration platform built with Flask and modern web technologies. This application helps users discover their educational pathways through an interactive, space-themed interface.

## Features

- 🌟 **Futuristic Design**: Modern, space-themed UI with animated backgrounds and interactive elements
- 📋 **Comprehensive Form**: Collects student information including interests, academic performance, and goals
- 🎯 **Smart Validation**: Client-side validation with helpful feedback
- 📊 **Visual Results**: Beautiful result display with progress indicators and formatted information
- 🌟 **AI-Powered Astrology**: Gemini Pro integration for personalized astrological career guidance
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile devices
- ✨ **Interactive**: Smooth animations and hover effects for enhanced user experience

## Technology Stack

- **Backend**: Python Flask
- **Frontend**: HTML5, CSS3, JavaScript
- **Styling**: Modern CSS with gradients, animations, and glass-morphism effects
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Orbitron, Rajdhani)

## Installation & Setup

1. **Clone or navigate to the project directory**
   ```bash
   cd astro-ed
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up Gemini Pro API (for astrological insights)**
   ```bash
   export GEMINI_API_KEY="your_gemini_api_key_here"
   ```
   *Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)*

4. **Run the application**
   ```bash
   python app.py
   ```

5. **Open your browser and visit**
   ```
   http://localhost:5000
   ```

## Project Structure

```
astro-ed/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── templates/
│   ├── base.html         # Base template
│   ├── index.html        # Main form page
│   └── result.html       # Results display page
└── static/
    ├── css/
    │   └── style.css     # Main stylesheet
    └── js/
        └── script.js     # Interactive functionality
```

## Usage

1. **Fill out the form** with your personal and academic information
2. **Select areas of interest** from the comprehensive list
3. **Add custom interests** if selecting "Others"
4. **Submit the form** to see your formatted educational profile
5. **View your results** with visual indicators and next steps

## Form Fields

- **Name**: Full name
- **Email**: Contact email address
- **Mobile**: Phone number
- **Current Class**: Academic level (9th Grade to Post-Graduate)
- **Last Year's Score**: Academic performance percentage
- **Primary Area of Interest**: Dropdown selection from 20+ categories
- **Custom Interests**: Free text for "Others" selection
- **Date of Birth**: For astrological analysis
- **Place of Birth**: City and country for accurate astrological calculations

## Features in Detail

### 🎨 Visual Design
- Animated starfield background
- Glowing elements and hover effects
- Gradient color schemes
- Smooth transitions and animations

### 📱 User Experience
- Form validation with helpful messages
- Progressive form reveal animations
- Interactive checkbox selections
- Loading states for form submission

### 📊 Results Display
- Animated score visualization
- Organized information sections
- Next steps recommendations
- Print/save functionality

### 🌟 Astrological Career Guidance
- AI-powered analysis using Gemini Pro
- Birth chart-based career recommendations
- Areas of excellence and caution identification
- Personalized educational pathway suggestions
- Timing guidance for career decisions

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development

To modify the application:

1. **Flask routes**: Edit `app.py`
2. **Styling**: Modify `static/css/style.css`
3. **Interactivity**: Update `static/js/script.js`
4. **Templates**: Edit files in `templates/` directory

## License

This project is open source and available under the MIT License.

---

**Ready to explore your educational future? Launch the application and begin your journey! 🚀** 