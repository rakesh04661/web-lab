const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());

app.post('/api/contact', (req, res) => {
  const newSubmission = req.body;

  // Read current data
  fs.readFile('submissions.json', (err, data) => {
    let submissions = [];
    if (!err && data.length > 0) {
      submissions = JSON.parse(data);
    }

    // Add new data
    submissions.push({ ...newSubmission, date: new Date() });

    // Write back to "Database" file
    fs.writeFile('submissions.json', JSON.stringify(submissions, null, 2), (err) => {
      if (err) return res.status(500).send("Error writing to file");
      res.status(200).send("Message Saved!");
    });
  });
});

app.listen(5000, () => console.log('Backend running on port 5000'));