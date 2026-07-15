import express from 'express';
import cors from 'cors';
import { db } from './db';
import { services, portfolios, testimonials, contacts, consultations, newsletters } from './db/schema';
import { desc, eq } from 'drizzle-orm';
import { ClerkExpressRequireAuth } from '@clerk/clerk-sdk-node';

const app = express();

app.use(cors());
app.use(express.json());

// ─── Public API ────────────────────────────────────────────────────────────

app.get('/api/services', async (req, res) => {
  try {
    const data = await db.select().from(services).orderBy(desc(services.createdAt));
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

app.get('/api/portfolio', async (req, res) => {
  try {
    const data = await db.select().from(portfolios).orderBy(desc(portfolios.createdAt));
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch portfolio' });
  }
});

app.get('/api/testimonials', async (req, res) => {
  try {
    const data = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch testimonials' });
  }
});

app.post('/api/contact', async (req, res) => {
  try {
    const { name, company, email, phone, service, budget, message } = req.body;
    await db.insert(contacts).values({ name, company, email, phone, service, budget, message });
    // TODO: Send email using Resend
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

app.post('/api/consultation', async (req, res) => {
  try {
    const { name, email, phone, company, businessType, service, notes } = req.body;
    await db.insert(consultations).values({ name, email, phone, company, businessType, service, notes });
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit consultation form' });
  }
});

app.post('/api/newsletter', async (req, res) => {
  try {
    const { email } = req.body;
    await db.insert(newsletters).values({ email }).onConflictDoNothing();
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to subscribe to newsletter' });
  }
});

// ─── Protected Admin API ───────────────────────────────────────────────────
// Use Clerk middleware to protect all routes under /api/admin
app.use('/api/admin', ClerkExpressRequireAuth());

app.get('/api/admin/contacts', async (req, res) => {
  const data = await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  res.json(data);
});

app.get('/api/admin/consultations', async (req, res) => {
  const data = await db.select().from(consultations).orderBy(desc(consultations.createdAt));
  res.json(data);
});

const PORT = process.env.PORT || 3001;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

export default app;
