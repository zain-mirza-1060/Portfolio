---
projects:
  - name: Asendia AI
    company: LumenSoft Technologies
    category: HR Tech
    tagline: AI interviewer and multi-agent workflows for sourcing, phone screening and fraud detection.
    featured: true
    tech: FastAPI, CrewAI, Vector Embeddings, Azure AI Search, AWS EC2
    bullets:
      - Built CrewAI workflows for sourcing, phone screening and fraud detection, and developed an AI interviewer that asks personalized questions in multiple languages.
      - Used vector embeddings and Azure AI Search to match candidate profiles with job descriptions.
      - Integrated applicant tracking systems to synchronize job listings, candidate profiles and interview results.
      - Built mock interview and career coaching tools for candidates, and deployed FastAPI services on AWS EC2.
  - name: AILA
    company: LumenSoft Technologies
    category: Legal Tech
    tagline: LLM assistant for drafting, editing and summarizing legal documents, sold by subscription.
    tech: FastAPI, LLMs, WebSockets, Stripe
    bullets:
      - Built LLM features for drafting, editing and summarizing legal documents.
      - Implemented two-way data synchronization with external services and used WebSockets to deliver real-time updates.
      - Integrated Stripe subscriptions and built an admin dashboard for monitoring and managing customer credit usage.
  - name: SiFly
    company: Netsol Technologies
    category: Drones & IoT
    tagline: Real-time drone fleet control with live video, location tracking and mission messaging.
    tech: Django, React, MQTT, RabbitMQ, Celery
    bullets:
      - Integrated MQTT so operators could send commands to drones during delivery and area coverage missions.
      - Implemented event-driven messaging that routed drone updates to the right user and supported replies.
      - Enabled operators to track live locations, stream multispectral images and communicate by video or text.
      - Scheduled messages and automated daily reporting with Celery.
  - name: CuddlyNest
    company: LumenSoft Technologies
    category: Travel
    tagline: RAG chatbot grounded in live travel inventory, with translation models for 40+ languages.
    featured: true
    tech: MongoDB, Milvus, RAG, Machine Translation
    bullets:
      - Indexed MongoDB listings in Milvus and built a RAG workflow to ground chatbot responses in available inventory.
      - Evaluated retrieval quality by checking how well the returned listings matched travelers' queries.
      - Deployed in-house translation models supporting more than 40 languages.
  - name: PsychPlus
    company: Wamo Labs
    category: Healthcare
    tagline: Therapy platform with scheduling, chat, weekly assessments and progress dashboards.
    tech: Django, DRF, Celery, AWS, GitHub Actions
    bullets:
      - Built scheduling, chat and therapy-session features for therapists and patients in Django.
      - Integrated weekly assessments and built a dashboard that lets therapists track changes in patient responses over time.
      - Managed AWS infrastructure and automated deployments with GitHub Actions.
  - name: Lingopal
    company: Wamo Labs
    category: Video AI
    tagline: Multilingual captions, transcription and translation for video uploads and live streams.
    tech: FastAPI, Next.js, AWS Autoscaling, SQS, STT, Machine Translation
    bullets:
      - Integrated transcription, multilingual captions and translation into workflows for uploaded videos and live streams.
      - Tuned AWS autoscaling for video uploads and live broadcasts.
      - Reduced load times for the video editor.
      - Worked with engineering and security teams on SOC 2 and HIPAA compliance initiatives using Sprinto.
  - name: care.coach
    company: Wamo Labs
    category: Senior Care
    tagline: Bilingual AI check-ins for seniors, with alerts for care teams and a real-time family portal.
    tech: LangChain, LLMs, Next.js, FastAPI
    bullets:
      - Built English and Spanish check-ins for a tablet avatar using LangChain and large language models, with medication, appointment and hydration reminders.
      - Implemented alerts for Health Advocates when a senior's check-in raised concerns.
      - Developed a Next.js family portal with real-time updates, care scheduling and one-tap video visits, backed by FastAPI services that handle health data.
---
