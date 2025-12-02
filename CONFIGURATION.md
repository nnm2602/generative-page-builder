# Configuration

## Firebase Setup

### 1. Create Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name
4. Disable Google Analytics (optional)
5. Click "Create project"

### 2. Enable Firestore

1. In Firebase console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode"
4. Select a location
5. Click "Enable"

### 3. Get Web Config

1. Go to Project Settings (gear icon)
2. Scroll to "Your apps"
3. Click "Web" icon (</>)
4. Register app
5. Copy the config object

### 4. Get Service Account

1. Go to Project Settings > Service Accounts
2. Click "Generate new private key"
3. Save the JSON file

## Environment Variables

### Frontend (.env)

```bash
# Firebase Web Config
REACT_APP_FIREBASE_API_KEY=AIza...
REACT_APP_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123456789:web:abc123

# API Configuration
REACT_APP_API_BASE_URL=http://localhost:3000/api
REACT_APP_USER_ID=your-user-id
```

### Backend (server/.env)

```bash
# Firebase Admin SDK (from service account JSON)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour\nPrivate\nKey\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com

# Server Port
PORT=3000
```

**Note:** Keep the `\n` characters in the private key string!

## Firestore Rules

For development, use test mode rules:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

For production, restrict access:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /pages/{pageId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## API Endpoints

Your backend needs these endpoints:

### POST `/api/pages/generate`
Generate a new page dynamically.

**Body:**
```json
{
  "title": "My Dashboard",
  "description": "Show metrics and a list",
  "userId": "user-123"
}
```

### POST `/api/pages`
Save a page to Firestore.

**Body:**
```json
{
  "title": "My Page",
  "description": "...",
  "jsxCode": "<View>...</View>",
  "userId": "user-123"
}
```

### DELETE `/api/pages/:pageId`
Delete a page.

## Troubleshooting

**Firebase not connecting?**
- Double-check all env vars
- Restart dev server after changing `.env`
- Check Firebase console for errors

**Backend can't connect to Firebase?**
- Verify private key has `\n` preserved
- Check service account has correct permissions
- Ensure project ID matches

**Pages not saving?**
- Check Firestore rules
- Verify backend is running
- Check browser console for errors
