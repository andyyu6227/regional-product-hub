"""Streamlit Community Cloud shell for the Regional Product report-card site.

Streamlit Cloud has no CLI/API for creating apps, but once this repo is linked the
app auto-rebuilds on push. The real site is the static build in docs/ (GitHub
Pages); this shell embeds it edge-to-edge so the streamlit.app link looks and
behaves like the site while keeping the static build as the single source.
"""
from __future__ import annotations

import streamlit as st
import streamlit.components.v1 as components

SITE_URL = "https://andyyu6227.github.io/regional-product-hub/"

st.set_page_config(
    page_title="Regional Product report cards",
    page_icon="🟠",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown(
    """
    <style>
      header[data-testid="stHeader"],
      [data-testid="stToolbar"],
      [data-testid="stDecoration"],
      footer,
      #MainMenu { display: none !important; }
      [data-testid="stAppViewContainer"] { padding: 0 !important; }
      [data-testid="stAppViewContainer"] > .main { padding: 0 !important; }
      .block-container { padding: 0 !important; max-width: 100% !important; }
      [data-testid="stVerticalBlock"] { gap: 0 !important; }
      iframe { display: block; width: 100% !important; height: 100vh !important; border: 0 !important; }
    </style>
    """,
    unsafe_allow_html=True,
)

components.iframe(SITE_URL, height=900, scrolling=True)
