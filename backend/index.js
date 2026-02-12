const express = require('express');
const cors = require('cors');
const { documents, dashboardStats } = require('./data');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Get all documents
app.get('/api/documents', (req, res) => {
    res.json(documents);
});

// Get document by ID
app.get('/api/documents/:id', (req, res) => {
    const doc = documents.find(d => d.id === req.params.id);
    if (doc) {
        res.json(doc);
    } else {
        res.status(404).json({ message: "Document not found" });
    }
});

// Get dashboard stats
app.get('/api/stats', (req, res) => {
    res.json(dashboardStats);
});

// Mock upload endpoint
app.post('/api/upload', (req, res) => {
    const newDoc = {
        id: `doc_${Date.now()}`,
        name: req.body.name || "Untitled_Document.pdf",
        project: "New Project",
        updatedAt: new Date().toISOString(),
        status: "SCANNING",
        type: "Contract",
        overallScore: 0,
        flags: 0,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        clauses: []
    };
    // In a real app, we would push to DB. Here we just return mock success.
    res.status(201).json(newDoc);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
