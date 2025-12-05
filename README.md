# Chatbruti Project

**Chatbruti** is a fun and engaging chatbot project developed with **Flask**, **Flask-SocketIO**, and the **Gemini 2.5 API**. The project features a mascot that animates with grimaces and sound effects when certain words are mentioned. It's part of a challenge to create an interactive and playful chatbot with intentional prompt engineering.

## Prerequisites

Before you start, make sure you have the following installed:

- **Python 3.x**: [Download Python](https://www.python.org/downloads/)
- **pip**: Python package installer (usually installed with Python)

Additionally, using a **virtual environment** is recommended for isolating dependencies.

## Installation

### 1. Clone the Repository

Start by cloning the repository to your local machine:

```bash
git https://github.com/harounrd/CHATbruti.git
cd chatbruti
```

### 2. Set Up a Virtual Environment

It's a good idea to create a virtual environment to manage dependencies.

On macOS/Linux:
```bash
python3 -m venv venv
source venv/bin/activate
```

On Windows:
```bash
python -m venv venv
.\venv\Scripts\activate
```

### 3. Install Dependencies

Install the required dependencies listed in `requirements.txt`:

```bash
pip install -r requirements.txt
```

### 4. Set Up Environment Variables

Some settings (such as the Gemini 2.5 API key) may need to be configured using environment variables.

Create a `.env` file in the root directory of your project and add your environment variables there. Example:

```ini
FLASK_APP=app.py
FLASK_ENV=development
GEMINI_API_KEY=your-api-key-here
```

Ensure to replace `your-api-key-here` with the actual key you’ve received for the Gemini 2.5 API.

### 5. Run the Project

To start the development server, use the following command:

```bash
flask run
```

If you're using Gunicorn for production (optional), you can run the app using:

```bash
gunicorn app:app
```

### 6. Access the Application

Once the server is running, open your browser and visit:

```arduino
http://localhost:5000
```

You should see your Chatbruti chatbot running locally.

## Usage

- **Chat with the Bot**: Once the app is running, interact with the chatbot via the web interface.
- **Special Animations**: The chatbot mascot will trigger animations and sound effects when certain keywords are mentioned.

### Example Commands:
- Type "grimace" to see the mascot react with a grimace.
- Type "joke" to get a funny response from the chatbot.

## Testing

To run any tests you’ve set up, use:

```bash
pytest
```

Ensure all tests pass before pushing changes to the main repository.

## Deployment

For deploying the project, consider using platforms like Heroku or Netlify. Here’s how to deploy it on Heroku:

### 1. Create a Heroku Application

Install the Heroku CLI and then run:

```bash
heroku create chatbruti-app
```

### 2. Push the Code to Heroku

Deploy the app to Heroku with the following:

```bash
git push heroku main
```

Heroku will automatically build and deploy your app. Once deployed, you can access it at the provided Heroku URL.

### 3. Set Environment Variables on Heroku

Ensure you configure the environment variables (e.g., `GEMINI_API_KEY`) on Heroku by running:

```bash
heroku config:set GEMINI_API_KEY=your-api-key-here
```

## Contributing

If you’d like to contribute to this project, follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature-branch`)
3. Make your changes
4. Commit your changes (`git commit -am 'Add new feature'`)
5. Push to the branch (`git push origin feature-branch`)
6. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
