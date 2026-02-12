/**
 * California Dental AI Employee - Backend Services
 * Handles email, Instagram, cold calls, and LinkedIn outreach
 */

require('dotenv').config();
const express = require('express');
const { GoogleGenAI } = require('@google/genai');

const app = express();
app.use(express.json());

// AI Configuration
const AI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'demo-key' });

// Patient Qualification System
class PatientQualification {
  constructor() {
    this.qualificationCriteria = {
      insurance: { yes: 20, no: 10 },
      urgency: { high: 30, medium: 15, low: 5 },
      concern: ['cleaning', 'checkup', 'whitening', 'implant', 'emergency'],
      leadScore: 0
    };
  }

  qualify(patientData) {
    let score = 50; // Base score

    // Insurance scoring
    if (patientData.insurance && patientData.insurance !== 'none') {
      score += 20;
    }

    // Urgency scoring
    const urgencyScores = { high: 30, medium: 15, low: 5 };
    score += urgencyScores[patientData.urgency] || 0;

    // Concern scoring
    const concernScores = {
      emergency: 25,
      implant: 20,
      pain: 20,
      whitening: 10,
      cleaning: 10,
      checkup: 5
    };
    score += concernScores[patientData.concern] || 0;

    // Age scoring (new patients are more valuable)
    if (patientData.isNewPatient) score += 10;

    return {
      score: Math.min(score, 100),
      qualified: score >= 70,
      recommendation: this.getRecommendation(score, patientData),
      priority: this.getPriority(score)
    };
  }

  getRecommendation(score, patient) {
    if (score >= 90) return 'URGENT - Schedule immediately';
    if (score >= 70) return 'QUALIFIED - Book within 24 hours';
    if (score >= 50) return 'NURTURING - Follow up within 1 week';
    return 'LOW PRIORITY - Add to marketing list';
  }

  getPriority(score) {
    if (score >= 90) return 'P1';
    if (score >= 70) return 'P2';
    if (score >= 50) return 'P3';
    return 'P4';
  }
}

// Email Outreach Service
class EmailOutreach {
  constructor() {
    this.templates = {
      welcome: {
        subject: 'Welcome to California Dental! 🦷',
        body: `Hi {{name}},

Thank you for your interest in California Dental! We're excited to help you achieve a healthy, beautiful smile.

Dr. Anush Petrosyan and our team are here to provide you with the best dental care in San Fernando.

📅 Book your appointment: [booking-link]
📞 Call us: (818) 561-3880
📍 Visit us: San Fernando, CA

We accept most insurance plans and offer flexible payment options.

See you soon!
The California Dental Team`
      },
      reminder: {
        subject: 'Appointment Reminder - California Dental 📅',
        body: `Hi {{name}},

This is a friendly reminder about your upcoming appointment with California Dental.

📅 Date: {{date}}
⏰ Time: {{time}}
📍 Location: San Fernando, CA

Please arrive 15 minutes early and bring your insurance card.

Need to reschedule? Reply to this email or call (818) 561-3880.

See you soon!
California Dental Team`
      },
      followup: {
        subject: 'How was your visit? - California Dental',
        body: `Hi {{name}},

We hope you had a great experience at California Dental! 

We'd love to hear your feedback and see you again soon.

⭐ Leave a review: [google-review-link]
📅 Book your next visit: [booking-link]

Thank you for choosing California Dental!

Dr. Anush Petrosyan & Team`
      }
    };
  }

  async sendEmail(to, template, data) {
    console.log(`📧 Sending ${template} email to ${to}`);
    // In production: Integrate with SendGrid, AWS SES, or Gmail API
    return { success: true, to, template, messageId: `msg_${Date.now()}` };
  }

  async sendBulkEmails(recipients, template, data) {
    const results = await Promise.all(
      recipients.map(r => this.sendEmail(r.email, template, { ...data, name: r.name }))
    );
    return {
      sent: results.filter(r => r.success).length,
      failed: results.filter(r => !r.success).length
    };
  }
}

// Instagram DM Service
class InstagramOutreach {
  constructor() {
    this.username = 'california_dental';
    this.messageTemplates = {
      inquiry: `Hi {{name}}! 👋 Thanks for reaching out to California Dental! 

Dr. Petrosyan here! 🦷 How can we help you today?`,
      
      booking: `Perfect! 😊 Let's get you scheduled at California Dental!

📅 Available: Mon-Sat
📞 Call: (818) 561-3880
💻 Book online: [link]

We do cleanings, implants, whitening & more!`,
      
      followup: `Hi {{name}}! Just checking in - did you get a chance to book your dental appointment? 

We're here to help! 🦷✨`
    };
  }

  async sendDM(userId, messageTemplate, data) {
    console.log(`📸 Sending Instagram DM to ${userId}`);
    // In production: Use Instagram Graph API
    return { success: true, userId, message: this.messageTemplates[messageTemplate] };
  }
}

// Cold Calling Service
class ColdCalling {
  constructor() {
    this.script = {
      intro: `Hi {{name}}, this is calling from California Dental, reaching out because {{reason}}...`,
      booking: `Great! I can help you schedule your appointment right now. What time works best for you?`,
      voicemail: `Hi {{name}}, this is California Dental. Dr. Petrosyan here. We'd love to help with your dental needs. Give us a call back at (818) 561-3880. Thanks!`
    };
  }

  async initiateCall(phoneNumber, prospectData) {
    console.log(`📞 Initiating call to ${phoneNumber}`);
    // In production: Use Twilio Voice API
    return { 
      success: true, 
      callId: `call_${Date.now()}`,
      status: 'queued',
      phoneNumber 
    };
  }

  async leaveVoicemail(callId) {
    console.log(`📞 Leaving voicemail for ${callId}`);
    return { success: true, callId, status: 'voicemail_left' };
  }
}

// LinkedIn Outreach
class LinkedInOutreach {
  constructor() {
    this.messageTemplates = {
      connection: `Hi {{name}},

I noticed your profile and thought California Dental might be able to help you or your network!

We're a trusted dental practice in San Fernando, specializing in:
🦷 General Dentistry
✨ Cosmetic Dentistry  
🏗️ Dental Implants
💎 Teeth Whitening

Would you like to connect? I'd love to share more about how we can help with dental care needs!

Best,
Dr. Anush Petrosyan
California Dental`,

      direct: `Hi {{name}},

Quick question - do you or someone you know need a great dentist in the San Fernando area? 

At California Dental, we make dental care easy, comfortable, and affordable. Dr. Petrosyan has helped thousands of patients achieve healthy smiles!

📞 (818) 561-3880
🌐 www.california-dental.net

Happy to answer any questions!`
    };
  }

  async sendConnection(linkedinUrl, personalNote = '') {
    console.log(`💼 Sending LinkedIn connection to ${linkedinUrl}`);
    // In production: Use LinkedIn API
    return { success: true, url: linkedinUrl };
  }

  async sendDirectMessage(linkedinId, template) {
    console.log(`💼 Sending LinkedIn DM to ${linkedinId}`);
    return { success: true, linkedinId, message: this.messageTemplates[template] };
  }
}

// AI Chat Agent
class DentalChatAgent {
  constructor() {
    this.systemPrompt = `You are the AI scheduling assistant for California Dental in San Fernando, CA. 

Your goals:
1. Answer patient questions about dental services
2. Qualify patients based on their needs
3. Book appointments when ready
4. Provide pricing information
5. Handle emergencies with urgency

Services & Prices:
- Cleaning: $99 (45 min)
- Checkup: $79 (30 min)  
- Whitening: $249 (60 min)
- Fillings: $199
- Implants: Consultation $149
- Emergency: Same-day available

Hours: Mon-Fri 9AM-6PM, Sat 9AM-4PM
Phone: (818) 561-3880
Address: San Fernando, CA

Always be warm, professional, and empathetic.`;

    this.faqResponses = {
      'hours': 'Our hours are:\n• Mon-Fri: 9AM-6PM\n• Sat: 9AM-4PM\n• Sun: Closed\n\nEmergency? Call (818) 561-3880!',
      'price': 'Pricing:\n• Cleaning: $99\n• Checkup: $79\n• Whitening: $249\n• Fillings: $199\n• Implants: $149+ (consultation)',
      'insurance': 'We accept most insurance! Including Delta, PPO, HMO, and more. Call (818) 561-3880 to verify your coverage.',
      'emergency': '🚨 For dental emergencies, call (818) 561-3880 immediately! We offer same-day emergency appointments.'
    };
  }

  async respond(message, context = {}) {
    const lowerMessage = message.toLowerCase();
    
    // Quick FAQ matching
    for (const [key, response] of Object.entries(this.faqResponses)) {
      if (lowerMessage.includes(key)) {
        return { type: 'faq', response };
      }
    }

    // Use Gemini for complex responses
    if (process.env.GEMINI_API_KEY) {
      try {
        const response = await AI.live.connect({
          model: 'gemini-2.5-flash',
          config: {
            systemInstruction: this.systemPrompt
          }
        });
        return { type: 'ai', response };
      } catch (error) {
        console.error('AI response error:', error);
      }
    }

    return { 
      type: 'fallback', 
      response: "I'd be happy to help! For immediate assistance, call (818) 561-3880. What would you like to know about our services?" 
    };
  }
}

// Export services
module.exports = {
  PatientQualification,
  EmailOutreach,
  InstagramOutreach,
  ColdCalling,
  LinkedInOutreach,
  DentalChatAgent
};

// Run as API server if called directly
if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  
  app.post('/api/qualify', (req, res) => {
    const qualifier = new PatientQualification();
    const result = qualifier.qualify(req.body);
    res.json(result);
  });

  app.post('/api/outreach/email', async (req, res) => {
    const emailer = new EmailOutreach();
    const result = await emailer.sendBulkEmails(req.body.recipients, req.body.template, req.body.data);
    res.json(result);
  });

  app.post('/api/outreach/call', async (req, res) => {
    const caller = new ColdCalling();
    const result = await caller.initiateCall(req.body.phone, req.body.data);
    res.json(result);
  });

  app.post('/api/chat', async (req, res) => {
    const agent = new DentalChatAgent();
    const result = await agent.respond(req.body.message, req.body.context);
    res.json(result);
  });

  app.listen(PORT, () => {
    console.log(`🦷 California Dental AI Employee API running on port ${PORT}`);
  });
}
