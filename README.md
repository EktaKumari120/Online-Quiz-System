# Online Quiz System

A comprehensive full-stack quiz application built with React, Node.js, Express, and SQLite. Features role-based authentication, real-time quiz management, and detailed performance tracking.

## 🚀 Features

### For Administrators
- **Question Management**: Create, edit, and delete quiz questions with multiple-choice options
- **Dashboard Analytics**: View total questions and system statistics
- **Real-time Updates**: All changes are immediately reflected in the database
- **Secure Access**: Role-based authentication ensures only admins can manage content

### For Students
- **Interactive Quizzes**: Take quizzes with an intuitive interface
- **Instant Results**: Get immediate feedback with detailed score breakdowns
- **Performance Tracking**: View quiz history and average scores
- **Progress Monitoring**: Track improvement over time

### Technical Features
- **JWT Authentication**: Secure token-based authentication system
- **Role-based Access Control**: Separate interfaces for admins and students
- **Real-time Validation**: Form validation and error handling
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Data Persistence**: SQLite database for reliable data storage

## 📋 Requirements

### System Requirements
- **Node.js**: v18.0.0 or higher
- **npm**: v8.0.0 or higher
- **Modern Web Browser**: Chrome, Firefox, Safari, or Edge

### Dependencies
- **Frontend**: React 18+, TypeScript, Tailwind CSS, React Router
- **Backend**: Express.js, SQLite3, JWT, bcryptjs
- **Development**: Vite, Concurrently, Nodemon


## 🎯 Usage

### Getting Started

1. **Sign Up**: Create an account by selecting either "Admin" or "Student" role
2. **Login**: Use your credentials to access the appropriate dashboard

### For Administrators

#### Managing Questions

#### Admin Dashboard Features
- **Add Questions**: Click "Add New Question" to create quiz content
- **Edit Questions**: Click the edit icon to modify existing questions
- **Delete Questions**: Remove questions with confirmation dialog
- **View Statistics**: Monitor total questions and system usage

### For Students

#### Taking Quizzes
1. Navigate to the "Take Quiz" tab
2. Click "Start Quiz" to begin
3. Select answers for each question
4. Submit when complete to see results

#### Viewing Results
- **Immediate Feedback**: See correct/incorrect answers after submission
- **Score Tracking**: View percentage scores and detailed breakdowns
- **History**: Access previous quiz attempts and performance trends

## 🏗️ Project Structure

```
online-quiz-system/
├── src/                          # Frontend React application
│   ├── components/               # React components
│   │   ├── AdminDashboard.tsx   # Admin interface
│   │   ├── StudentDashboard.tsx # Student interface
│   │   ├── Login.tsx            # Authentication
│   │   ├── Signup.tsx           # User registration
│   │   ├── Quiz.tsx             # Quiz interface
│   │   └── QuestionForm.tsx     # Question management
│   ├── context/                 # React context providers
│   │   └── AuthContext.tsx      # Authentication state
│   ├── services/                # API service layer
│   │   └── api.ts               # HTTP client functions
│   └── App.tsx                  # Main application component
├── server/                      # Backend Express application
│   ├── routes/                  # API route handlers
│   │   ├── auth.js              # Authentication endpoints
│   │   ├── questions.js         # Question CRUD operations
│   │   └── quiz.js              # Quiz submission and results
│   ├── database.js              # SQLite database setup
│   ├── auth.js                  # JWT middleware
│   └── server.js                # Express server configuration
├── package.json                 # Project dependencies
└── README.md                    # Project documentation
```

