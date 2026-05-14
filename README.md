# English-Arabic Machine Translation System

A professional Natural Language Processing project for bidirectional English-Arabic machine translation. The system provides a web interface for translating text between English and Arabic, integrates trained MarianMT transformer models, and includes an assistant chatbot that explains the system and guides users.

## Project Idea

English and Arabic are structurally different languages. They differ in grammar, morphology, word order, and writing direction. These differences make direct word-for-word translation unreliable, especially when the input contains spelling errors or informal text.

This project solves that problem by building an end-to-end NLP pipeline that combines:

- English to Arabic translation
- Arabic to English translation
- English spell correction support
- A Flask web application
- A chatbot assistant for project guidance and documentation

The goal is to demonstrate how machine learning models can be trained, integrated, and deployed in a usable web-based translation system.

## Why This Project Is Useful

This system is useful because it shows a practical implementation of core NLP concepts in a real application. It can be used for academic learning, translation workflow demonstrations, model deployment practice, and experimentation with neural machine translation.

The project is also valuable because it connects model training notebooks with a working user interface, making the AI models accessible to non-technical users through a browser.

## Key Features

- Bidirectional English-Arabic translation
- Transformer-based MarianMT translation models
- Web interface built with Flask, HTML, CSS, and JavaScript
- Chatbot assistant for answering project-related questions
- REST API endpoints for translation and health checks
- Training notebooks for translation, chatbot, and spell correction models
- Professional documentation page inside the web application

## Technology Stack

- Python
- Flask
- Hugging Face Transformers
- PyTorch
- SentencePiece
- Scikit-learn
- Joblib
- HTML, CSS, and JavaScript

## Project Structure

```text
Program_Code/
|-- model/                         # English to Arabic trained translation model
|-- model_ar_en/                   # Arabic to English trained translation model
|-- web/
|   |-- app.py                     # Main Flask application
|   |-- requirements.txt           # Python dependencies
|   |-- static/                    # CSS and JavaScript files
|   `-- templates/                 # HTML templates
|-- train_translation_en.ipynb     # English-Arabic translation training notebook
|-- train_ar_en_translation.ipynb  # Arabic-English translation training notebook
|-- train_chatbot.ipynb.ipynb      # Chatbot training notebook
|-- Correction_spel.ipynb          # Spell correction training notebook
`-- README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
cd YOUR_REPOSITORY_NAME/web
```

Create and activate a virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## Running the Application

From the `web` directory, run:

```bash
python app.py
```

Open the application in your browser:

```text
http://127.0.0.1:5000
```

Main pages:

- `/` - Translation interface
- `/about` - Project documentation
- `/chatbot` - Assistant chatbot
- `/health` - Health check endpoint

## API Usage

Translation endpoint:

```http
POST /translate
```

Example JSON body:

```json
{
  "text": "Hello, how are you?",
  "direction": "en-ar"
}
```

Supported directions:

- `en-ar` for English to Arabic
- `ar-en` for Arabic to English

## Model Information

The translation component uses MarianMT transformer models trained for each language direction. The chatbot uses a classical machine learning pipeline based on text vectorization and intent classification. The spell correction component is designed as a sequence-to-sequence model for correcting English input before translation.

Because trained model files are large, this repository should be uploaded using Git LFS.

## Uploading to GitHub

This project contains large model files, so Git LFS is required before committing the model files.

```bash
git init
git lfs install
git lfs track "*.safetensors"
git lfs track "*.pth"
git lfs track "*.pkl"
git lfs track "*.bin"
git add .gitattributes
git add .
git commit -m "Initial commit: English-Arabic translation system"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPOSITORY_NAME` with your GitHub account name and repository name.

## Academic Context

This project was developed as an academic NLP project to demonstrate:

- Neural machine translation
- Sequence-to-sequence learning
- Transformer model integration
- Text preprocessing
- Model deployment through a web application
- User-facing AI system design

## Limitations

- Translation quality depends on the size and quality of the training dataset.
- Spell correction is focused on English input.
- The system currently supports only English and Arabic.
- Large model files require Git LFS or external model hosting.

## Future Improvements

- Add more language pairs
- Improve translation quality with a larger dataset
- Add model evaluation metrics such as BLEU and chrF
- Add user authentication and translation history
- Deploy the application using Docker or a cloud platform

## License

This project is intended for academic and research purposes.
