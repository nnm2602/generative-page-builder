const express = require('express');
const cors = require('cors');
const admin = require('firebase-admin');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Firebase Admin (you'll need to add your service account)
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    })
  });
}

const db = admin.firestore();

/**
 * POST /api/pages/generate
 * Generate a page dynamically based on description
 */
app.post('/api/pages/generate', async (req, res) => {
  try {
    const { title, description, userId } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: 'title and description required' });
    }

    // Demo: Generate page based on keywords
    // In production, use your own generation logic
    const jsxCode = generateDemoPage(title, description);

    const pageData = {
      title,
      description,
      jsxCode,
      userId: userId || 'demo-user',
      createdAt: new Date().toISOString(),
    };

    res.json({
      success: true,
      pageData,
    });
  } catch (error) {
    console.error('Error generating page:', error);
    res.status(500).json({ error: 'Failed to generate page' });
  }
});

/**
 * POST /api/pages
 * Save a page to Firestore
 */
app.post('/api/pages', async (req, res) => {
  try {
    const pageData = req.body;

    if (!pageData.title || !pageData.jsxCode) {
      return res.status(400).json({ error: 'title and jsxCode required' });
    }

    const pageRef = db.collection('pages').doc();
    await pageRef.set({
      ...pageData,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    res.json({
      success: true,
      pageId: pageRef.id,
    });
  } catch (error) {
    console.error('Error saving page:', error);
    res.status(500).json({ error: 'Failed to save page' });
  }
});

/**
 * DELETE /api/pages/:pageId
 * Delete a page
 */
app.delete('/api/pages/:pageId', async (req, res) => {
  try {
    const { pageId } = req.params;
    await db.collection('pages').doc(pageId).delete();

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting page:', error);
    res.status(500).json({ error: 'Failed to delete page' });
  }
});

/**
 * Demo page generator - keyword-based
 * In production, replace this with actual Page generation
 */
function generateDemoPage(title, description) {
  // Generate a simple demo page based on description keywords
  const hasMetrics = description.toLowerCase().includes('metric') ||
                     description.toLowerCase().includes('number') ||
                     description.toLowerCase().includes('stat');

  const hasList = description.toLowerCase().includes('list') ||
                  description.toLowerCase().includes('item');

  let jsxCode = `<ScrollView>
  <Card>
    <Heading level={1}>${title}</Heading>
    <BodyText>${description}</BodyText>
  </Card>`;

  if (hasMetrics) {
    jsxCode += `
  <Card>
    <Metric label="Total" value="42" unit="items" />
  </Card>
  <Card>
    <Metric label="Progress" value="75" unit="%" />
  </Card>`;
  }

  if (hasList) {
    jsxCode += `
  <Card>
    <Heading level={2}>Items</Heading>
    <ListItem title="Item 1" subtitle="Description" value="$10" />
    <ListItem title="Item 2" subtitle="Description" value="$20" />
    <ListItem title="Item 3" subtitle="Description" value="$30" />
  </Card>`;
  }

  jsxCode += `
</ScrollView>`;

  return jsxCode;
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
