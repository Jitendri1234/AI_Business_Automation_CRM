# AcademiaFlow AI — B2B Academia Sales CRM System

An AI-powered B2B Academia CRM system designed for technical training companies, bootcamps, and educational outreach organizations. This system replaces manual spreadsheet work and fragmented emails with automated lead intelligence, status pipelines, structured follow-up activity plans, and centralized KPI reporting.

---

## 📌 Problem Statement

Outreach teams at growing training providers manage institutional data, follow-ups, meetings, and partnerships manually across disjointed spreadsheets and emails. This operational model leads to:
*   **Difficulty Tracking College Leads**: Fragmented histories make it hard to track status across multiple semesters.
*   **Missed Follow-Ups**: Key coordinators and placement directors go cold without automated reminders.
*   **Lack of Sales Visibility**: pipeline progression rates are difficult to measure.
*   **Manual Outreach Effort**: Staff spend hours composing repetitive, non-personalized emails to academics.
*   **Poor Decision-Making**: No immediate aggregation of student bodies, program interests, or conversion metrics.

---

## ⚡ Key Features

### 1. Institution Lead Management
*   **Split-Pane Details View**: Review lead metadata (Institution name, type, contact person, student body, program interest, source) and AI analysis side-by-side.
*   **Dynamic Search & Filtering**: Instantly find institutions using keyword searches or filter by pipeline status and priority tiers.
*   **Status Update Control**: Move leads through the partnership lifecycle: *New Lead → Contacted → Meeting Scheduled → Proposal Sent → Negotiation → Closed*.

### 2. B2B Sales Follow-Up Automation
*   **Auto-Owner Mapping**: Automatically assigns a sales representative (Sarah Connor, Alex Mercer, Diana Prince) based on territory location.
*   **Actionable Task Scheduler**: Automatically schedules follow-up tasks (e.g. "Prepare technical decks") in response to status changes.
*   **Activity Audit Trail**: Chronologically logs status updates, task completions, and automated event notifications.

### 3. AI-Based Lead Intelligence
*   **Lead Priority Score**: A 0-100 rating scale calculated dynamically based on institution type, enrollment capacity, and curriculum alignment.
*   **Contextual Next Best Action**: Recommends immediate operational tasks based on current lead context.
*   **Personalized Outreach Email Composer**: Autogenerates customizable templates matching the coordinator's title, student body size, and training tracks. 
*   **Email Sync Logger**: Clicking "Send Email" logs a mock delivery event in the lead's history, tracking team activity.

### 4. Interactive Analytics Dashboard
*   **KPI Summary cards**: Real-time counters showing Total Contacted, Active Leads, Meetings Scheduled, and overall Close Rates.
*   **Sales Pipeline Tracker**: High-fidelity CSS bar graphics summarizing lead counts through the stages.
*   **Interest Distribution Chart**: A dynamic circular SVG donut chart showing the split between courses (AI & ML, Cloud Computing, Full-Stack Bootcamps, Faculty Workshops).

---

## 🛠️ Technology Stack

1.  **Structure**: Semantic HTML5 (Modular Section tabs, Form Dialogs, timeline structures).
2.  **Styling**: Vanilla CSS3 Custom Properties featuring dark space theme variables, glassmorphic blur filters, custom scrollbars, and fluid layout responsiveness.
3.  **Application Logic**: Vanilla JavaScript (ES6+) managing localized state calculations, SVG path calculations, and automation rules.
4.  **Local Database**: Browser-based `localStorage` for offline caching and zero-config persistence.
5.  **Hosting Server**: Python 3 built-in static file server.

---

## 📂 Project Structure

*   📁 [AI_Business_Automation_CRM](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM) (Workspace Root)
    *   📄 [index.html](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM/index.html) — Main application page framework.
    *   📄 [styles.css](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM/styles.css) — Theme styling rules and animation custom properties.
    *   📄 [app.js](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM/app.js) — Lead handlers, AI score engine, and automation triggers.
    *   📄 [mockData.js](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM/mockData.js) — Seed data containing initial university leads.
    *   📄 [start_server.bat](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM/start_server.bat) — Double-click server launch script.
    *   📄 [README.md](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM/README.md) — Documentation guide.

---

## 🚀 How to Run the Project

1.  Navigate to the project root directory.
2.  Launch the local development server:
    *   **Windows (Double-click)**: Open [start_server.bat](file:///c:/Users/ASUS/OneDrive/Desktop/AI_Business_Automation_CRM/start_server.bat).
    *   **Alternative Command Line**: Run `python -m http.server 3000` in your terminal.
3.  Open your web browser and go to: **[http://localhost:3000](http://localhost:3000)**.
4.  To terminate the local server, press `Ctrl+C` in your terminal shell.

---

## 🖼️ Application Layout

```
+-----------------------------------------------------------------------------------+
|  AcademiaFlow AI | [Search...]                       [Add Institution Button] [🔔] |
+-----------------------------------------------------------------------------------+
|                  |                                                                |
|  [Dashboard]     |  KPI metric cards:                                             |
|  * Leads         |  [Total: 5]    [Active: 4]    [Meetings: 1]    [Conv. Rate: 16%]   |
|  * Tasks         |                                                                |
|  * Logs          |  +---------------------------+  +---------------------------+  |
|                  |  | Sales Pipeline Stages     |  | Program Interest Chart    |  |
|  (Admin Profile) |  | [New Lead  ========] 1    |  |  ( ) Donut Chart SVG      |  |
|                  |  | [Contacted ==========] 2  |  |  * AI/ML Training (2)     |  |
|                  |  +---------------------------+  +---------------------------+  |
+------------------+----------------------------------------------------------------+
```

---

## 🔮 Future Improvements

1.  **External LLM Integration**: Connect the local scoring module to a live OpenAI / Gemini API to support unstructured note analysis.
2.  **Email Client Integration**: Connect to SendGrid / Gmail SMTP APIs to send real emails directly from the Outreach composer.
3.  **LMS Sync**: Automatically sync closed-won student body details to classroom environments (Canvas, Moodle, custom portals).
4.  **Google Calendar API integration**: Automate meeting invites whenever a lead is moved to the "Meeting Scheduled" pipeline stage.
