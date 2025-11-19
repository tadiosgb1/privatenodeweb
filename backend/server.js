const express = require('express');
const testimonialRoutes = require('./routes/testimonialRoutes.js');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Import models properly
const db = require('./models');

// Import routes
const teamRoutes = require('./routes/teamRoutes.js');
const userRoutes = require('./routes/userRoutes.js');
const subscriberRoutes = require('./routes/subscriberRoutes.js');
const awardRoutes = require('./routes/awardRoutes.js');
const contactRoutes = require('./routes/contactRoutes.js');
const serviceRoutes = require('./routes/serviceRoutes.js');
const partnerRoutes = require('./routes/partnerRoutes.js');
const newsRoutes = require('./routes/newsRoutes.js');
const eventRoutes = require('./routes/eventRoutes.js');
const categoryRoutes = require('./routes/categoryRoutes.js');
const galleryRoutes = require('./routes/galleryRoutes.js');

// Middleware
app.use(cors());
app.use(express.json());

// Connect and sync DB
db.sequelize.sync({ alter: true })
  .then(() => console.log("📦 Database synced"))
  .catch(err => console.error("❌ DB Error:", err));

// Routes
app.use("/api/gallery", galleryRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/event", eventRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/partner", partnerRoutes);
app.use("/api/service", serviceRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/award", awardRoutes);
app.use("/api/subscriber", subscriberRoutes);
app.use("/api/user", userRoutes);
app.use("/api/team", teamRoutes);

app.use("/api/testimonial", testimonialRoutes);
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
