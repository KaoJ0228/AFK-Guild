# GuildHub

GuildHub is a Flask and SQLite web application designed to help manage AFK Journey guild events, members, objectives, and event progress.

## Requirements

Make sure you have the following installed:

- Python 3
- pip
- Git

## How to Run the Application

1. Clone the repository:

```bash
git clone https://github.com/KaoJ0228/AFK-Guild.git
```

2. Open the project folder:

```bash
cd AFK-Guild
```

3. Go into the GuildHub 2.0 folder:

```bash
cd "GuildHub 2.0"
```

4. Install Flask:

```bash
pip install flask
```

5. Run the Flask application:

```bash
python app.py
```

6. Open a web browser and go to:

```text
http://127.0.0.1:5000
```

The GuildHub website should now be running locally.

## Database

The application uses SQLite.

The database file is:

```text
guildhub.db
```

The database contains guild members, events, objectives, participation data, and game-mode-specific information for:

- Guild Duel
- Clashfronts
- Battle Drills

## Main Features

- View guild information and members
- Add, edit, and delete guild members
- Create and edit guild events
- View events through a calendar
- Select specific events for each game mode
- Create, edit, and delete objectives
- Track Clashfronts matchups
- Track Guild Duel progress
- Track Battle Drills progress

## Project Structure

```text
GuildHub 2.0/
├── app.py
├── guildhub.db
├── schema.sql
├── static/
│   ├── Events.js
│   ├── ObjectivesEvent.js
│   ├── style.css
│   └── images/
└── templates/
    ├── Guild.html
    ├── Events.html
    ├── Objectives.html
    ├── ObjectivesEvent.html
    └── Members.html
```

## Notes

The application is currently designed to run locally using Flask's development server.

SQLite foreign key support is enabled when the application connects to the database.