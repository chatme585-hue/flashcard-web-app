Below is the API documentation for your Flashcard Web App, organized into the requested sections. It covers how trivia questions are requested, processed, and imported as flashcards.

Data source
Provider: Open Trivia Database (OpenTDB)
API endpoint: https://opentdb.com/api.php
Data format: JSON
Authentication: No API key required.
Purpose: Retrieve trivia questions and convert them into flashcards for the application.
Request

The application uses the following API parameters:

Parameter	Value	Description
amount	3	Requests three trivia questions.
category	18, 19, or 9	Selects Science: Computers, Science: Mathematics, or General Knowledge.
difficulty	easy	Requests easy questions.
type	multiple	Requests multiple-choice questions.
encode	url3986	Returns text using RFC 3986 URL encoding.

Example API request:

https://opentdb.com/api.php?amount=3&category=18&difficulty=easy&type=multiple&encode=url3986


The category can be changed to 19 or 9 to retrieve questions from the other selected categories.

Response fields

The API returns a JSON object containing the following fields:

Field	Data type	Description
response_code	Number	Indicates whether the request succeeded.
results[]	Array	Contains the returned trivia questions.
category	String	Category of the question.
type	String	Question type, such as multiple-choice.
difficulty	String	Difficulty level.
question	String	Trivia question text.
correct_answer	String	Correct answer.
incorrect_answers	Array	List of incorrect answers.

Example JSON response:

{
  "response_code": 0,
  "results": [
    {
      "category": "Science: Computers",
      "type": "multiple",
      "difficulty": "easy",
      "question": "What%20does%20CPU%20stand%20for%3F",
      "correct_answer": "Central%20Processing%20Unit",
      "incorrect_answers": [
        "Computer%20Personal%20Unit",
        "Central%20Process%20Utility",
        "Computer%20Processing%20Unit"
      ]
    }
  ]
}


This is an illustrative response showing the expected structure and URL encoding.

Response codes

Open Trivia DB provides six response codes:

Code	Meaning	Description
0	Success	The API successfully returned questions.
1	No Results	The database does not contain enough questions matching the request.
2	Invalid Parameter	One or more request parameters are incorrect.
3	Token Not Found	The supplied session token does not exist.
4	Token Empty	All available questions for the session token have been used.
5	Rate Limit	Too many requests were sent within a short period.
Error conditions

The application must handle the following errors:

Error condition	Description	Application behavior
Network offline	Internet connection is unavailable.	Display a connection error message.
Timeout	The API takes too long to respond.	Cancel the request and offer a retry option.
HTTP error	The server returns an unsuccessful HTTP status.	Display an error and allow retrying.
Bad JSON	The response cannot be parsed as valid JSON.	Reject the response and show an error message.
Rate limit (Code 5)	Too many API requests were submitted.	Wait at least five seconds before retrying.
Zero results (Code 1)	No matching questions are available.	Suggest changing the category or difficulty.

The application should prevent failed requests from creating incomplete flashcards.

Transformation

The application transforms trivia questions into flashcard objects.

API field	Flashcard field	Transformation
question	question	Decode the question text.
correct_answer	answer	Decode the correct answer.
category	category	Store the category name.
question	id	Generate a deterministic hash from normalized question text.
Not provided	createdAt	Set the timestamp when the card is imported.

Example transformed flashcard:

{
  id: "hash_of_normalized_question",
  question: "What does CPU stand for?",
  answer: "Central Processing Unit",
  category: "Science: Computers",
  createdAt: "2026-12-29T12:00:00.000Z"
}


The example ID represents a generated hash, not a literal value to store.

Transformation process:

Retrieve trivia questions from the API.
Verify that response_code equals 0.
Read the questions from results[].
Decode URL-encoded question and answer text.
Generate a consistent ID by hashing the normalized question text.
Check whether a flashcard with the same ID already exists.
Skip duplicate questions.
Assign createdAt using the current timestamp.
Save new flashcards to localStorage.
Update the application interface to display the imported cards.

Duplicate prevention: The same normalized question always produces the same hash, preventing repeated imports from creating duplicate flashcards.

Secrets

No private keys are used. Never put secret keys in frontend code, because anyone can read it.

Open Trivia DB is a public API that does not require authentication.

The application can make requests directly from frontend JavaScript without exposing private credentials.

Documentation summary: These sections define the API integration, request configuration, response structure, error handling, data transformation, duplicate prevention, and security considerations for importing Open Trivia DB questions into the Flashcard Web App.