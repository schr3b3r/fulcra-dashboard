#!/bin/bash
echo "Fetching calendar events..."
uv tool run 'git+https://github.com/fulcradynamics/fulcra-api-python.git@add-cli' calendar-events > calendar.jsonl

echo "Fetching heart rate..."
uv tool run 'git+https://github.com/fulcradynamics/fulcra-api-python.git@add-cli' get-records HeartRate "1 day" > heartrate.jsonl

node parse_data.js
