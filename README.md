# AudioLens
This project is an AI-based audio processing system that converts speech from uploaded audio files into meaningful text insights. It performs speech-to-text transcription, text summarization, and sentiment analysis using advanced NLP models.

Uploaded audio files (such as .mp3 or .wav) are first processed with FFmpeg to ensure a compatible format for transcription. The processed audio is then passed to OpenAI’s Whisper model, which accurately converts speech into text, even in noisy environments or with diverse accents.

Once the transcription is complete, the text is summarized using BART (Bidirectional and Auto-Regressive Transformer) to produce a concise and coherent version of the content. This helps extract key points and reduces lengthy transcripts into short summaries.

Finally, the summarized text is analyzed using DistilBERT, a faster and lighter version of BERT, to detect the sentiment — identifying whether the tone of the text is positive, negative, or neutral.

Key Features

Audio Upload & Processing: Upload audio in multiple formats; FFmpeg converts it into a standardized .wav file.
Speech-to-Text Conversion: Accurate transcription powered by Whisper.
Summarization: BART generates clear and concise summaries.
Sentiment Analysis: DistilBERT classifies text emotion as positive, negative, or neutral.
Database Integration: Store and retrieve transcripts, summaries, and sentiment results.

Tech Stack
Backend: Node.js, Python
Libraries/Models: FFmpeg, Whisper, BART, DistilBERT
Database: MongoDB
