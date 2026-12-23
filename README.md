# Daily Journal

**NOTE:** This project doesn't have much security. Please do not input sensitive information into it. Also the database takes a while to start up after periods of inactivity so operations like sign-up/sign-in may take a while the first time.

## About The Project

This project began when I became lazy maintaining my physical daily journal and also wasn't looking forward to the idea of accumulating a stack of filled-out journals years down the line.

This is an opinionated take on a daily journal, designed to make the habit of journaling a little easier and more intentional. It keeps things simple while introducing a few features that help make each entry more meaningful.

- **Daily Journal Entries** – A dedicated space to reflect on your day, write down your thoughts, and document everyday moments.
- **Daily Checklist** – A checklist attached to each journal entry to keep track of daily tasks, activities, or personal goals.
- **Mood Calendar** – A visual overview of your moods over time, making it easier to reflect on emotional patterns and see how you've been feeling day to day.

## Technologies

- React
- TypeScript
- Shadcn/UI
- Node.js
- Entity Framework Core
- ASP.NET Web API
- PostgreSQL (Hosted on Neon)

## Getting Started

### Production

Check out the website [here](https://frdailyjournal.onrender.com). FYI there isn't much security so make sure not to input sensitive information into the website. For privacy, please check out the instructions below to build the website in development

### Development

1. Ensure you have Node.js and .NET 11 installed
2. Clone the repository
3. Create an SQLite database called `daily-journal` in the 'Data' directory
4. Run `npm install` then `npm run dev` in the frontend directory
5. Run `dotnet run` in the backend directory

## Usage

Sign-up to start creating and tracking journals
![Sign-up dialog](frontend/src/assets/1.png)

Each journal is tied to a specific year, meaning entries can't be dated to outside that target year
![Create journal dialog](frontend/src/assets/2.png)

Each day can be rated from one (orange) to five (pink). You can view all your ratings through the mood calendar
![Daily rating](frontend/src/assets/3.gif)

A checklist accompanies each entry to hold small, daily goals
![Entry checklist](frontend/src/assets/4.gif)

## Roadmap

- [ ] Implment journal backup
