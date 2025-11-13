# Contributing to Health Records Tracker App

Thank you for your interest in contributing to the Health Records Tracker App! We welcome contributions from the community.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Documentation](#documentation)

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting Started

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Health-Records-Tracker-App.git
   cd Health-Records-Tracker-App
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/UNC-GDSC/Health-Records-Tracker-App.git
   ```

4. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install

   # Frontend
   cd ../frontend
   npm install
   ```

5. **Set up environment variables**
   ```bash
   # Copy example env files
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env
   ```

6. **Start development servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev

   # Terminal 2 - Frontend
   cd frontend
   npm start
   ```

## Development Process

1. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

2. **Make your changes**
   - Write clean, maintainable code
   - Follow the coding standards
   - Add tests for new features
   - Update documentation as needed

3. **Test your changes**
   ```bash
   # Backend tests
   cd backend
   npm test

   # Frontend tests
   cd frontend
   npm test
   ```

4. **Lint your code**
   ```bash
   # Backend
   cd backend
   npm run lint:fix

   # Frontend
   cd frontend
   npm run lint:fix
   ```

5. **Format your code**
   ```bash
   npm run format
   ```

## Pull Request Process

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push your changes**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request**
   - Go to the original repository on GitHub
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template with:
     - Clear description of changes
     - Related issue numbers
     - Screenshots (if applicable)
     - Testing performed

4. **PR Review Process**
   - Maintainers will review your PR
   - Address any requested changes
   - Once approved, your PR will be merged

## Coding Standards

### Backend (Node.js/Express)

- Use ES6+ features
- Follow RESTful API conventions
- Use async/await for asynchronous operations
- Add JSDoc comments for functions
- Handle errors properly
- Validate all inputs
- Use meaningful variable and function names

### Frontend (React)

- Use functional components with hooks
- Follow React best practices
- Use Material-UI components consistently
- Keep components small and focused
- Use meaningful component and variable names
- Add PropTypes for component props

### General

- Use 2 spaces for indentation
- Use single quotes for strings
- Add semicolons
- Follow ESLint and Prettier configurations
- Write self-documenting code
- Add comments for complex logic

## Testing

### Backend Testing

- Write unit tests for controllers
- Write integration tests for API endpoints
- Aim for >80% code coverage
- Use Jest and Supertest

```bash
cd backend
npm test
npm run test:coverage
```

### Frontend Testing

- Write unit tests for components
- Write integration tests for user flows
- Use React Testing Library
- Test user interactions

```bash
cd frontend
npm test
npm run test:coverage
```

## Documentation

- Update README.md if you change setup process
- Add JSDoc comments for new functions
- Update API documentation in Swagger
- Add inline comments for complex logic
- Update CHANGELOG.md for notable changes

## Commit Messages

Follow conventional commits format:

```
type(scope): subject

body

footer
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Example:
```
feat(backend): add patient search functionality

Add endpoint to search patients by name and date of birth.
Includes pagination and sorting options.

Closes #123
```

## Questions?

If you have questions, feel free to:
- Open an issue
- Contact the maintainers
- Join our community discussions

Thank you for contributing!
