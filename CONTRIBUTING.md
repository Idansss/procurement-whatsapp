# Contributing to Procurement WhatsApp

Thank you for your interest in contributing to Procurement WhatsApp!

## Development Setup

1. **Prerequisites**
   - Node.js 18+
   - Docker and Docker Compose
   - PostgreSQL 14+
   - Redis 7+

2. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/procurement-whatsapp.git
   cd procurement-whatsapp
   ```

3. **Install dependencies**
   ```bash
   npm run install:all
   ```

4. **Set up environment variables**
   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

5. **Start infrastructure services**
   ```bash
   docker-compose up -d
   ```

6. **Run database migrations**
   ```bash
   npm run migration:run --workspace=backend
   ```

7. **Start development servers**
   ```bash
   # Backend (Terminal 1)
   npm run dev:backend

   # Frontend (Terminal 2)
   npm run dev:frontend
   ```

## Project Structure

```
procurement-whatsapp/
├── backend/          # NestJS API + WebSocket server
├── frontend/         # Next.js web application
├── mobile/           # React Native mobile app
├── shared/           # Shared types and utilities
└── docs/             # Documentation
```

## Coding Standards

- Use TypeScript for all code
- Follow the existing code style
- Write tests for new features
- Update documentation as needed
- Use conventional commits

## Pull Request Process

1. Create a feature branch from `main`
2. Make your changes
3. Write/update tests
4. Run linters and tests
5. Submit a pull request
6. Wait for code review

## Code Review Guidelines

- Be respectful and constructive
- Focus on code quality and maintainability
- Test thoroughly
- Document complex logic

## Questions?

Feel free to open an issue for any questions or concerns.

