# Teakwood Software — Corporate Website

> Demo project for the **GitHub End-to-End** series. Teakwood Software is a fictional small software house building its own corporate website. All names and data are fictional.

## Stack
- Static website (HTML + CSS)
- Docker (nginx) for local preview
- CI with GitHub Actions

## Getting started
```bash
docker build -t corporate-website .
docker run --rm -p 8080:80 corporate-website
```
Open http://localhost:8080

> This repository is a teaching demo. Nothing here is deployed to a real server.

## Project docs
- [Team and roles](docs/team.md)
- [Architecture overview](docs/architecture.md)
- [Roadmap](docs/roadmap.md)
- [Contributing](CONTRIBUTING.md)
