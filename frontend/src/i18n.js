import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Common
      "welcome": "Welcome",
      "signOut": "Sign Out",
      "settings": "Settings",
      
      // Student Dashboard Tabs
      "overview": "Overview",
      "jobs": "Jobs",
      "applications": "Applications",
      "profile": "Profile",
      "aiTrainer": "AI Trainer",
      
      // Stats
      "applicationsCount": "APPLICATIONS",
      "accepted": "ACCEPTED",
      "pending": "PENDING",
      "scheduled": "SCHEDULED",
      
      // Jobs Section
      "recommendedForYou": "Recommended for You",
      "availableJobs": "Available Jobs",
      "scheduledInterviews": "Scheduled Interviews",
      "viewAllJobs": "VIEW ALL JOBS",
      "matchRate": "Match",
      "applyNow": "APPLY NOW",
      "salary": "SALARY",
      "location": "LOCATION",
      "date": "DATE",
      "deadline": "Deadline",
      "internship": "INTERNSHIP",
      "fullTime": "FULL TIME",
      
      // Status
      "scheduledStatus": "SCHEDULED",
      "acceptedStatus": "ACCEPTED",
      "pendingStatus": "PENDING",
      "rejectedStatus": "REJECTED",
      
      // Common Actions
      "apply": "Apply",
      "save": "Save",
      "cancel": "Cancel",
      "edit": "EDIT",
      "delete": "Delete",
      "submit": "Submit",
      "back": "Back",
      
      // Profile Section
      "editProfile": "Edit Profile",
      "basicInformation": "Basic Information",
      "fullName": "Full Name",
      "email": "Email",
      "collegeId": "College ID",
      "academicYear": "Academic Year",
      "department": "Department",
      "mentorName": "Mentor Name",
      "bio": "Bio",
      
      // Applications Section
      "myApplications": "My Applications",
      "status": "Status",
      "interview": "INTERVIEW",
      
      // Job Titles
      "Frontend Developer Intern": "Frontend Developer Intern",
      "Full Stack Developer": "Full Stack Developer",
      "Data Science Intern": "Data Science Intern",
      "Mobile Developer": "Mobile Developer",
      "Frontend Developer": "Frontend Developer",
      "React Developer": "React Developer",
      "UI Developer": "UI Developer",
      "JavaScript Developer": "JavaScript Developer",
      
      // Companies
      "TechCorp": "TechCorp",
      "StartupXYZ": "StartupXYZ",
      "DataTech": "DataTech",
      "AppCorp": "AppCorp",
      "WebTech": "WebTech",
      "CodeCorp": "CodeCorp",
      "DesignStudio": "DesignStudio",
      
      // Skills
      "React": "React",
      "JavaScript": "JavaScript",
      "HTML": "HTML",
      "CSS": "CSS",
      "Node.js": "Node.js",
      "Python": "Python",
      "SQL": "SQL",
      "Machine Learning": "Machine Learning",
      "Pandas": "Pandas",
      "React Native": "React Native",
      "MongoDB": "MongoDB",
      "Express": "Express",
      
      // Messages
      "welcomeBack": "Welcome back!",
      "loading": "Loading...",
      "noDataAvailable": "No data available",
      "success": "Success!",
      "error": "Error occurred"
    }
  },
  hi: {
    translation: {
      // Common
      "welcome": "स्वागत",
      "signOut": "साइन आउट",
      "settings": "सेटिंग्स",
      
      // Student Dashboard Tabs
      "overview": "अवलोकन",
      "jobs": "नौकरियां",
      "applications": "आवेदन",
      "profile": "प्रोफ़ाइल",
      "aiTrainer": "AI प्रशिक्षक",
      
      // Stats
      "applicationsCount": "आवेदन",
      "accepted": "स्वीकृत",
      "pending": "लंबित",
      "scheduled": "निर्धारित",
      
      // Jobs Section
      "recommendedForYou": "आपके लिए सुझाए गए",
      "availableJobs": "उपलब्ध नौकरियां",
      "scheduledInterviews": "निर्धारित साक्षात्कार",
      "viewAllJobs": "सभी नौकरियां देखें",
      "matchRate": "मिलान",
      "applyNow": "अभी आवेदन करें",
      "salary": "वेतन",
      "location": "स्थान",
      "date": "तिथि",
      "deadline": "समय सीमा",
      "internship": "इंटर्नशिप",
      "fullTime": "पूर्णकालिक",
      
      // Status
      "scheduledStatus": "निर्धारित",
      "acceptedStatus": "स्वीकृत",
      "pendingStatus": "लंबित",
      "rejectedStatus": "अस्वीकृत",
      
      // Common Actions
      "apply": "आवेदन करें",
      "save": "सहेजें",
      "cancel": "रद्द करें",
      "edit": "संपादित करें",
      "delete": "हटाएं",
      "submit": "जमा करें",
      "back": "वापस",
      
      // Profile Section
      "editProfile": "प्रोफ़ाइल संपादित करें",
      "basicInformation": "बुनियादी जानकारी",
      "fullName": "पूरा नाम",
      "email": "ईमेल",
      "collegeId": "कॉलेज आईडी",
      "academicYear": "शैक्षणिक वर्ष",
      "department": "विभाग",
      "mentorName": "मेंटर का नाम",
      "bio": "बायो",
      
      // Applications Section
      "myApplications": "मेरे आवेदन",
      "status": "स्थिति",
      "interview": "साक्षात्कार",
      
      // Job Titles
      "Frontend Developer Intern": "फ्रंटएंड डेवलपर इंटर्न",
      "Full Stack Developer": "फुल स्टैक डेवलपर",
      "Data Science Intern": "डेटा साइंस इंटर्न",
      "Mobile Developer": "मोबाइल डेवलपर",
      "Frontend Developer": "फ्रंटएंड डेवलपर",
      "React Developer": "React डेवलपर",
      "UI Developer": "UI डेवलपर",
      "JavaScript Developer": "JavaScript डेवलपर",
      
      // Companies (keeping as is - proper nouns)
      "TechCorp": "TechCorp",
      "StartupXYZ": "StartupXYZ",
      "DataTech": "DataTech",
      "AppCorp": "AppCorp",
      "WebTech": "WebTech",
      "CodeCorp": "CodeCorp",
      "DesignStudio": "DesignStudio",
      
      // Skills (keeping technical terms in English)
      "React": "React",
      "JavaScript": "JavaScript",
      "HTML": "HTML",
      "CSS": "CSS",
      "Node.js": "Node.js",
      "Python": "Python",
      "SQL": "SQL",
      "Machine Learning": "मशीन लर्निंग",
      "Pandas": "Pandas",
      "React Native": "React Native",
      "MongoDB": "MongoDB",
      "Express": "Express",
      
      // Messages
      "welcomeBack": "वापस स्वागत है!",
      "loading": "लोड हो रहा है...",
      "noDataAvailable": "कोई डेटा उपलब्ध नहीं",
      "success": "सफल!",
      "error": "त्रुटि हुई"
    }
  },
  mwr: {
    translation: {
      // Common
      "welcome": "स्वागत",
      "signOut": "साइन आउट",
      "settings": "सेटिंग्स",
      
      // Student Dashboard Tabs
      "overview": "ओवरव्यू",
      "jobs": "नौकरी",
      "applications": "आवेदन",
      "profile": "प्रोफाइल",
      "aiTrainer": "AI प्रशिक्षक",
      
      // Stats
      "applicationsCount": "आवेदन",
      "accepted": "स्वीकृत",
      "pending": "लंबित",
      "scheduled": "निर्धारित",
      
      // Jobs Section
      "recommendedForYou": "थारे खातर सुझाया",
      "availableJobs": "उपलब्ध नौकरी",
      "scheduledInterviews": "निर्धारित इंटरव्यू",
      "viewAllJobs": "सगळी नौकरी देखो",
      "matchRate": "मिलान",
      "applyNow": "अभी आवेदन करो",
      "salary": "वेतन",
      "location": "जगह",
      "date": "तारीख",
      "deadline": "अंतिम तारीख",
      "internship": "इंटर्नशिप",
      "fullTime": "पूरो समय",
      
      // Status
      "scheduledStatus": "निर्धारित",
      "acceptedStatus": "स्वीकृत",
      "pendingStatus": "लंबित",
      "rejectedStatus": "अस्वीकृत",
      
      // Common Actions
      "apply": "आवेदन करो",
      "save": "सहेजो",
      "cancel": "रद्द करो",
      "edit": "संपादित करो",
      "delete": "मिटाओ",
      "submit": "जमा करो",
      "back": "वापस",
      
      // Profile Section
      "editProfile": "प्रोफाइल संपादित करो",
      "basicInformation": "बुनियादी जानकारी",
      "fullName": "पूरो नाम",
      "email": "ईमेल",
      "collegeId": "कॉलेज आईडी",
      "academicYear": "शैक्षणिक वर्ष",
      "department": "विभाग",
      "mentorName": "मेंटर रो नाम",
      "bio": "बायो",
      
      // Applications Section
      "myApplications": "म्हारा आवेदन",
      "status": "स्थिति",
      "interview": "साक्षात्कार",
      
      // Job Titles
      "Frontend Developer Intern": "फ्रंटएंड डेवलपर इंटर्न",
      "Full Stack Developer": "फुल स्टैक डेवलपर",
      "Data Science Intern": "डेटा साइंस इंटर्न",
      "Mobile Developer": "मोबाइल डेवलपर",
      "Frontend Developer": "फ्रंटएंड डेवलपर",
      "React Developer": "React डेवलपर",
      "UI Developer": "UI डेवलपर",
      "JavaScript Developer": "JavaScript डेवलपर",
      
      // Companies (keeping as is - proper nouns)
      "TechCorp": "TechCorp",
      "StartupXYZ": "StartupXYZ",
      "DataTech": "DataTech",
      "AppCorp": "AppCorp",
      "WebTech": "WebTech",
      "CodeCorp": "CodeCorp",
      "DesignStudio": "DesignStudio",
      
      // Skills (keeping technical terms in English)
      "React": "React",
      "JavaScript": "JavaScript",
      "HTML": "HTML",
      "CSS": "CSS",
      "Node.js": "Node.js",
      "Python": "Python",
      "SQL": "SQL",
      "Machine Learning": "मशीन लर्निंग",
      "Pandas": "Pandas",
      "React Native": "React Native",
      "MongoDB": "MongoDB",
      "Express": "Express",
      
      // Messages
      "welcomeBack": "वापस स्वागत है!",
      "loading": "लोड हो रह्यो है...",
      "noDataAvailable": "कोई डेटा उपलब्ध कोनी",
      "success": "सफल!",
      "error": "त्रुटि हुई"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    lng: 'en', // default language
    
    interpolation: {
      escapeValue: false // React already does escaping
    },
    
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    }
  });

export default i18n;
