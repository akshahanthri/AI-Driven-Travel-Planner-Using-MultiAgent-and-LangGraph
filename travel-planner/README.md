# AI-Driven Travel Planner (Client-Server Architecture)

This project is a sophisticated travel planner that uses a multi-agent AI system orchestrated by LangGraph on a Python backend, with a beautiful and responsive React frontend.

## Project Structure

```
.
├── backend/         # Python, FastAPI, and LangGraph logic
│   ├── graph.py
│   ├── main.py
│   ├── models.py
│   └── requirements.txt
└── frontend/        # React application
    ├── components/
    ├── services/
    ├── App.tsx
    ├── index.html
    ├── index.tsx
    ├── metadata.json
    └── types.ts
```

## How It Works

1.  The **React Frontend** captures the user's travel details from the form.
2.  It sends a single API request to the **Python Backend**.
3.  The **FastAPI Backend** receives the request and triggers the **LangGraph** workflow.
4.  **LangGraph** orchestrates multiple specialized AI "agents" (nodes). Each agent calls the Gemini API to perform a specific task (e.g., generate itinerary, estimate budget). Some tasks are run in parallel for efficiency.
5.  Once the graph has finished running, the complete travel plan is compiled.
6.  The backend sends the final JSON object back to the frontend, which then displays the results.

---

## Step 1: Backend Setup (Python)

First, set up and run the backend server.

### Prerequisites

*   Python 3.8+
*   An active Google Gemini API Key.

### Instructions

1.  **Navigate to the Backend Directory:**
    ```bash
    cd backend
    ```

2.  **Create a Virtual Environment:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

3.  **Install Dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

4.  **Set Up Your API Key:**
    Create a file named `.env` in the `backend` directory and add your Gemini API key to it:
    ```
    GOOGLE_API_KEY="YOUR_GEMINI_API_KEY_HERE"
    ```
    Replace `"YOUR_GEMINI_API_KEY_HERE"` with your actual key.

5.  **Run the Backend Server:**
    ```bash
    uvicorn main:app --reload
    ```
    The server should now be running at `http://127.0.0.1:8000`. You can leave this terminal running.

---

## Step 2: Frontend Setup (React)

Next, set up and run the React frontend in a **new terminal window**.

### Prerequisites

*   A local web server. The easiest way is using the **Live Server** extension in VS Code.

### Instructions

1.  **Open the Project in VS Code:**
    Open the root folder of the project (the one containing both `frontend` and `backend` directories) in Visual Studio Code.

2.  **Install the Live Server Extension:**
    If you don't have it, go to the Extensions tab in VS Code (Ctrl+Shift+X) and search for and install `Live Server`.

3.  **Start the Frontend Server:**
    *   In the VS Code file explorer, navigate into the `frontend` directory.
    *   Right-click on the `index.html` file.
    *   Select **"Open with Live Server"**.

4.  **View Your App:**
    Your web browser will automatically open, usually at an address like `http://127.0.0.1:5500`. You can now use the application. The frontend will communicate with your running backend server to generate travel plans.
