# api-integration-microservice
A lightweight backend service demonstrating integration with a third-party REST API.
This project showcases structured API consumption, input validation, timeout handling, response normalization, and basic caching.

Overview

This microservice exposes a simple REST endpoint that accepts a city and state, retrieves geolocation data from an external API, then fetches current weather data for that location. The response is normalized and returned in a consistent JSON format.

The goal of this project is to demonstrate practical third-party API integration patterns commonly used in production systems.

Architecture

Client Request
→ Express Route
→ Service Layer
→ External API (Geocoding + Weather)
→ Response Normalization
→ Client Response

Key patterns demonstrated:

Separation of concerns (routes vs services vs utilities)

Centralized error handling

Request validation

Upstream timeout handling

Basic in-memory caching

Structured JSON error responses

Features

REST endpoint for weather lookup

Third-party API integration

Timeout-protected HTTP requests

Centralized error middleware

Simple 5-minute cache to reduce redundant upstream calls

Health check endpoint

Tech Stack

Node.js

Express

Native Fetch API

Open-Meteo API (external service)


# API Integration Microservice

Express-based microservice that integrates with a third-party REST API (Open-Meteo).
Demonstrates input validation, timeouts, error handling, response normalization, and caching.

## Run
npm install
npm run dev

## Endpoints
- GET /health
- GET /weather?city=Pomona&state=CA
