# Job Feed Project

## Overview
A simple fresher job feed that displays job listings

## Work Flow
- Loads jobs from JSON data.
- Displays fresher and internship opportunities.
- Removes duplicate job listings.
- Normalizes and alliases city names.
- Filters jobs by title and city.
- Displays newest jobs first.

## Technologies Used
- Python
- JavaScript
- HTML
- CSS
- JSON

## How to Run
1. Open the project folder.
2. Run python -m http.server 8000
3. Open http://localhost:8000

## Testing
1. First checked the both feed.py and test_feed.py for understanding the code 
2. Checked weather both sides code are working hand in hand 
3. Then fixed the city aliases bug
4. Then fixed the years of experience bug
5. Used python -m pytest -v to find the 3rd bug. The line was suggested by ChatGPT 
Prompt - Give a way so that I can find the bug in a python code in VS code whats wrong or whats causing the error
6. Then python -m pytest -v showed the dedupe error took few minutes and understood the bug and fixed it.

## Frontend
1. First built the basic HTML code
2. Asked AI to review code structure it and just highlight areas of improvement in it rather fixing
   Prompt - This is the my HTML code find out the areas of improvement and just give a review  or structural code review might be there like for eg - error in this block, error in this block kind of like that
3. Used Claude for better styling.
   Prompt - Give code blocks for style.css uploaed the index file, Idea -  to acheive a basic frontend for mobile first page as not much idea of mobile css. 
4. Repeated the step no 1& 2 for script. Like I built a base js and asked AI to find areas of improvement just like used for Index.html

# Mistakes That I have made
1. According to claude a main point where I have broken link is 
   Src= Claude == let status = ... clashes with the browser's built-in window.status, which is a string, so your element reference never gets stored and status.textContent fails.