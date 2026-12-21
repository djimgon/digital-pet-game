# 🐣 Digital Pet Game

Adopt, feed, play with, and take care of your virtual pet!

A modern, responsive virtual pet game built with **React, TypeScript, and Vite**. Create your own digital companion, manage its needs, and watch its mood change through an interactive and colorful interface.

Built as part of the freeCodeCamp curriculum and refactored into a modular React application with a custom hook for game state management.

## 📸 Preview

### Welcome Screen

![Digital Pet Game — Welcome Screen](frontend/docs/screenshots/digital-pet-game-welcome.png)

## ✨ Features

- 🐣 **Virtual Pet Creation** — Choose a name and start caring for your digital companion.
- 🍔 **Interactive Actions** — Feed, play with, and let your pet sleep.
- 📊 **Dynamic Statistics** — Track hunger, happiness, and energy through animated progress bars.
- 😊 **Mood System** — Automatically determine your pet's mood based on its current statistics.
- ⏱️ **Real-Time Updates** — Pet statistics change automatically over time.
- 🎨 **Responsive Design** — Modern interface with smooth animations, optimized for desktop and mobile.
- ⚛️ **Custom React Hook** — Centralized game state management and application logic.
- 🏗️ **Modular Architecture** — Reusable React components, utility functions, and strongly typed data models.
- 🚀 **Containerized Development** — Powered by Docker, Vite, and Nginx.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface and state management |
| TypeScript | Application logic and static typing |
| Vite | Development server and production bundling |
| HTML5 | Semantic page structure |
| CSS3 | Responsive design, animations, and styling |
| Node.js | JavaScript development environment |
| Yarn | Package management |
| Docker | Containerized development |
| Docker Compose | Multi-container orchestration |
| Nginx | Web server and reverse proxy |
| Make | Development workflow automation |
| Git | Version control |

## 🚀 Getting Started

The project includes a Docker-based development environment for consistent setup across different machines.

### Prerequisites

Make sure the following tools are installed:

- Docker
- Docker Compose
- Make
- Git

### Installation

**1. Clone the repository**

```bash
git clone git@github.com:djimgon/digital-pet-game.git
cd digital-pet-game
```

**2. Initialize the development environment**

```bash
make init
```

This command initializes the Docker-based development environment, builds the required containers, and installs frontend dependencies.

**3. Open the application**

Once the containers are running, visit:

[http://localhost:8080](http://localhost:8080)

### Stop the Application

```bash
make down
```

## 📁 Project Structure

```text
digital-pet-game/
├── frontend/
│   ├── docker/
│   ├── docs/
│   │   └── screenshots/
│   │       ├── digital-pet-game-welcome.png
│   │       └── digital-pet-game-gameplay.png
│   ├── src/
│   │   ├── components/
│   │   │   ├── PetActions.tsx
│   │   │   ├── PetAvatar.tsx
│   │   │   ├── PetForm.tsx
│   │   │   ├── PetStat.tsx
│   │   │   └── PetStats.tsx
│   │   ├── constants/
│   │   │   └── pet.ts
│   │   ├── enums/
│   │   │   ├── Action.ts
│   │   │   └── PetMood.ts
│   │   ├── hooks/
│   │   │   └── usePetGame.ts
│   │   ├── types/
│   │   │   └── pet.ts
│   │   ├── utils/
│   │   │   └── pet.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── yarn.lock
├── gateway/
├── docker-compose.yml
├── Makefile
├── README.md
└── LICENSE
```

The application follows a modular architecture with reusable components, strongly typed data models, utility functions, centralized configuration, and a custom React hook that separates game logic from the user interface.

## ✅ Testing & Project Status

All 45 freeCodeCamp laboratory tests passed using the React and TypeScript implementation.

After successfully completing the laboratory, the application was refactored into a modular architecture to improve readability, maintainability, and reusability.

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Dmitry Goncharov**

Full-Stack Web Developer

[GitHub Profile](https://github.com/djimgon)

⭐ If you find this project useful, consider giving it a star!

Built with React, TypeScript, and a passion for modern web development.