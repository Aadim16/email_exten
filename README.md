## 🧠 How It Works (Theoretical Overview)

The **Email Writer Extension** automatically generates professional email replies using a combination of frontend and backend technologies.

### Frontend (Browser Extension + React)
- Provides a user-friendly interface to input the original email and select an optional tone (Professional, Casual, Friendly).
- Sends a **POST request** to the backend with the email content and tone.
- Displays the generated reply and allows copying to clipboard.
- **Technologies:** React.js, Material-UI, JavaScript, HTML, CSS.

### Backend (Spring Boot + WebClient)
- Receives requests from the frontend and constructs prompts for the AI API.
- Calls the Gemini API to generate a reply and extracts the response.
- Exposes a REST endpoint: `/api/email/generate`.
- **Technologies:** Java 17, Spring Boot, WebFlux, WebClient, Lombok, Maven.

### Flow
1. User inputs email content in the extension and optionally selects a tone.
2. Frontend sends the input to the backend REST API.
3. Backend generates a prompt and calls the AI API.
4. The API returns a professional email reply.
5. Frontend displays the reply for the user to copy or edit.
