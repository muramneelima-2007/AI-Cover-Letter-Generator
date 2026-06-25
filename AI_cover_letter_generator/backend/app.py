import os
from dotenv import load_dotenv
from groq import Groq
from flask import Flask, request, jsonify
from flask_cors import CORS

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Backend Running"

@app.route("/generate", methods=["POST"])
def generate():

    data = request.get_json()

    name = data["name"]
    role = data["role"]
    company = data["company"]
    skills = data["skills"]
    job_description=data["jobDescription"]
    tone = data["tone"]

    prompt = f"""
    You are a professional career coach.

    Write a complete cover letter for the following candidate.

    Candidate Name: {name}
    Job Role: {role}
    Target Company: {company}
    Skills: {skills}
    Job Description:{job_description}
    Writing Tone: {tone}

    Requirements:
    - Do not use placeholders.
    - Do not include address fields.
    - Do not include date fields.
    - Do not use [Your Address] or similar text.
    - Keep the cover letter between 250 and 350 words.
    - Make it professional and realistic.
    - Mention the candidate's skills naturally.
    - End with a professional closing.
    - Mention relevant skills
    - Match job role
    - 300 words


    Generate only the cover letter.
    """

    try:
        chat_completion = client.chat.completions.create(
            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            model="llama-3.3-70b-versatile"
        )

        response = chat_completion.choices[0].message.content
        return jsonify({
            "message": response
        })

    except Exception as e:
        print("GEMINI ERROR:", e)

        return jsonify({
            "error": str(e)
        }), 500

if __name__ == "__main__":
    app.run(debug=True)