# 🦷 California Dental AI Employee

Autonomous AI agent for dental practice - handles scheduling, qualification, and multi-channel outreach.

## 🎯 Capabilities

### 1. Patient Chat & FAQ
- 24/7 instant responses
- Answers common questions
- Collects patient information
- Routes to appropriate services

### 2. Patient Qualification
- Insurance status scoring
- Urgency assessment
- Concern-based routing
- Lead scoring system

### 3. Appointment Booking
- Real-time availability
- Multi-service support
- Confirmation & reminders
- Reschedule/cancel handling

### 4. Multi-Channel Outreach

| Channel | Description |
|---------|-------------|
| 📧 **Email** | Automated campaigns, reminders, follow-ups |
| 📸 **Instagram** | DM automation, engagement |
| 📞 **Cold Calls** | AI voice outreach, voicemail |
| 💼 **LinkedIn** | Connection requests, messages |

## 🚀 Quick Demo

Open `index.html` in a browser to see the AI Employee in action!

```bash
# View demo
open index.html
```

## 📊 Patient Qualification Score

| Score | Priority | Action |
|-------|----------|--------|
| 90-100 | P1 | Schedule immediately |
| 70-89 | P2 | Book within 24h |
| 50-69 | P3 | Follow up 1 week |
| 0-49 | P4 | Marketing list |

## 🔧 API Integration

```javascript
// Qualify a patient
POST /api/qualify
{
  "name": "John Doe",
  "phone": "(555) 123-4567",
  "insurance": "PPO",
  "concern": "cleaning",
  "urgency": "low"
}

// Send outreach
POST /api/outreach/email
POST /api/outreach/call

// AI Chat
POST /api/chat
```

## 📈 Features

### Outreach Dashboard
- Campaign management
- Response tracking
- Performance metrics
- Lead scoring

### Automation
- Email sequences
- SMS reminders
- Follow-up automation
- Appointment reminders

## 💰 Monetization

| Feature | Implementation |
|---------|---------------|
| Basic AI Chat | Free with website |
| Email Automation | $29/mo |
| Full Outreach Suite | $99/mo |
| Enterprise Custom | Contact for pricing |

## 🛠️ Tech Stack

- **Frontend**: HTML, Tailwind CSS
- **Backend**: Node.js, Express
- **AI**: Google Gemini
- **Integrations**: Twilio, SendGrid, LinkedIn API

## 📝 Setup

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Add API keys

# Start API server
npm start
```

## 🎓 Use Cases

1. **New Patient Intake** - Qualify leads automatically
2. **Appointment Reminders** - Reduce no-shows
3. **Reactivation Campaigns** - Win back inactive patients
4. **Emergency Routing** - Immediate response for urgent cases
5. **Social Engagement** - Instagram & LinkedIn outreach

---

Built for California Dental by California Dental AI 🦷
