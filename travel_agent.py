import streamlit as st
from typing import TypedDict
from langgraph.graph import StateGraph, END
from langchain_community.chat_models import ChatOllama
from langchain_community.utilities import GoogleSerperAPIWrapper
from dotenv import load_dotenv

from agents import (
    generate_itinerary,
    recommend_activities,
    fetch_useful_links,
    weather_forecaster,
    packing_list_generator,
    food_culture_recommender,
    chat_agent
)
from utils_export import export_to_pdf

# ---------------- ENV ----------------
load_dotenv()

st.set_page_config(page_title="AI Travel Planner", layout="wide")

# ---------------- LLM ----------------
try:
    llm = ChatOllama(
    model="gemma:2b",
    base_url="http://localhost:11434",
    temperature=0.3)
except Exception as e:
    st.error(f"LLM initialization failed: {e}")
    st.stop()

# ---------------- SERPER ----------------
try:
    search = GoogleSerperAPIWrapper()
except Exception as e:
    st.error(f"Serper API initialization failed: {e}")
    st.stop()

# ---------------- STATE ----------------
class GraphState(TypedDict):
    preferences_text: str
    preferences: dict
    itinerary: str
    activity_suggestions: str
    useful_links: list
    weather_forecast: str
    packing_list: str
    food_culture_info: str
    chat_history: list
    user_question: str
    chat_response: str

# ---------------- LANGGRAPH (ONLY ITINERARY) ----------------
workflow = StateGraph(GraphState)
workflow.add_node("generate_itinerary", generate_itinerary.generate_itinerary)
workflow.set_entry_point("generate_itinerary")
workflow.add_edge("generate_itinerary", END)
graph = workflow.compile()

# ---------------- UI ----------------
st.markdown("# ✈️ AI-Powered Travel Itinerary Planner")

if "state" not in st.session_state:
    st.session_state.state = {
        "preferences_text": "",
        "preferences": {},
        "itinerary": "",
        "activity_suggestions": "",
        "useful_links": [],
        "weather_forecast": "",
        "packing_list": "",
        "food_culture_info": "",
        "chat_history": [],
        "user_question": "",
        "chat_response": ""
    }

# ---------------- FORM ----------------
with st.form("travel_form"):
    col1, col2 = st.columns(2)

    with col1:
        destination = st.text_input("Destination")
        month = st.selectbox(
            "Month of Travel",
            ["January","February","March","April","May","June",
             "July","August","September","October","November","December"]
        )
        duration = st.slider("Number of Days", 1, 30, 7)
        num_people = st.selectbox("Number of People", ["1","2","3","4-6","7-10","10+"])

    with col2:
        holiday_type = st.selectbox(
            "Holiday Type",
            ["Any","Party","Skiing","Backpacking","Family","Beach",
             "Festival","Adventure","City Break","Romantic","Cruise"]
        )
        budget_type = st.selectbox(
            "Budget Type",
            ["Budget","Mid-Range","Luxury","Backpacker","Family"]
        )
        comments = st.text_area("Additional Comments")

    submit_btn = st.form_submit_button("Generate Itinerary")

# ---------------- ITINERARY ----------------
if submit_btn:
    preferences_text = f"""
    Destination: {destination}
    Month: {month}
    Duration: {duration} days
    People: {num_people}
    Type: {holiday_type}
    Budget: {budget_type}
    Comments: {comments}
    """

    st.session_state.state.update({
        "preferences_text": preferences_text,
        "preferences": {
            "destination": destination,
            "month": month,
            "duration": duration,
            "num_people": num_people,
            "holiday_type": holiday_type,
            "budget_type": budget_type,
            "comments": comments
        }
    })

    with st.spinner("Generating itinerary..."):
        result = graph.invoke(st.session_state.state)
        st.session_state.state.update(result)

    if st.session_state.state["itinerary"]:
        st.success("✅ Itinerary Generated")
    else:
        st.error("❌ Failed to generate itinerary")

# ---------------- OUTPUT ----------------
if st.session_state.state["itinerary"]:
    col1, col2 = st.columns([3,2])

    with col1:
        st.markdown("## 🗺️ Travel Itinerary")
        st.markdown(st.session_state.state["itinerary"])

        b1,b2,b3,b4,b5 = st.columns(5)

        with b1:
            if st.button("Activities"):
                st.session_state.state.update(
                    recommend_activities.recommend_activities(st.session_state.state)
                )

        with b2:
            if st.button("Useful Links"):
                st.session_state.state.update(
                    fetch_useful_links.fetch_useful_links(st.session_state.state)
                )

        with b3:
            if st.button("Weather"):
                st.session_state.state.update(
                    weather_forecaster.weather_forecaster(st.session_state.state)
                )

        with b4:
            if st.button("Packing"):
                st.session_state.state.update(
                    packing_list_generator.packing_list_generator(st.session_state.state)
                )

        with b5:
            if st.button("Food & Culture"):
                st.session_state.state.update(
                    food_culture_recommender.food_culture_recommender(st.session_state.state)
                )

        if st.session_state.state["activity_suggestions"]:
            with st.expander("🎯 Activities"):
                st.markdown(st.session_state.state["activity_suggestions"])

        if st.session_state.state["useful_links"]:
            with st.expander("🔗 Useful Links"):
                for link in st.session_state.state["useful_links"]:
                    st.markdown(f"- [{link['title']}]({link['link']})")

        if st.session_state.state["weather_forecast"]:
            with st.expander("🌤️ Weather"):
                st.markdown(st.session_state.state["weather_forecast"])

        if st.session_state.state["packing_list"]:
            with st.expander("🎒 Packing"):
                st.markdown(st.session_state.state["packing_list"])

        if st.session_state.state["food_culture_info"]:
            with st.expander("🍽️ Food & Culture"):
                st.markdown(st.session_state.state["food_culture_info"])

        if st.button("📄 Export PDF"):
            pdf = export_to_pdf(st.session_state.state["itinerary"])
            with open(pdf, "rb") as f:
                st.download_button("Download PDF", f, "itinerary.pdf")

    with col2:
        st.markdown("## 💬 Chat")
        for chat in st.session_state.state["chat_history"]:
            st.chat_message("user").markdown(chat["question"])
            st.chat_message("assistant").markdown(chat["response"])

        if q := st.chat_input("Ask about your trip"):
            st.session_state.state["user_question"] = q
            st.session_state.state.update(
                chat_agent.chat_node(st.session_state.state)
            )
            st.rerun()

else:
    st.info("Fill the form to generate your itinerary ✨")

