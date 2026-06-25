// B2B Academia CRM Mock Data Store
const INITIAL_MOCK_DATA = {
  salesOwners: [
    { id: "owner-1", name: "Sarah Connor", email: "sarah.c@academiatraining.com", region: "North & East" },
    { id: "owner-2", name: "Alex Mercer", email: "alex.m@academiatraining.com", region: "West" },
    { id: "owner-3", name: "Diana Prince", email: "diana.p@academiatraining.com", region: "South & International" }
  ],
  leads: [
    {
      id: "lead-1",
      name: "GLA University",
      location: "Mathura, UP",
      contactName: "Dr. Rajiv Kumar",
      contactTitle: "Dean of Academic Affairs",
      email: "rajiv.kumar@gla.ac.in",
      phone: "+91 98765 43210",
      type: "Private University",
      studentStrength: 8500,
      programInterest: "AI & ML Technical Training",
      source: "Website Form",
      status: "Meeting Scheduled",
      priority: "High",
      salesOwner: "Sarah Connor",
      createdAt: "2026-06-20T10:00:00Z",
      notes: "Dean expressed strong interest in a 6-week hands-on AI syllabus integration. Had a brief chat on LinkedIn prior to filling the form.",
      aiAnalysis: {
        priorityScore: 92,
        priorityExplanation: "GLA University has 8500+ students and has indicated strong budget capability for technical training integrations. High propensity to convert given active Dean involvement.",
        nextBestAction: "Present the structured curriculum outline and student project catalog during the meeting on Friday. Offer a brief faculty webinar demo.",
        outreachMessage: "Dear Dr. Kumar,\n\nI am looking forward to our scheduled discussion regarding the AI & ML Technical Training program for GLA University. Given your student body of 8,500+ aspiring engineers, introducing hands-on industry initiatives in neural networks and LLMs will significantly boost placement metrics.\n\nI have prepared a custom syllabus draft incorporating real-world projects that aligns with your academic schedule. I'll share this during our upcoming call.\n\nBest regards,\nSarah Connor"
      }
    },
    {
      id: "lead-2",
      name: "Amity University",
      location: "Noida, UP",
      contactName: "Prof. Ananya Sen",
      contactTitle: "Placement Director",
      email: "asen@amity.edu",
      phone: "+91 91234 56789",
      type: "Private University",
      studentStrength: 18000,
      programInterest: "Full-Stack Web Dev Bootcamps",
      source: "LinkedIn Outreach",
      status: "Proposal Sent",
      priority: "High",
      salesOwner: "Alex Mercer",
      createdAt: "2026-06-18T14:30:00Z",
      notes: "Sent proposal for training 300 final-year students. Budget approval is pending at the Vice Chancellor's desk.",
      aiAnalysis: {
        priorityScore: 88,
        priorityExplanation: "Very high student strength (18k+). Past history of hosting external bootcamps. Premium target. Main friction point is leadership approval cycle.",
        nextBestAction: "Email Prof. Ananya a success story PDF of our Web Dev Bootcamp at VIT Vellore to present to the Vice Chancellor.",
        outreachMessage: "Dear Prof. Sen,\n\nI wanted to follow up on the comprehensive Full-Stack Web Development Bootcamp proposal sent earlier this week. To assist with your internal review with the VC, I've attached a case study details document showing how we achieved a 94% placement rate for 300+ students in our recent partnership with VIT Vellore.\n\nWe can host a brief 10-minute preview call for the VC if required. Let me know if that would be helpful.\n\nWarm regards,\nAlex Mercer"
      }
    },
    {
      id: "lead-3",
      name: "R.V. College of Engineering",
      location: "Bangalore, KA",
      contactName: "Dr. Ramesh Patil",
      contactTitle: "HOD Computer Science",
      email: "ramesh.patil@rvce.edu.in",
      phone: "+91 80234 56711",
      type: "Private Engineering College",
      studentStrength: 4200,
      programInterest: "Cloud Computing Initiatives",
      source: "Partner Referral",
      status: "Negotiation",
      priority: "High",
      salesOwner: "Diana Prince",
      createdAt: "2026-06-15T09:15:00Z",
      notes: "Negotiating the per-student commercial structure. They want a discount for bulk enrollment (400+ students).",
      aiAnalysis: {
        priorityScore: 85,
        priorityExplanation: "RVCE is a top-tier engineering college in Bangalore. Enrolls highly skilled students. Highly active in cloud computing. High potential for long-term recurring contract.",
        nextBestAction: "Offer a tier-based discounting model: 10% discount if enrollment exceeds 500 students, or include free AWS certification prep vouchers.",
        outreachMessage: "Dear Dr. Patil,\n\nThank you for the detailed feedback on the Cloud Computing program commercials. We value our partnership with RVCE and are keen to support your students.\n\nTo accommodate your budget parameters while maintaining the high quality of AWS sandbox environments, we can offer a bulk tier rate: if the enrollment crosses 450 students, we will apply a 12% fee waiver, and bundle free mock exam access for all participants.\n\nI would be happy to review this customized structure over a short call tomorrow.\n\nBest regards,\nDiana Prince"
      }
    },
    {
      id: "lead-4",
      name: "Vellore Institute of Technology (VIT)",
      location: "Vellore, TN",
      contactName: "Prof. K. Srinivasan",
      contactTitle: "Dean of Placements",
      email: "ksrinivasan@vit.ac.in",
      phone: "+91 94432 10987",
      type: "Deemed University",
      studentStrength: 32000,
      programInterest: "AI & ML Technical Training",
      source: "HigherEd Summit 2026",
      status: "Closed",
      priority: "High",
      salesOwner: "Sarah Connor",
      createdAt: "2026-06-10T11:00:00Z",
      notes: "Deal closed successfully! Training slated to start in August for 600 students. MOA signed.",
      aiAnalysis: {
        priorityScore: 100,
        priorityExplanation: "Deal successfully finalized and closed. High tier, massive student group.",
        nextBestAction: "Hand over to the Delivery/Operations Team and schedule the pre-commencement sync with student coordinators.",
        outreachMessage: "Dear Prof. Srinivasan,\n\nWe are absolutely thrilled to finalize our partnership with VIT for the upcoming AI & ML Technical Training program starting this August.\n\nOur operations lead will reach out to your team by tomorrow afternoon to set up the LMS logins and distribute course material access for the 600 enrolled students. Thank you for your leadership in making this partnership possible.\n\nWarm regards,\nSarah Connor"
      }
    },
    {
      id: "lead-5",
      name: "St. Xavier's Science College",
      location: "Mumbai, MH",
      contactName: "Father Joseph D'Souza",
      contactTitle: "Principal",
      email: "principal@xaviers.edu",
      phone: "+91 22262 09871",
      type: "Government Aided College",
      studentStrength: 1800,
      programInterest: "Faculty Development Workshops",
      source: "Cold Outreach",
      status: "New Lead",
      priority: "Medium",
      salesOwner: "Alex Mercer",
      createdAt: "2026-06-24T16:00:00Z",
      notes: "Just entered system. Need to reach out regarding faculty training programs in Python and Data Analysis.",
      aiAnalysis: {
        priorityScore: 65,
        priorityExplanation: "Prestige academic brand but smaller student body and government-funded budget limits. Focus on faculty development instead of massive student bootcamps.",
        nextBestAction: "Send a cold email detailing the Faculty Development Program (FDP) options, highlighting UGC guidelines compliance.",
        outreachMessage: "Dear Father D'Souza,\n\nI hope this email finds you well. I am reaching out from Academia Training Initiatives. We design and deliver specialized Faculty Development Programs (FDPs) that align with modern tech-trends and UGC recommendations.\n\nGiven St. Xavier's commitment to academic rigor, we would be honored to host a 3-day workshop for your Science and Mathematics faculty on Modern Data Science and Python Tools.\n\nI have attached our brief FDP portfolio for your review. I would appreciate 10 minutes next week to see if this aligns with your plans for this academic term.\n\nWarm regards,\nAlex Mercer"
      }
    },
    {
      id: "lead-6",
      name: "Apex Technical Institute",
      location: "Jaipur, RJ",
      contactName: "Mr. Vinod Sharma",
      contactTitle: "Director",
      email: "vsharma@apextech.edu",
      phone: "+91 14199 88776",
      type: "Private Engineering College",
      studentStrength: 950,
      programInterest: "Workshops",
      source: "Website Form",
      status: "Contacted",
      priority: "Low",
      salesOwner: "Diana Prince",
      createdAt: "2026-06-25T11:00:00Z",
      notes: "Requested info on standard 2-day workshops on cybersecurity. Smaller college, limited commercial bandwidth.",
      aiAnalysis: {
        priorityScore: 48,
        priorityExplanation: "Low student capacity (under 1000) and location indicate limited commercial size. Prefer selling standard, pre-packaged short workshops rather than custom academic cycles.",
        nextBestAction: "Send the standard pricing brochure for the 2-day cybersecurity bootcamp and follow up by next Monday.",
        outreachMessage: "Dear Mr. Sharma,\n\nThank you for reaching out to us regarding our 2-day Cybersecurity Workshops for your students. \n\nWe offer a highly interactive, lab-driven curriculum that covers network defense, vulnerability assessment, and basic ethical hacking. I have attached our course overview along with standard pricing details for small batches.\n\nI'll follow up with you on Monday to answer any questions you might have about scheduling.\n\nBest regards,\nDiana Prince"
      }
    }
  ],
  tasks: [
    {
      id: "task-1",
      leadId: "lead-1",
      leadName: "GLA University",
      title: "Prepare custom AI/ML syllabus outline",
      dueDate: "2026-06-27",
      status: "Pending",
      assignedTo: "Sarah Connor",
      notes: "Include case studies of chatbot integrations."
    },
    {
      id: "task-2",
      leadId: "lead-2",
      leadName: "Amity University",
      title: "Send VIT success stories & placement metrics",
      dueDate: "2026-06-26",
      status: "Pending",
      assignedTo: "Alex Mercer",
      notes: "VC wants concrete placement conversion numbers before signing."
    },
    {
      id: "task-3",
      leadId: "lead-3",
      leadName: "R.V. College of Engineering",
      title: "Revise proposal with bulk enrollment discounts",
      dueDate: "2026-06-28",
      status: "Pending",
      assignedTo: "Diana Prince",
      notes: "Create a slab: 200-300 students, 301-500 students, 500+ students."
    },
    {
      id: "task-4",
      leadId: "lead-5",
      leadName: "St. Xavier's Science College",
      title: "Initial cold outreach email & FDP brochure",
      dueDate: "2026-06-29",
      status: "Pending",
      assignedTo: "Alex Mercer",
      notes: "FDP focus matches Principal's academic stance."
    },
    {
      id: "task-5",
      leadId: "lead-4",
      leadName: "Vellore Institute of Technology (VIT)",
      title: "Operations handover meeting",
      dueDate: "2026-06-22",
      status: "Completed",
      assignedTo: "Sarah Connor",
      notes: "Handed over student list structure and lab setup manuals."
    }
  ],
  logs: [
    {
      id: "log-1",
      timestamp: "2026-06-25T11:02:15Z",
      type: "System",
      leadName: "Apex Technical Institute",
      message: "Lead added from Website Form. System automatically assigned owner Diana Prince based on territory mapping."
    },
    {
      id: "log-2",
      timestamp: "2026-06-25T11:03:00Z",
      type: "AI Engine",
      leadName: "Apex Technical Institute",
      message: "AI Analysis complete. Lead Priority Score: 48 (Low). Recommended Next Action: Send Standard Cyber Brochure."
    },
    {
      id: "log-3",
      timestamp: "2026-06-24T16:00:00Z",
      type: "System",
      leadName: "St. Xavier's Science College",
      message: "New Lead uploaded by Alex Mercer. Automated cold email outreach task created for 2026-06-29."
    },
    {
      id: "log-4",
      timestamp: "2026-06-22T14:00:00Z",
      type: "Status Change",
      leadName: "Vellore Institute of Technology (VIT)",
      message: "Status updated to 'Closed' by Sarah Connor. Contract generated and signed."
    },
    {
      id: "log-5",
      timestamp: "2026-06-20T10:15:00Z",
      type: "AI Engine",
      leadName: "GLA University",
      message: "AI Lead Priority generated: 92 (High). Personalized outreach copy created."
    }
  ]
};
