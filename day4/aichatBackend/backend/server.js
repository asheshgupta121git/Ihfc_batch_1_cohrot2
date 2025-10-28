// ================================
// 🏁 IMPORT REQUIRED DEPENDENCIES
// ================================


// Import Express framework to create a web server
const express = require("express");


// Import CORS to allow cross-origin requests (e.g., frontend calling backend)
const cors = require("cors");


// Import 'node-fetch' to make HTTP requests from Node.js (like fetch in browser)
// Make sure to install it first using: npm install node-fetch@2
const fetch = require("node-fetch");




// ================================
// ⚙️ CREATE EXPRESS APP INSTANCE
// ================================


// Create an instance of an Express application
const app = express();


// Enable Cross-Origin Resource Sharing (CORS)
// This allows your frontend (running on a different port or domain) to communicate with this backend
app.use(cors());


// Enable Express to automatically parse incoming JSON data in requests
// Example: converts {"message": "Hi"} into req.body = { message: "Hi" }
app.use(express.json());




// ================================
// 🔐 SETUP API CONSTANTS
// ================================


// Your secret OpenRouter API key (keep it private — don’t expose it on frontend!)
const API_KEY = "<paste your api key here>";


// The OpenRouter API endpoint URL where we send the chat completion request
const API_URL = "https://openrouter.ai/api/v1/chat/completions";




// ================================
// 💬 DEFINE CHAT API ENDPOINT
// ================================


// Create a POST route '/api/chat' — this will handle chat requests from frontend
app.post("/api/chat", async (req, res) => {
  try {
    // Extract the message sent by the frontend (from request body)
    // If no message is provided, default to "Hello"
    const message = req.body.message || "Hello";


    // ================================
    //  MAKE REQUEST TO OPENROUTER API
    // ================================
    // Send user's message to OpenRouter using fetch()
    const response = await fetch(API_URL, {
      method: "POST", // HTTP method
      headers: {
        // Authorization header — contains your API key for authentication
        "Authorization": `Bearer ${API_KEY}`,
        // Let the server know we’re sending JSON data
        "Content-Type": "application/json",
      },
      // Convert our chat request into JSON
      body: JSON.stringify({
        // Specify the AI model you want to use
        model: "tngtech/deepseek-r1t2-chimera:free",


        // Provide the conversation messages (an array)
        // Here, we send one message — the user input
        messages: [{ role: "user", content: message }],


        // stream: false means we want the full response at once, not streamed in chunks
        stream: false
      }),
    });


    // ================================
    // 📦 HANDLE API RESPONSE
    // ================================


    // Convert the API response (which comes as a stream) into JSON format
    const data = await response.json();


    // Extract the AI's reply text from the response JSON
    // The response format: { choices: [ { message: { content: "AI reply" } } ] }
    const aiReply = data.choices[0].message.content;


    // Send the AI’s reply back to the frontend in JSON format
    res.json({ reply: aiReply });


  } catch (err) {
    // ================================
    // ❌ ERROR HANDLING
    // ================================


    // Log the error on the server console (for debugging)
    console.error(err);


    // Send an error response back to the frontend
    res.status(500).json({ reply: "Error fetching API data" });
  }
});




// ================================
// 🚀 START THE SERVER
// ================================


// Tell Express to start listening on port 3001
// Once the server is running, it logs a confirmation message
app.listen(3001, () => console.log("✅ Server running on http://localhost:3001"));