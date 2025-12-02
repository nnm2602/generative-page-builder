# Generative Page Builder

Dynamic visual page builder for React Native. Describe what you want and it generates the page for you.

## Quick Start

```bash
# Install frontend deps
npm install

# Install backend deps
cd server && npm install

# Start backend
cd server && npm start

# Start frontend
npm start
```

## What It Does

This app lets you create custom pages by describing them in plain English. The system generates JSX code that renders as native React Native components.

**Example:**
- You say: "Show me a dashboard with metrics and a list"
- System generates: Cards with metric displays and list items
- You get: A fully functional page

## Features

- **Dynamic Generation** - Describe pages in plain English
- **Visual Preview** - See generated pages instantly
- **Component Library** - Cards, metrics, lists, headings
- **Firebase Storage** - Save and load your pages
- **Mobile & Web** - Works on iOS, Android, and web

## Setup

### 1. Firebase

Create a Firebase project and get your config:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project
3. Enable Firestore
4. Get your web app config
5. Download service account key for backend

### 2. Configure Frontend

Copy `.env.example` to `.env` and fill in your Firebase config:

```bash
REACT_APP_FIREBASE_API_KEY=your-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project
REACT_APP_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456
REACT_APP_FIREBASE_APP_ID=1:123456:web:abc

REACT_APP_API_BASE_URL=http://localhost:3000/api
REACT_APP_USER_ID=your-user-id
```

### 3. Configure Backend

Copy `server/.env.example` to `server/.env`:

```bash
FIREBASE_PROJECT_ID=your-project
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
PORT=3000
```

## Usage

### Mobile App

```bash
npm start          # Dev server
npm run ios        # iOS simulator
npm run android    # Android emulator
npm run web        # Browser
```

### Create a Page

1. Tap "New Page"
2. Enter a title
3. Describe what you want
4. Tap "Generate Page"
5. View your generated page!

**Example Descriptions:**
- "A dashboard showing key metrics and stats"
- "A list of items with titles and values"
- "Show me important numbers with big text"

## Components

The generator can use these components:

- **Card** - Container with background
- **Heading** - Large text (levels 1-3)
- **BodyText** - Paragraph text
- **Metric** - Big number with label
- **ListItem** - Row with title, subtitle, value

## Architecture

```
page-builder-ai/
├── src/
│   ├── screens/
│   │   ├── PageGalleryScreen.js   # List of pages
│   │   ├── PageViewScreen.js      # View a page
│   │   └── PageCreateScreen.js    # Create new page
│   ├── components/
│   │   ├── PageRenderer.js        # Renders JSX
│   │   └── ui/                    # UI components
│   ├── services/
│   │   ├── jsxParser.js           # Parse JSX strings
│   │   └── pageApi.js             # API calls
│   └── config/
│       └── firebase.js            # Firebase setup
└── server/
    └── index.js                   # Backend API
```

## How It Works

1. **User Input** - You describe the page
2. **Code Generation** - Backend generates JSX code
3. **JSX Parsing** - Parser converts string to component tree
4. **Rendering** - React Native renders the components
5. **Storage** - Page saved to Firestore

## Extending

### Add New Components

1. Create component in `src/components/ui/`
2. Add to `COMPONENT_MAP` in `PageRenderer.js`
3. Update backend to include in generation

### Custom Page Generation

Replace `generateDemoPage()` in `server/index.js` with:
- Template system
- Rule engine
- Custom logic
- External API

## Troubleshooting

**"Failed to generate page"**
- Check backend is running
- Verify API_BASE_URL in `.env`
- Check server logs

**"Failed to load pages"**
- Verify Firebase config
- Check Firestore rules
- Ensure collection exists

**Components not rendering**
- Check JSX syntax in generated code
- Verify component names match `COMPONENT_MAP`
- Check console for errors

## License

MIT

## Author

Nhat Nam Tran
