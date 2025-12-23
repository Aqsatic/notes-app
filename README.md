# AI-Powered Notes Application
## Student Project Submission

**Student Name:** Aqsa
**Course:** Web Development with AI

---

## Project Overview

This is a web-based notes application that allows users to create, manage, and enhance their notes using artificial intelligence. The application demonstrates full-stack development skills including frontend design, backend API development, database management, and third-party API integration.

## Project Objectives

The main goal of this project was to build a functional notes management system with the following capabilities:
1. **CRUD Operations**: Users can Create, Read, Update, and Delete notes
2. **AI Integration**: Leverage OpenAI's ChatGPT API to help users improve their writing
3. **Modern Web Stack**: Implement using industry-standard technologies (React, Node.js, MongoDB)
4. **User-Friendly Interface**: Design a clean, intuitive interface suitable for students and professionals

## Technologies Used

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 | Building interactive user interface with component-based architecture |
| **Backend** | Node.js + Express | Creating RESTful API endpoints for data operations |
| **Database** | MongoDB Atlas | Cloud-based NoSQL database for storing notes |
| **AI Service** | OpenAI API (GPT-5-Mini) | Providing intelligent text summarization and writing improvement |
| **Routing** | React Router | Client-side navigation between pages |
| **HTTP Client** | Axios | Making API requests from frontend to backend |

## Key Features Implemented

### 1. Note Management
- **Create Notes**: Users can add new notes with a title and content
- **View All Notes**: Homepage displays all notes in a responsive grid layout
- **Edit Notes**: Users can update existing notes
- **Delete Notes**: Users can remove notes with confirmation dialog
- **Automatic Timestamps**: Each note tracks creation and update times

### 2. AI-Powered Features
- **Summarize Note**: Generates a concise summary of the note content using AI
- **Improve Writing**: Rewrites the note content with better grammar, clarity, and professionalism
- **Interactive Modal**: AI results appear in a modal window where users can review and apply changes

### 3. User Interface
- Clean, minimal design suitable for a student project
- Responsive layout that works on different screen sizes
- Color-coded buttons for different actions (Edit: green, Delete: red, AI: purple)
- Loading states for asynchronous operations
- Error messages for better user feedback

## How to Set Up and Run

### Prerequisites
- Node.js installed (version 14 or higher)
- MongoDB Atlas account (free tier)
- OpenAI API key

### Installation Steps

**1. Install Backend Dependencies**
```bash
cd backend
npm install
```

**2. Configure Backend Environment**

Create a `.env` file in the `backend` folder with:
```
PORT=3001
MONGODB_URI=your_mongodb_atlas_connection_string
OPENAI_API_KEY=your_openai_api_key
```

**3. Seed Sample Data (Optional)**
```bash
npm run seed
```
This adds 6 sample notes to demonstrate the application.

**4. Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

**5. Configure Frontend Environment**

Create a `.env` file in the `frontend` folder with:
```
REACT_APP_API_URL=http://localhost:3001/api
```

### Running the Application

**Start Backend Server:**
```bash
cd backend
npm run dev
```
Backend runs on: `http://localhost:3001`

**Start Frontend Application:**
```bash
cd frontend
npm start
```
Frontend runs on: `http://localhost:3000`

## Application Workflow

1. **Homepage**: Displays all existing notes in a grid format
2. **Create Note**: Click "Create New Note" button → Fill in title and content → Save
3. **Edit Note**: Click "Edit" on any note → Modify content → Use AI features if needed → Save
4. **AI Summarize**: While editing, click "AI Summarize Note" to get a short summary
5. **AI Improve**: While editing, click "Improve Writing" to get enhanced version
6. **Delete Note**: Click "Delete" on any note → Confirm deletion

## API Architecture

### Backend Endpoints

**Notes API (`/api/notes`)**
- `GET /` - Retrieve all notes
- `GET /:id` - Retrieve specific note by ID
- `POST /` - Create new note
- `PUT /:id` - Update existing note
- `DELETE /:id` - Delete note

**AI API (`/api/ai`)**
- `POST /summarize` - Generate summary of provided text
- `POST /improve` - Enhance writing quality of provided text

### Data Model

**Note Schema:**
```javascript
{
  title: String (required),
  content: String (required),
  createdAt: Date (auto-generated),
  updatedAt: Date (auto-generated)
}
```

## Project Structure

```
Notes App/
│
├── backend/                 # Backend server code
│   ├── config/
│   │   └── db.js           # MongoDB connection setup
│   ├── models/
│   │   └── Note.js         # Mongoose schema for notes
│   ├── routes/
│   │   ├── noteRoutes.js   # CRUD endpoints
│   │   └── aiRoutes.js     # AI integration endpoints
│   ├── seeder.js           # Database seeding script
│   ├── server.js           # Main Express server
│   ├── package.json        # Backend dependencies
│   └── .env                # Environment variables
│
├── frontend/               # React frontend code
│   ├── src/
│   │   ├── components/
│   │   │   ├── NotesList.js     # Homepage with all notes
│   │   │   ├── CreateNote.js    # Create note form
│   │   │   ├── EditNote.js      # Edit note form with AI
│   │   │   └── AIModal.js       # Modal for AI results
│   │   ├── App.js               # Main React component
│   │   ├── api.js               # API service functions
│   │   └── index.js             # React entry point
│   ├── package.json             # Frontend dependencies
│   └── .env                     # Frontend environment variables
│
└── README.md               # This documentation file
```

## Learning Outcomes

Through this project, I gained experience in:

1. **Full Stack Development**: Building both frontend and backend from scratch
2. **RESTful API Design**: Creating well-structured API endpoints
3. **React Development**: Component-based architecture, hooks (useState, useEffect), routing
4. **Database Management**: Schema design, CRUD operations with MongoDB
5. **Third-Party API Integration**: Working with OpenAI's API for AI features
6. **Environment Configuration**: Managing sensitive data with environment variables
7. **Error Handling**: Implementing proper error messages and loading states
8. **Asynchronous Programming**: Using async/await for API calls
9. **Git Version Control**: Managing code with version control best practices

## Challenges Faced and Solutions

1. **Port Permission Issues**: Port 5000 was restricted on Windows → Changed to port 3001
2. **MongoDB Connection**: Special characters in password → Used URL encoding (`@` → `%40`)
3. **CORS Errors**: Frontend couldn't access backend → Configured CORS middleware properly
4. **AI API Costs**: OpenAI API usage → Used GPT-5-Mini-turbo (cheaper) and limited token usage

## Future Enhancements

If given more time, I would add:
- User authentication (login/signup with JWT)
- Note categories or tags for organization
- Search functionality
- Export notes to PDF or Markdown
- Rich text editor for formatting
- Collaborative note sharing
- Dark mode toggle

## Conclusion

This project demonstrates a complete full-stack application with modern web technologies. It showcases the ability to integrate multiple technologies, handle asynchronous operations, manage state, and create a user-friendly interface. The AI integration adds practical value by helping users improve their writing and save time.

---

## References

- React Documentation: https://react.dev
- Express.js Documentation: https://expressjs.com
- MongoDB Documentation: https://docs.mongodb.com
- OpenAI API Documentation: https://platform.openai.com/docs

---

**Note**: This project was created for educational purposes. The code is organized, commented, and follows best practices suitable for a student project submission.
