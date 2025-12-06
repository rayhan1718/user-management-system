const express = require('express');
const app = express();
const userRoutes = require('./routes/user');

// JSON ডাটা বোঝার জন্য মিডলওয়্যার
app.use(express.json());

// রাউট ব্যবহার (Base URL: /api)
app.use('/', userRoutes);

// সার্ভার রান করা
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});