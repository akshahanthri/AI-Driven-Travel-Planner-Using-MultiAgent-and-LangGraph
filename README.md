
# 🌍 **Multi-Agent Intelligent Travel Itinerary Planner**

An AI-powered travel planning system that generates **personalized, dynamic, and context-aware travel itineraries** using **Multi-Agent Systems, LangGraph, and Large Language Models (LLMs)**.

---

## 📌 **Project Overview**

Travel planning is often complex and time-consuming. This project simplifies the process by automatically generating optimized travel itineraries based on user preferences such as destination, budget, duration, and interests.

The system uses multiple intelligent agents that collaborate using **LangGraph** to provide a complete travel plan including:

* 🗺️ Day-wise itinerary
* 🎯 Activity recommendations
* 🌦️ Weather updates
* 🍽️ Cultural & food suggestions
* 🎒 Packing list
* 📄 PDF export

---

## 🚀 **Features**

* ✅ Personalized travel itinerary generation
* ✅ Multi-agent architecture (LangGraph)
* ✅ Real-time data integration (Weather & Search APIs)
* ✅ LLM-powered reasoning using Ollama (LLaMA)
* ✅ Interactive UI using Streamlit
* ✅ PDF export for offline access
* ✅ Modular and scalable design

---

## 🧠 **System Architecture**

The system is designed using a **three-layer architecture**:

1. **User Interface Layer**

   * Built using Streamlit
   * Collects user inputs and displays results

2. **Orchestration Layer**

   * Managed by LangGraph
   * Controls agent workflow and shared state

3. **Intelligence Layer**

   * Multiple AI agents powered by LLM
   * Handles itinerary, activities, weather, logistics

---

## 🤖 **Agents in the System**

* 🗺️ Itinerary Agent – Generates day-wise travel plan
* 🎯 Activity Agent – Suggests activities and attractions
* 🌦️ Weather Agent – Provides weather updates
* 🎒 Packing Agent – Generates packing checklist
* 🍽️ Culture Agent – Suggests food & cultural insights
* 🚗 Logistics Agent – Handles travel and accommodation

---

## 🛠️ **Technologies Used**

* **Programming Language:** Python
* **Frameworks:** LangChain, LangGraph
* **LLM:** Ollama (LLaMA 3.2)
* **Frontend:** Streamlit
* **APIs:** Google Serper API, Weather API
* **Libraries:** Requests, Pandas, ReportLab

---

## ⚙️ **Installation & Setup**

### Step 1: Clone the Repository

```bash
git clone https://github.com/akshahanthri/AI-Driven-Travel-Planner-Using-MultiAgent-and-LangGraph.git
cd travel-itinerary-planner
```

### Step 2: Create Virtual Environment

```bash
python -m venv venv
source venv/bin/activate   # (Linux/Mac)
venv\Scripts\activate      # (Windows)
```

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 4: Setup Ollama

* Install Ollama from: [https://ollama.com](https://ollama.com)
* Run LLaMA model:

```bash
ollama run llama3
```

### Step 5: Add API Keys

* Add your API keys (Serper, Weather) in `.env` file

---

## ▶️ **Run the Application**

```bash
streamlit run app.py
```

Open browser:

```
http://localhost:8501
```

---

## 📊 **Output**

The system generates:

* 📅 Day-wise travel itinerary
* 🌦️ Weather forecast
* 💰 Estimated budget
* 🎯 Recommended activities
* 🎒 Packing list
* 📄 Downloadable PDF

---

## 🧪 **Testing**

* Tested with multiple inputs (destination, budget, days)
* Validated for accuracy, performance, and usability
* Handles edge cases like invalid inputs and extreme budgets

---

## 📈 **Performance Evaluation**

* **Accuracy:** Generates relevant and personalized itineraries
* **Response Time:** Efficient multi-agent processing
* **Usability:** Simple and interactive UI
* **Scalability:** Easily extendable with new agents

---

## 🔮 **Future Enhancements**

* Voice-based interaction
* Real-time collaborative trip planning
* Advanced recommendation models
* Integration with booking platforms
* Predictive cost analysis

---

## 👨‍💻 **Authors**

* A. Akshahanthri
* B. Navanitha
* A. Anjan Kumar
* V. Vivek Krishna

**Guide:** Mr. D. Obulesh

---

## 📜 **License**

This project is developed for academic and research purposes.

---

## ⭐ **Acknowledgment**

We thank our guide and institution for their support in completing this project.

