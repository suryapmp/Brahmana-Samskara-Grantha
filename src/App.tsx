/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { 
  Book, 
  Search, 
  Languages, 
  Sliders, 
  HelpCircle, 
  FileText, 
  Volume2, 
  Bookmark, 
  BookmarkCheck,
  ChevronLeft, 
  ChevronRight, 
  MessageSquare, 
  Sparkles, 
  Sun, 
  Moon, 
  Plus, 
  Minus,
  CheckCircle,
  HelpCircle as HelpIcon,
  Trash2,
  Calendar,
  Layers,
  Heart,
  Share2,
  Bell,
  Download,
  Phone,
  User,
  Clock,
  Coins
} from "lucide-react";
import { EBOOK_TOPICS, SCRIPTURAL_LIBRARY, FAQS, STOTRAMALA_REPOSITORY, RESEARCH_CREDIT } from "./data/ebookContent";
import { Topic, BrahminTradition, Bookmark as BookmarkType, UserNote, Highlight, ChatMessage, PriestBooking } from "./types";

const priestDays = [
  { day: 1, labelEn: "Day 1", labelKn: "ದಿನ ೧", descEn: "Dahana (Cremation)", descKn: "ದಹನ ಕ್ರಿಯೆ" },
  { day: 2, labelEn: "Day 2", labelKn: "ದಿನ ೨", descEn: "Sanchayana (Bones)", descKn: "ಸಂಚಯನ" },
  { day: 3, labelEn: "Day 3", labelKn: "ದಿನ ೩", descEn: "Shila Sthapana", descKn: "ಶಿಲಾ ಸ್ಥಾಪನೆ" },
  { day: 4, labelEn: "Days 4-9", labelKn: "ದಿನ ೪-೯", descEn: "Nava-Shraddha", descKn: "ನವಶ್ರಾದ್ಧ" },
  { day: 10, labelEn: "Day 10", labelKn: "ದಿನ ೧೦", descEn: "Prabhuta Bali", descKn: "ಪ್ರಭೂತ ಬಲಿ" },
  { day: 11, labelEn: "Day 11", labelKn: "ದಿನ ೧೧", descEn: "Vrishabhotsarga", descKn: "ವೃಷಭೋತ್ಸರ್ಗ" },
  { day: 12, labelEn: "Day 12", labelKn: "ದಿನ ೧೨", descEn: "Sapindikarana", descKn: "ಸಪಿಂಡೀಕರಣ" },
  { day: 13, labelEn: "Day 13", labelKn: "ದಿನ ೧೩", descEn: "Vaikuntha / Subha", descKn: "ಶುಭಸ್ವೀಕಾರ" }
];

export default function App() {
  // --- STATE SYSTEM ---
  const [selectedLanguage, setSelectedLanguage] = useState<"kn" | "en">("kn");
  const [selectedTradition, setSelectedTradition] = useState<BrahminTradition>("Smartha (General)");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<"daywise" | "basics" | "yearly" | "why" | "scriptures" | "faq" | "calculator" | "priestPOV">("daywise");
  
  // Priest POV states
  const [activePriestDay, setActivePriestDay] = useState<number>(1);
  const [priestSearchQuery, setPriestSearchQuery] = useState<string>("");
  const [completedPriestSteps, setCompletedPriestSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem("completed_priest_steps");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const [pujariNotes, setPujariNotes] = useState<string>(() => {
    return localStorage.getItem("pujari_rite_notes") || "";
  });

  // --- PWA, NOTIFICATION, AND PRIEST BUSINESS BOOKING STATES ---
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isPwaInstallable, setIsPwaInstallable] = useState<boolean>(false);
  const [showPwaPopup, setShowPwaPopup] = useState<boolean>(() => {
    return localStorage.getItem("pwa_install_dismissed") !== "true";
  });
  const [pwaInstalled, setPwaInstalled] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("pwa_installed") === "true" || window.matchMedia('(display-mode: standalone)').matches;
    }
    return false;
  });

  const [notificationPermission, setNotificationPermission] = useState<"default" | "granted" | "denied">(() => {
    if (typeof window !== "undefined" && "Notification" in window) {
      return Notification.permission;
    }
    return "default";
  });

  const [priestBookings, setPriestBookings] = useState<PriestBooking[]>(() => {
    try {
      const saved = localStorage.getItem("priest_bookings");
      return saved ? JSON.parse(saved) : [
        {
          id: "bk-1",
          yajamanaName: "Ramachandra Dixit",
          yajamanaPhone: "9845012345",
          gotra: "Srivatsa",
          ancestorName: "Laxminarayana Shastri",
          ritualType: "Varshika Shraddha (ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ)",
          dateString: "2026-05-24",
          timeString: "08:30",
          notes: "Requires high-quality black sesame (Thila), pure Dharbha grass, and clean rice powder.",
          dakshinaAmount: "5000",
          materialsComplete: true,
          status: "Scheduled",
          createdAt: Date.now() - 86400000
        },
        {
          id: "bk-2",
          yajamanaName: "Ananthakrishna Somayaji",
          yajamanaPhone: "9448098765",
          gotra: "Kashyapa",
          ancestorName: "Subhashini Somayaji",
          ritualType: "Sapindikarana (ಸಪಿಂಡೀಕರಣಾ ದ್ವಾದಶಾಹ)",
          dateString: "2026-05-28",
          timeString: "07:15",
          notes: "12th Day Sapinda rituals. Arrange 4 clean metal plates and water-consecration vessels.",
          dakshinaAmount: "7500",
          materialsComplete: false,
          status: "Materials Packed",
          createdAt: Date.now() - 40000000
        }
      ];
    } catch (e) {
      return [];
    }
  });

  const [isAddingBooking, setIsAddingBooking] = useState<boolean>(false);
  const [bookingName, setBookingName] = useState<string>("Bhim Bhat");
  const [bookingPhone, setBookingPhone] = useState<string>("9123456780");
  const [bookingGotra, setBookingGotra] = useState<string>("Gouthama");
  const [bookingDeceasedName, setBookingDeceasedName] = useState<string>("Shridhar Bhat");
  const [bookingRitual, setBookingRitual] = useState<string>("Varshika Shraddha (ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ)");
  const [bookingDate, setBookingDate] = useState<string>("2026-05-27");
  const [bookingTime, setBookingTime] = useState<string>("08:00");
  const [bookingNotesStr, setBookingNotesStr] = useState<string>("");
  const [bookingDakshina, setBookingDakshina] = useState<string>("5000");

  useEffect(() => {
    try {
      localStorage.setItem("priest_bookings", JSON.stringify(priestBookings));
    } catch (e) {
      console.error(e);
    }
  }, [priestBookings]);

  // Handle PWA installation triggers and triggers from window
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsPwaInstallable(true);
      const dismissed = localStorage.getItem("pwa_install_dismissed");
      if (dismissed !== "true") {
        setShowPwaPopup(true);
      }
    };

    const handleAppInstalled = () => {
      setPwaInstalled(true);
      setIsPwaInstallable(false);
      localStorage.setItem("pwa_installed", "true");
    };

    if (typeof window !== "undefined") {
      window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.addEventListener("appinstalled", handleAppInstalled);

      // Check if already in standalone matches
      if (window.matchMedia('(display-mode: standalone)').matches) {
        setPwaInstalled(true);
      }
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
        window.removeEventListener("appinstalled", handleAppInstalled);
      }
    };
  }, []);

  const requestNotificationPermission = async () => {
    if (typeof window === "undefined" || !("Notification" in window)) {
      alert(selectedLanguage === "kn" 
        ? "ನಿಮ್ಮ ಬ್ರೌಸರ್ ನೋಟಿಫಿಕೇಶನ್ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ" 
        : "Your current browser does not support push notifications."
      );
      return;
    }
    
    try {
      const permission = await Notification.requestPermission();
      setNotificationPermission(permission);
      if (permission === "granted") {
        new Notification(
          selectedLanguage === "kn" ? "ಬ್ರಾಹ್ಮಣ ಸಂಸ್ಕಾರ ಗ್ರಂಥ" : "Brahmana Samskara Grantha", 
          {
            body: selectedLanguage === "kn"
              ? "ತಿಥಿ ಜ್ಞಾಪಕ ಹಾಗೂ ಗ್ರೆಗೋರಿಯನ್ ಅಲರ್ಟ್‌ಗಳನ್ನು ಈಗ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ!"
              : "Calendar alarms and ritual preparation reminders are now active on your device.",
            icon: "https://img.icons8.com/color/192/000000/temple.png"
          }
        );
      } else {
        alert(selectedLanguage === "kn" 
          ? "ನೋಟಿಫಿಕೇಶನ್‌ಗಳನ್ನು ನಿರಾಕರಿಸಲಾಗಿದೆ. ನೀವು ಬ್ರೌಸರ್ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ಇದನ್ನು ಅನುಮತಿಸಬಹುದು." 
          : "Notification permission denied. Please update browser privileges to receive alerts."
        );
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleTriggerPwaInstall = async () => {
    if (!deferredPrompt) {
      alert(selectedLanguage === "kn"
        ? "ಆಂಡ್ರಾಯ್ಡ್ ಸಿಂಗಲ್ ಬಾರ್‌ನಲ್ಲಿ 'Brahmana Samskara Grantha ಇನ್ಸ್ಟಾಲ್' ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಐಫೋನ್‌ನಲ್ಲಿ ಹಂಚಿ (Share) -> ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ ಕ್ಲಿಕ್ ಮಾಡಿ."
        : "Install prompt not ready yet. On iOS Safari, tap 'Share' then 'Add to Home Screen'. On Android, click the browser setting and choose 'Install App'."
      );
      return;
    }
    try {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === "accepted") {
        localStorage.setItem("pwa_installed", "true");
        setPwaInstalled(true);
      }
      setDeferredPrompt(null);
      setIsPwaInstallable(false);
      setShowPwaPopup(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem("completed_priest_steps", JSON.stringify(completedPriestSteps));
    } catch (e) {
      console.error(e);
    }
  }, [completedPriestSteps]);

  useEffect(() => {
    localStorage.setItem("pujari_rite_notes", pujariNotes);
  }, [pujariNotes]);
  
  // Book Reading states
  const [currentTopicIndex, setCurrentTopicIndex] = useState<number>(0);
  const [fontSize, setFontSize] = useState<"sm" | "md" | "lg" | "xl">("md");
  const [bookmarks, setBookmarks] = useState<BookmarkType[]>([]);
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [readingProgress, setReadingProgress] = useState<Record<string, number>>({});
  
  // Custom Notes state
  const [activeNoteText, setActiveNoteText] = useState<string>("");

  // Stotramala / Pujari Shloka Repository states
  const [stotraSearch, setStotraSearch] = useState<string>("");
  const [stotraCategory, setStotraCategory] = useState<string>("All");
  const [expandedStotraId, setExpandedStotraId] = useState<string | null>(null);
  const [copiedStotraId, setCopiedStotraId] = useState<string | null>(null);
  const [stotraFontSize, setStotraFontSize] = useState<number>(18);

  // Audio guide states
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [currentlyPlayingSection, setCurrentlyPlayingSection] = useState<string | null>(null);

  // Chat agent states
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [isChatExpanded, setIsChatExpanded] = useState<boolean>(false);

  // --- RITUAL CALCULATOR STATE ---
  const [deathDate, setDeathDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [deathTime, setDeathTime] = useState<string>("12:00");
  const [isAfterSunset, setIsAfterSunset] = useState<boolean>(false);
  const [cremationSameDay, setCremationSameDay] = useState<boolean>(true);
  const [cremationDate, setCremationDate] = useState<string>(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });

  // --- YEARLY REMEMBRANCE GREGORIAN CALENDAR & REMINDER STATES ---
  const [yearlySubView, setYearlySubView] = useState<"rites" | "calendar">("rites");
  const [calendarYear, setCalendarYear] = useState<number>(() => new Date().getFullYear());
  const [calendarMonth, setCalendarMonth] = useState<number>(() => new Date().getMonth());
  
  // Custom created ancestral reminders
  const [remembranceTithis, setRemembranceTithis] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem("ancestral_remembrance_tithis");
      return saved ? JSON.parse(saved) : [
        {
          id: "default-1",
          dateString: "2026-09-27", // Example date
          ancestorName: "Vasudeva Bhattar",
          relationship: "Grandfather (ಪಿತಾಮಹ)",
          paksha: "Krishna",
          tithi: "Pratipada",
          lunarMonth: "Bhadrapada (Pitru Paksha)",
          notes: "Annually performed with black sesame of top quality, pure dharbha items and custom kunda offerings.",
          isCompleted: false
        },
        {
          id: "default-2",
          dateString: "2026-06-11", // Example in Jyeshtha month
          ancestorName: "Lakshmi Ammal",
          relationship: "Grandmother (ಪಿತಾಮಹಿ)",
          paksha: "Krishna",
          tithi: "Ekadashi",
          lunarMonth: "Jyeshtha",
          notes: "Cook payasam (rice pudding) with milk and organic jaggery. Avoid mustard seeds and standard grains.",
          isCompleted: false
        }
      ];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("ancestral_remembrance_tithis", JSON.stringify(remembranceTithis));
    } catch (e) {
      console.error(e);
    }
  }, [remembranceTithis]);

  // Form states for creating a new Reminder
  const [isAddingReminder, setIsAddingReminder] = useState<boolean>(false);
  const [newReminderDate, setNewReminderDate] = useState<string>("");
  const [newReminderName, setNewReminderName] = useState<string>("");
  const [newReminderRelation, setNewReminderRelation] = useState<string>("Father (ಪಿತೃ)");
  const [newReminderPaksha, setNewReminderPaksha] = useState<"Shukla" | "Krishna">("Krishna");
  const [newReminderTithi, setNewReminderTithi] = useState<string>("Pratipada");
  const [newReminderLunarMonth, setNewReminderLunarMonth] = useState<string>("Bhadrapada (Pitru Paksha)");
  const [newReminderNotes, setNewReminderNotes] = useState<string>("");
  const [reminderNotification, setReminderNotification] = useState<string | null>(null);

  // Category topics cached based on selection
  const filteredTopics = EBOOK_TOPICS.filter((t) => {
    if (activeCategory === "scriptures" || activeCategory === "faq" || activeCategory === "calculator" || activeCategory === "priestPOV") return false;
    return t.category === activeCategory;
  });

  // Current selected Topic
  const currentCategoryTopics = filteredTopics.length > 0 ? filteredTopics : EBOOK_TOPICS;
  const displayTopic = currentCategoryTopics[currentTopicIndex] || EBOOK_TOPICS[0];

  // Helper inside component to calculate Days 1 to 13
  const calculateDays = (baseDateStr: string) => {
    if (!baseDateStr) return [];
    
    // Parse the date properly with no timezone shifting issues
    const parts = baseDateStr.split("-");
    const baseDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0);
    const result = [];
    
    const daysOfWeekKn = ["ಭಾನುವಾರ", "ಸೋಮವಾರ", "ಮಂಗಳವಾರ", "ಬುಧವಾರ", "ಗುರುವಾರ", "ಶುಕ್ರವಾರ", "ಶನಿವಾರ"];
    const daysOfWeekEn = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    
    const kriyas = [
      {
        day: 1,
        nameKn: "ದಹನ ಕ್ರಿಯೆ ಮತ್ತು ಪ್ರಾರಬ್ಧ",
        nameEn: "Dahana Kriya (Cremation)",
        descKn: "ಶರೀರ ದಹನ, ಜಲಘಟ ಭಂಜನೆ ಹಾಗೂ ಜ್ಞಾನದೀಪ ಸ್ಥಾಪನೆ.",
        descEn: "Cremation, burning the body to return it to the five core elements, and lighting the lamps.",
      },
      {
        day: 2,
        nameKn: "ಸಂಚಯನ (ಅಸ್ಥಿ ಸಂಗ್ರಹಣ)",
        nameEn: "Sanchayana (Bone Gathering)",
        descKn: "ಚಿತಾಭಸ್ಮ ಮತ್ತು ಅಸ್ಥಿಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ ಪವಿತ್ರ ನದಿಯಲ್ಲಿ ವಿಸರ್ಜನೆ.",
        descEn: "Gathering of ashes and bones, immersing them in running sacred water.",
      },
      {
        day: 3,
        nameKn: "ಶಿಲಾ ಸ್ಥಾಪನೆ ಮತ್ತು ತರ್ಪಣ ಆರಂಭ",
        nameEn: "Shila Sthapana & Tarpana Begun",
        descKn: "ಪ್ರೇತ ಕಲ್ಲುಗಳ ಸ್ಥಾಪನೆ, ವಾಸೋದಕ ತರ್ಪಣ ಆರಂಭ.",
        descEn: "Invoking the soul in the sacred stone anchors (Preta-Shilas) to receive daily offerings.",
      },
      {
        day: 4,
        nameKn: "ನಿತ್ಯ ಕರ್ಮಗಳು (ದಿನ ೪-೯)",
        nameEn: "Nitya Preta-Pinda Offerings (Days 4-9)",
        descKn: "ದಿನನಿತ್ಯದ ತಿಲತರ್ಪಣ ಹಾಗು ನವಶ್ರಾದ್ಧದ ಅಂಗವಾಗಿ ಸಣ್ಣ ಪೂರ್ಣಪಿಂಡ ಪ್ರದಾನ.",
        descEn: "Offerings of daily sesame-water (Tilodaka) and grain balls for spiritual nourishment.",
      },
      {
        day: 5,
        nameKn: "ನಿತ್ಯ ಕರ್ಮಗಳು (ದಿನ ೫)",
        nameEn: "Nitya Preta-Pinda Offerings (Day 5)",
        descKn: "ದಿನನಿತ್ಯದ ತಿಲತರ್ಪಣ ಹಾಗು ಸಣ್ಣ ಪೂರ್ಣಪಿಂಡ ಪ್ರದಾನ.",
        descEn: "Offerings of daily sesame-water (Tilodaka) and grain balls for spiritual nourishment.",
      },
      {
        day: 6,
        nameKn: "ನಿತ್ಯ ಕರ್ಮಗಳು (ದಿನ ೬)",
        nameEn: "Nitya Preta-Pinda Offerings (Day 6)",
        descKn: "ದಿನನಿತ್ಯದ ತಿಲತರ್ಪಣ ಹಾಗು ಸಣ್ಣ ಪೂರ್ಣಪಿಂಡ ಪ್ರದಾನ.",
        descEn: "Offerings of daily sesame-water (Tilodaka) and grain balls for spiritual nourishment.",
      },
      {
        day: 7,
        nameKn: "ನಿತ್ಯ ಕರ್ಮಗಳು (ದಿನ ೭)",
        nameEn: "Nitya Preta-Pinda Offerings (Day 7)",
        descKn: "ದಿನನಿತ್ಯದ ತಿಲತರ್ಪಣ ಹಾಗು ಸಣ್ಣ ಪೂರ್ಣಪಿಂಡ ಪ್ರದಾನ.",
        descEn: "Offerings of daily sesame-water (Tilodaka) and grain balls for spiritual nourishment.",
      },
      {
        day: 8,
        nameKn: "ನಿತ್ಯ ಕರ್ಮಗಳು (ದಿನ ೮)",
        nameEn: "Nitya Preta-Pinda Offerings (Day 8)",
        descKn: "ದಿನನಿತ್ಯದ ತಿಲತರ್ಪಣ ಹಾಗು ಸಣ್ಣ ಪೂರ್ಣಪಿಂಡ ಪ್ರದಾನ.",
        descEn: "Offerings of daily sesame-water (Tilodaka) and grain balls for spiritual nourishment.",
      },
      {
        day: 9,
        nameKn: "ನಿತ್ಯ ಕರ್ಮಗಳು (ದಿನ ೯)",
        nameEn: "Nitya Preta-Pinda Offerings (Day 9)",
        descKn: "ದಿನನಿತ್ಯದ ತಿಲತರ್ಪಣ ಹಾಗು ಸಣ್ಣ ಪೂರ್ಣಪಿಂಡ ಪ್ರದಾನ.",
        descEn: "Offerings of daily sesame-water (Tilodaka) and grain balls for spiritual nourishment.",
      },
      {
        day: 10,
        nameKn: "ದಶಹ ಕರ್ಮ (ಪ್ರೇತ ತೃಪ್ತಿ, ಪ್ರಭೂತ ಬಲಿ)",
        nameEn: "Dashaha (Great Pinda Offerings)",
        descKn: "ಪ್ರೇತಶಿಲೆಗಳ ವಿಸರ್ಜನೆ ವೈತರಣಿ ತರ್ಪಣ ಮತ್ತು ದೊಡ್ಡ ಪಿಂಡ ಪ್ರದಾನ.",
        descEn: "Breaking the stones, crossing Vaitarani river tarpanam, and offering the massive 10th-day pinda.",
      },
      {
        day: 11,
        nameKn: "ಏಕಾದಶಾಹ (ಏಕೋದ್ದಿಷ್ಟ ವಿಧಿ)",
        nameEn: "Ekadashaha (The Single Soul's Journey)",
        descKn: "ಏಕೋದ್ದಿಷ್ಟ ನಿರ್ವಹಣೆ, ವೃಷಭೋತ್ಸರ್ಗ ಮತ್ತು ಶೂನ್ಯಪಿಂಡ ದಾನ.",
        descEn: "Offices celebrating the single soul's exit from the ghost state; various charitable donations (Dana).",
      },
      {
        day: 12,
        nameKn: "ಸಪಿಂಡೀಕರಣ (ಪಿತೃಲೋಕ ಸಂಯೋಗ)",
        nameEn: "Sapindikarana (Ancestral Union)",
        descKn: "ಪ್ರೇತ ಪಿಂಡವನ್ನು ಪಿತೃ, ಪಿತಾಮಹ, ಪ್ರಪಿತಾಮಹರೊಂದಿಗೆ ವಿಭಾಗಿಸಿ ಸೇರಿಸುವ ಅತ್ಯಂತ ಪವಿತ್ರ ವಿಧಿ.",
        descEn: "Dividing and merging the single soul's rice ball with those of the grand ancestors to join them.",
      },
      {
        day: 13,
        nameKn: "ಶುಭಸ್ವೀಕಾರ ಮತ್ತು ವೈಕುಂಠ ಸಮಾರಾಧನೆ",
        nameEn: "Shubha-Sweekara & Vaikuntha Samaradhana",
        descKn: "ಗೃಹಶುದ್ಧಿ ಶಾಂತಿ ಪೂಜೆ, ನೂತನ ಮಂಗಲ ಸ್ವೀಕಾರ, ಧರ್ಮಸಭೆ ಮತ್ತು ಭೋಜನ.",
        descEn: "Purifying the house, taking auspicious prints, feeding guests and Brahmins, ending Mourning code.",
      },
    ];

    for (let i = 0; i < 13; i++) {
      const currentDayDate = new Date(baseDate);
      currentDayDate.setDate(baseDate.getDate() + i);
      
      const dayOfWeekIndex = currentDayDate.getDay();
      const formattedDateEn = currentDayDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      }) + ` (${daysOfWeekEn[dayOfWeekIndex]})`;

      const formattedDateKn = currentDayDate.toLocaleDateString("kn-IN", {
        month: "long",
        day: "numeric",
        year: "numeric"
      }) + ` (${daysOfWeekKn[dayOfWeekIndex]})`;

      result.push({
        ...kriyas[i],
        formattedDateEn,
        formattedDateKn,
        rawDate: currentDayDate
      });
    }
    return result;
  };

  // --- INITIALIZATION ---
  useEffect(() => {
    // 1. Get stored states from localStorage
    const storedLang = localStorage.getItem("bsg_lang");
    if (storedLang === "kn" || storedLang === "en") {
      setSelectedLanguage(storedLang);
    }

    const storedTradition = localStorage.getItem("bsg_tradition");
    if (storedTradition) {
      setSelectedTradition(storedTradition as BrahminTradition);
    }

    const storedTheme = localStorage.getItem("bsg_theme");
    if (storedTheme === "dark") {
      setIsDarkMode(true);
    }

    const storedBookmarks = localStorage.getItem("bsg_bookmarks");
    if (storedBookmarks) {
      try { setBookmarks(JSON.parse(storedBookmarks)); } catch(e) {}
    }

    const storedNotes = localStorage.getItem("bsg_notes");
    if (storedNotes) {
      try { setNotes(JSON.parse(storedNotes)); } catch(e) {}
    }

    const storedHighlights = localStorage.getItem("bsg_highlights");
    if (storedHighlights) {
      try { setHighlights(JSON.parse(storedHighlights)); } catch(e) {}
    }

    const storedProgress = localStorage.getItem("bsg_progress");
    if (storedProgress) {
      try { setReadingProgress(JSON.parse(storedProgress)); } catch(e) {}
    }

    // Initial Welcome Message for the Chatbot
    const isKN = (storedLang || "kn") === "kn";
    setChatMessages([
      {
        id: "welcome",
        sender: "ai",
        text: isKN 
          ? "ನಮಸ್ಕಾರ! ನಾನು 'ಗ್ರಂಥ ಎಐ'. ಬ್ರಾಹ್ಮಣ ಸಂಪ್ರದಾಯಗಳು, ಅಂತ್ಯೇಷ್ಟಿ ವಿಧಿಗಳು(ದಿನ ೧-೧೩) ಮತ್ತು ಪಿತೃ ಕಾರ್ಯಗಳ ಕುರಿತು ನಿಮ್ಮ ಜ್ಞಾನಜಿಜ್ಞಾಸೆಯನ್ನು ಪರಿಹರಿಸಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ.\n\n*ಸೂಚನೆ: ಧಾರ್ಮಿಕ ಆಚರಣೆಗಳು ನಿಮ್ಮ ಮನೆತನದ ಗೋತ್ರ, ಸೂತ್ರ ಹಾಗೂ ದೇಶಾಚಾರಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತವೆ.*"
          : "Hari Om! I am 'Grantha AI'. I am here to help guide your educational understanding of Brahmin traditions, post-death sacraments (Antyeshti Days 1–13), and yearly rites.\n\n*Note: Religious practices differ by family lineage (Gotra/Sutra) and regional traditions (Deshachara).*",
        timestamp: Date.now()
      }
    ]);
  }, []);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("bsg_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem("bsg_notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("bsg_highlights", JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem("bsg_progress", JSON.stringify(readingProgress));
  }, [readingProgress]);

  // Keep note input synchronized with selected topic
  useEffect(() => {
    const existing = notes.find(n => n.topicId === displayTopic.id);
    setActiveNoteText(existing ? existing.noteText : "");
    
    // Save learning progress for this topic
    if (displayTopic) {
      const updated = { ...readingProgress, [displayTopic.id]: 100 };
      setReadingProgress(updated);
    }
  }, [displayTopic, notes]);

  // Track speech synthesis to stop if navigation shifts
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
    };
  }, []);

  // Toggle Language Helper
  const handleLanguageChange = (lang: "kn" | "en") => {
    setSelectedLanguage(lang);
    localStorage.setItem("bsg_lang", lang);
    
    // Switch welcome message accordingly
    setChatMessages(prev => {
      const welcomes = prev.filter(m => m.id !== "welcome");
      const isKN = lang === "kn";
      const welcomeMsg: ChatMessage = {
        id: "welcome",
        sender: "ai",
        text: isKN 
          ? "ನಮಸ್ಕಾರ! ನಾನು 'ಗ್ರಂಥ ಎಐ'. ಬ್ರಾಹ್ಮಣ ಸಂಪ್ರದಾಯಗಳು, ಅಂತ್ಯೇಷ್ಟಿ ವಿಧಿಗಳು(ದಿನ ೧-೧೩) ಮತ್ತು ಪಿತೃ ಕಾರ್ಯಗಳ ಕುರಿತು ನಿಮ್ಮ ಜ್ಞಾನಜಿಜ್ಞಾಸೆಯನ್ನು ಪರಿಹರಿಸಲು ನಾನು ಇಲ್ಲಿದ್ದೇನೆ.\n\n*ಸೂಚನೆ: ಧಾರ್ಮಿಕ ಆಚರಣೆಗಳು ನಿಮ್ಮ ಮನೆತನದ ಗೋತ್ರ, ಸೂತ್ರ ಹಾಗೂ ದೇಶಾಚಾರಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗುತ್ತವೆ.*"
          : "Hari Om! I am 'Grantha AI'. I am here to help guide your educational understanding of Brahmin traditions, post-death sacraments (Antyeshti Days 1–13), and yearly rites.\n\n*Note: Religious practices differ by family lineage (Gotra/Sutra) and regional traditions (Deshachara).*",
        timestamp: Date.now()
      };
      return [welcomeMsg, ...welcomes];
    });
  };

  const handleTraditionChange = (trad: BrahminTradition) => {
    setSelectedTradition(trad);
    localStorage.setItem("bsg_tradition", trad);
  };

  // --- FACTION HANDLERS ---
  const handleBookmarkToggle = (topicId: string) => {
    if (bookmarks.some(b => b.topicId === topicId)) {
      setBookmarks(bookmarks.filter(b => b.topicId !== topicId));
    } else {
      setBookmarks([...bookmarks, { topicId, createdAt: Date.now() }]);
    }
  };

  const handleSaveNote = () => {
    if (!displayTopic) return;
    const existingIndex = notes.findIndex(n => n.topicId === displayTopic.id);
    if (existingIndex > -1) {
      const updated = [...notes];
      updated[existingIndex] = {
        topicId: displayTopic.id,
        noteText: activeNoteText,
        updatedAt: Date.now()
      };
      setNotes(updated);
    } else {
      setNotes([...notes, {
        topicId: displayTopic.id,
        noteText: activeNoteText,
        updatedAt: Date.now()
      }]);
    }
  };

  const handleAddHighlight = (textSegment: string) => {
    if (!displayTopic) return;
    const isExist = highlights.some(h => h.topicId === displayTopic.id && h.text === textSegment);
    if (isExist) {
      // Remove
      setHighlights(highlights.filter(h => !(h.topicId === displayTopic.id && h.text === textSegment)));
    } else {
      // Add
      setHighlights([...highlights, {
        topicId: displayTopic.id,
        text: textSegment,
        createdAt: Date.now()
      }]);
    }
  };

  // Speaks sloka/text out loud using native Web Speech Synthesis
  const handlePlayVoice = (textToSpeak: string, type: "sanskrit" | "explanation") => {
    if (isPlayingAudio) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudio(false);
      setCurrentlyPlayingSection(null);
      return;
    }

    if (!window.speechSynthesis) {
      alert("TTS voice reader is not supported on this browser context. Please use a modern browser.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    // Customization based on type
    if (type === "sanskrit") {
      utterance.lang = "sa-IN"; // Try Sanskrit/Hindi voice
      utterance.rate = 0.75; // Slower cadence for reverent sloka chanting
      utterance.pitch = 0.9;
    } else {
      utterance.lang = selectedLanguage === "kn" ? "kn-IN" : "en-US";
      utterance.rate = 0.9;
    }

    utterance.onend = () => {
      setIsPlayingAudio(false);
      setCurrentlyPlayingSection(null);
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
      setCurrentlyPlayingSection(null);
    };

    setIsPlayingAudio(true);
    setCurrentlyPlayingSection(textToSpeak);
    window.speechSynthesis.speak(utterance);
  };

  // --- AUDIO ACCOMPANIMENT PLAYBACK (Bells / Chants) ---
  const handleAcousticBell = () => {
    // Generate a high frequency sine wave acting as a pristine temple brass bell
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // High pitch ringing A note
      osc.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 1.5);
      
      gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.8);
      
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 2.0);
    } catch (e) {
      console.log("Audio API not allowed on idle click context.");
    }
  };

  // --- CHAT AGENT REVOLUTION ---
  const handleSendChatMessage = async () => {
    if (!chatInput.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: chatInput,
      timestamp: Date.now()
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);

    try {
      // Setup payload matching our back-end specifications in server.ts
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          history: chatMessages.slice(-6), // Send last few chat logs to maintain stream state
          selectedTradition: selectedTradition,
          language: selectedLanguage
        })
      });

      if (!response.ok) {
        throw new Error("Server communication broken.");
      }

      const data = await response.json();
      
      const aiReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: data.reply,
        timestamp: Date.now()
      };

      setChatMessages(prev => [...prev, aiReply]);
    } catch (error) {
      console.error("Chatbot API failed:", error);
      // Let standard offline fallback respond
      const offlineMsgText = selectedLanguage === "kn"
        ? "ಸಂಪರ್ಕ ಕಡಿತಗೊಂಡಿದೆ. ಆಫ್‌ಲೈನ್ ಅತ್ಯುತ್ತಮ ಬ್ಯಾಕ್‌ಕಪ್ ಮೋಡ್:\n\n*ಪಿಂಡಪ್ರಕೃತಿಯ ಸಿದ್ಧಾಂತ:* ಆಹಾರವೇ ನಮ್ಮ ಜೈವಿಕ ಕಣಕ್ಕೆ ಆಧಾರ ಎಂಬಂತೆ ನಮ್ಮ ಪ್ರೇತಪ್ರಕ್ರಿಯೆಗಳು ಸಾಗುತ್ತವೆ.\n\n*ವಿಶೇಷ ಸೂಚನೆ: ಆಚರಣೆಗಳು ಆಯಾ ವಂಶ, ಸೂತ್ರ ಮತ್ತು ಗೋತ್ರಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ನಿರ್ಧಾರವಾಗುತ್ತವೆ.*"
        : "Network offline or fallback enabled. Here with immediate answers:\n\nThe subtle spirit survives through sensory remnants for 10 days. The Pinda (grain) transfers grounding energy.\n\n*Note: Practices differ by family lineage and local priests.*";
      
      const aiReply: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: "ai",
        text: offlineMsgText,
        timestamp: Date.now()
      };
      setChatMessages(prev => [...prev, aiReply]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // --- BOOKMARKS NAVIGATOR ---
  const handleReadBookmark = (bookmarkedTopicId: string) => {
    const matchedIdx = currentCategoryTopics.findIndex((t) => t.id === bookmarkedTopicId);
    if (matchedIdx > -1) {
      setCurrentTopicIndex(matchedIdx);
    } else {
      // Find on generic EBOOK_TOPICS
      const absoluteIdx = EBOOK_TOPICS.findIndex((t) => t.id === bookmarkedTopicId);
      if (absoluteIdx > -1) {
        const targetTheme = EBOOK_TOPICS[absoluteIdx].category;
        // switch category to allow viewing
        if (targetTheme !== "faq" && targetTheme !== "scripture" as any) {
          setActiveCategory(targetTheme as any);
          // Wait for category switch
          setTimeout(() => {
            const reIdx = EBOOK_TOPICS.filter(t => t.category === targetTheme).findIndex(t => t.id === bookmarkedTopicId);
            if (reIdx > -1) setCurrentTopicIndex(reIdx);
          }, 50);
        }
      }
    }
  };

  // --- SEARCH ENGINE INTERNALS ---
  const searchResults = EBOOK_TOPICS.filter((topic) => {
    if (!searchQuery) return false;
    const query = searchQuery.toLowerCase();
    
    // Search fields
    const inTitleKn = topic.titleKn.toLowerCase().includes(query);
    const inTitleEn = topic.titleEn.toLowerCase().includes(query);
    const inBriefKn = topic.briefKn.toLowerCase().includes(query);
    const inBriefEn = topic.briefEn.toLowerCase().includes(query);
    const inOverviewKn = topic.overviewKn.toLowerCase().includes(query);
    const inOverviewEn = topic.overviewEn.toLowerCase().includes(query);
    const inSanskrit = topic.sloka?.sanskrit.toLowerCase().includes(query) || false;
    const inTranslit = topic.sloka?.transliteration.toLowerCase().includes(query) || false;
    const inDay = topic.day?.toString() === query || `day ${topic.day}` === query;

    return inTitleKn || inTitleEn || inBriefKn || inBriefEn || inOverviewKn || inOverviewEn || inSanskrit || inTranslit || inDay;
  });

  // Calculate percentage of read topics
  const totalBookCount = EBOOK_TOPICS.length;
  const readBookCount = Object.keys(readingProgress).length;
  const overallPercentage = Math.round((readBookCount / totalBookCount) * 100);

  // --- FONT SIZE MULTIPLIER ---
  const textMultiplierClass = () => {
    switch (fontSize) {
      case "sm": return "text-xs md:text-sm";
      case "md": return "text-sm md:text-base";
      case "lg": return "text-base md:text-lg";
      case "xl": return "text-lg md:text-2xl";
      default: return "text-sm md:text-base";
    }
  };

  const slokaMultiplierClass = () => {
    switch (fontSize) {
      case "sm": return "text-base md:text-lg";
      case "md": return "text-lg md:text-xl";
      case "lg": return "text-xl md:text-2xl";
      case "xl": return "text-2xl md:text-3xl font-bold";
      default: return "text-lg md:text-xl";
    }
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${isDarkMode ? "bg-[#181310] text-[#ECE5DC]" : "bg-[#FDFBF7] text-[#2D241E]"}`}>
      
      {/* PWA INSTALL FLOATING POPUP BANNER */}
      {showPwaPopup && !pwaInstalled && (
        <div className="fixed bottom-6 right-6 left-6 md:left-auto md:w-96 z-50 uppercase-none">
          <div className={`p-4 rounded-2xl border-2 shadow-2xl flex flex-col gap-3 text-left ${
            isDarkMode 
              ? "bg-[#1E1613] border-amber-800 text-slate-100" 
              : "bg-amber-50/95 backdrop-blur-md border-amber-600/30 text-amber-955"
          }`}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl animate-pulse">🕌</span>
                <div>
                  <h4 className="font-serif font-black text-[#8B0000] dark:text-amber-400 text-xs md:text-sm">
                    {selectedLanguage === "kn" ? "ಬ್ರಾಹ್ಮಣ ಸಂಸ್ಕಾರ ಗ್ರಂಥ ಆಪ್" : "Brahmana Samskara Grantha"}
                  </h4>
                  <p className="text-[10px] font-mono tracking-wider font-extrabold text-amber-800 dark:text-amber-300">
                    {selectedLanguage === "kn" ? "ಲಭ್ಯವಿದೆ: ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಆಪ್" : "AVAILABLE AS PWA APP"}
                  </p>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => {
                  localStorage.setItem("pwa_install_dismissed", "true");
                  setShowPwaPopup(false);
                  handleAcousticBell();
                }}
                className="text-slate-400 hover:text-slate-600 dark:text-amber-500 font-bold text-xs p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>
            
            <p className="text-[11px] leading-relaxed font-serif text-slate-600 dark:text-slate-300">
              {selectedLanguage === "kn" 
                ? "ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಆಚರಣೆಯ ಹಂತಗಳು, ಶಾಸ್ತ್ರೀಯ ಮಂತ್ರಗಳು, ಪುರೋಹಿತ ಡೈರಿ ಮತ್ತು ಪುಶ್-ಅಲರ್ಟ್ ಅಲಾರಂಗಳನ್ನು ಪಡೆಯಲು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ!"
                : "Install our Progressive Web App for fully offline sanskara handbooks, audio chants, priest diaries, and real annual calendar reminders."}
            </p>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  handleTriggerPwaInstall();
                  handleAcousticBell();
                }}
                className="px-3.5 py-1.5 bg-[#8B0000] dark:bg-amber-700 text-white font-serif text-xs font-bold rounded-xl shadow hover:bg-red-800 dark:hover:bg-amber-800 transition-all flex items-center gap-1.5 cursor-pointer hover:scale-[1.02]"
              >
                <Download className="w-3.5 h-3.5" />
                {selectedLanguage === "kn" ? "ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ 📥" : "Install App 📥"}
              </button>
              
              <button
                type="button"
                onClick={() => {
                  localStorage.setItem("pwa_install_dismissed", "true");
                  setShowPwaPopup(false);
                  handleAcousticBell();
                }}
                className="px-2.5 py-1.5 bg-transparent border border-amber-600/20 text-[#8B4513] dark:text-amber-400 font-serif text-xs font-medium rounded-xl hover:bg-slate-150 dark:hover:bg-white/5 transition-colors cursor-pointer"
              >
                {selectedLanguage === "kn" ? "ನಂತರ" : "Later"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER ROW */}
      <header className={`flex flex-col md:flex-row items-center justify-between px-4 md:px-8 py-4 border-b transition-colors ${isDarkMode ? "border-[#3A3029] bg-[#1F1915]" : "border-[#E5DFD3] bg-[#FDFBF7]"}`}>
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="w-12 h-12 bg-crimson-primary bg-[#8B0000] text-white rounded-full flex items-center justify-center text-2xl font-serif font-bold shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-transform" onClick={handleAcousticBell}>
            𑰦
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-serif font-bold leading-tight tracking-tight text-[#8B0000] dark:text-[#E85D44]">
              ಬ್ರಾಹ್ಮಣ ಸಂಸ್ಕಾರ ಗ್ರಂಥ
            </h1>
            <p className="text-xs uppercase tracking-[0.2em] font-sans font-semibold text-[#8B4513] dark:text-[#D4A373]">
              Brahmana Samskara Grantha
            </p>
            <p className="text-[10px] text-amber-800 dark:text-amber-400 font-sans mt-1 font-medium leading-none flex items-center gap-1">
              <span>🔍</span>
              <span>
                {selectedLanguage === "kn" 
                  ? "ಸಂಶೋಧನೆ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ: ಸೂರ್ಯ ಪ್ರಕಾಶ್ ಪುರಾಣಿಕ್" 
                  : "Research & Guidance: Surya Prakash Puranik"}
                {" "}({RESEARCH_CREDIT.contact})
              </span>
            </p>
          </div>
        </div>

        {/* TRADITIONS & LANGUAGE SELECTOR */}
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Sub-caste Selection Dropdown */}
          <div className={`relative flex items-center rounded-full px-4 py-2 border transition-colors ${isDarkMode ? "bg-[#2E241F] border-[#4E3F35]" : "bg-[#EFE9DD] border-[#DCD3C1]"}`}>
            <span className="text-xs text-[#8B4513] dark:text-[#D4A373] mr-2 font-bold uppercase tracking-wider hidden sm:inline">Tradition:</span>
            <select 
              id="tradition-select"
              value={selectedTradition} 
              onChange={(e) => handleTraditionChange(e.target.value as BrahminTradition)}
              className="bg-transparent text-xs md:text-sm font-semibold outline-none appearance-none cursor-pointer pr-4 font-sans focus:text-[#8B0000] dark:focus:text-white"
            >
              <option value="Smartha (General)">Smartha (ಸ್ಮಾರ್ತ)</option>
              <option value="Madhwa">Madhwa (ಮಾಧ್ವ)</option>
              <option value="Havyaka">Havyaka (ಹವ್ಯಕ)</option>
              <option value="Iyer">Iyer (ಅಯ್ಯರ್)</option>
              <option value="Iyengar">Iyengar (ಅಯ್ಯಂಗಾರ್)</option>
              <option value="Kota Brahmin">Kota Brahmin (ಕೋಟಾ)</option>
              <option value="Shivalli">Shivalli (ಶಿವಳ್ಳಿ)</option>
              <option value="Sankethi">Sankethi (ಸಂಕೇತಿ)</option>
              <option value="Deshastha">Deshastha (ದೇಶಸ್ಥ)</option>
              <option value="Kannada Smartha">Kannada Smartha (ಕರ್ನಾಟಕ ಸ್ಮಾರ್ತ)</option>
              <option value="Others">Others (ಇತರೆ)</option>
            </select>
          </div>

          {/* Bilingual Switcher */}
          <div className={`flex border rounded-lg overflow-hidden text-xs font-bold uppercase tracking-widest transition-colors ${isDarkMode ? "border-[#4E3F35]" : "border-[#DCD3C1]"}`}>
            <button 
              id="lang-btn-kn"
              onClick={() => handleLanguageChange("kn")} 
              className={`px-3 py-2 transition-colors cursor-pointer ${selectedLanguage === "kn" ? "bg-[#8B0000] text-white" : (isDarkMode ? "bg-[#251D19] text-[#A69984]" : "bg-white text-[#2D241E] hover:bg-[#F5F1E9]")}`}
            >
              KN
            </button>
            <button 
              id="lang-btn-en"
              onClick={() => handleLanguageChange("en")} 
              className={`px-3 py-2 transition-colors cursor-pointer ${selectedLanguage === "en" ? "bg-[#8B0000] text-white" : (isDarkMode ? "bg-[#251D19] text-[#A69984]" : "bg-white text-[#2D241E] hover:bg-[#F5F1E9]")}`}
            >
              EN
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            id="theme-toggle-btn"
            onClick={() => {
              const newMode = !isDarkMode;
              setIsDarkMode(newMode);
              localStorage.setItem("bsg_theme", newMode ? "dark" : "light");
            }}
            className={`w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer hover:bg-opacity-85 transition-all ${isDarkMode ? "bg-[#2E241F] border-[#4E3F35] text-amber-400" : "bg-white border-[#DCD3C1] text-amber-600 shadow-sm"}`}
            title="Toggle Light/Dark Theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* SEARCH AND BROAD CATEGORY TABS CONTAINER */}
      <section className={`px-4 md:px-8 py-3 flex flex-col md:flex-row gap-4 items-center justify-between border-b transition-colors ${isDarkMode ? "bg-[#1E1714] border-[#362C25]" : "bg-[#FAF7F0] border-[#E5DFD3]"}`}>
        
        {/* Category selections */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <button
            id="tab-daywise"
            onClick={() => { setActiveCategory("daywise"); setCurrentTopicIndex(0); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${activeCategory === "daywise" ? "bg-[#8B0000] text-white shadow" : (isDarkMode ? "bg-[#2C211B] text-[#D2C5B4] hover:bg-[#3B2E25]" : "bg-white text-[#5C4F44] border border-[#E5DFD3] hover:bg-[#FDFBF7]")}`}
          >
            <Calendar className="w-4 h-4" />
            {selectedLanguage === "kn" ? "ದಿನಗಳು (೧-೧೩)" : "Day-wise (1-13)"}
          </button>

          <button
            id="tab-priest-pov"
            onClick={() => { setActiveCategory("priestPOV"); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer border-2 border-amber-600/40 relative shadow-sm ${activeCategory === "priestPOV" ? "bg-amber-700 dark:bg-amber-850 text-white shadow-md border-amber-800" : (isDarkMode ? "bg-amber-950/20 text-amber-300 hover:bg-[#3B2E25]" : "bg-amber-50 text-[#8B4513] hover:bg-amber-100/50")}`}
          >
            <span className="animate-pulse">📿</span>
            {selectedLanguage === "kn" ? "ಪೂಜಾರಿ ವೇದಿಕೆ (Priest POV)" : "Priest POV Hub"}
          </button>

          <button
            id="tab-calculator"
            onClick={() => { setActiveCategory("calculator"); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${activeCategory === "calculator" ? "bg-[#8B0000] text-white shadow" : (isDarkMode ? "bg-[#2C211B] text-[#D2C5B4] hover:bg-[#3B2E25]" : "bg-white text-[#5C4F44] border border-[#E5DFD3] hover:bg-[#FDFBF7]")}`}
          >
            <Calendar className="w-4 h-4 text-amber-500" />
            {selectedLanguage === "kn" ? "ದಿನ ಗಣಕ (Calendar)" : "Day Calculator"}
          </button>
          
          <button
            id="tab-basics"
            onClick={() => { setActiveCategory("basics"); setCurrentTopicIndex(0); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${activeCategory === "basics" ? "bg-[#8B0000] text-white shadow" : (isDarkMode ? "bg-[#2C211B] text-[#D2C5B4] hover:bg-[#3B2E25]" : "bg-white text-[#5C4F44] border border-[#E5DFD3] hover:bg-[#FDFBF7]")}`}
          >
            <Book className="w-4 h-4" />
            {selectedLanguage === "kn" ? "ಮೂಲ ತತ್ವಗಳು" : "Beginner Basics"}
          </button>

          <button
            id="tab-yearly"
            onClick={() => { setActiveCategory("yearly"); setCurrentTopicIndex(0); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${activeCategory === "yearly" ? "bg-[#8B0000] text-white shadow" : (isDarkMode ? "bg-[#2C211B] text-[#D2C5B4] hover:bg-[#3B2E25]" : "bg-white text-[#5C4F44] border border-[#E5DFD3] hover:bg-[#FDFBF7]")}`}
          >
            <Layers className="w-4 h-4" />
            {selectedLanguage === "kn" ? "ವಾರ್ಷಿಕ ವಿಧಿಗಳು" : "Yearly Remembrance"}
          </button>

          <button
            id="tab-why"
            onClick={() => { setActiveCategory("why"); setCurrentTopicIndex(0); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${activeCategory === "why" ? "bg-[#8B0000] text-white shadow" : (isDarkMode ? "bg-[#2C211B] text-[#D2C5B4] hover:bg-[#3B2E25]" : "bg-white text-[#5C4F44] border border-[#E5DFD3] hover:bg-[#FDFBF7]")}`}
          >
            <HelpIcon className="w-4 h-4" />
            {selectedLanguage === "kn" ? "ಏಕದ ಪ್ರಶ್ನಾವಳಿ?" : "Why is this done?"}
          </button>

          <button
            id="tab-scriptures"
            onClick={() => { setActiveCategory("scriptures"); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${activeCategory === "scriptures" ? "bg-[#8B0000] text-white shadow" : (isDarkMode ? "bg-[#2C211B] text-[#D2C5B4] hover:bg-[#3B2E25]" : "bg-white text-[#5C4F44] border border-[#E5DFD3] hover:bg-[#FDFBF7]")}`}
          >
            <FileText className="w-4 h-4" />
            {selectedLanguage === "kn" ? "ಗ್ರಂಥಾಲಯ ಮೂಲ" : "Scriptural Library"}
          </button>

          <button
            id="tab-faq"
            onClick={() => { setActiveCategory("faq"); }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${activeCategory === "faq" ? "bg-[#8B0000] text-white shadow" : (isDarkMode ? "bg-[#2C211B] text-[#D2C5B4] hover:bg-[#3B2E25]" : "bg-white text-[#5C4F44] border border-[#E5DFD3] hover:bg-[#FDFBF7]")}`}
          >
            <Sliders className="w-4 h-4" />
            FAQ
          </button>
        </div>

        {/* Global search launcher */}
        <div className="relative w-full md:w-72">
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={selectedLanguage === "kn" ? "ಶ್ಲೋಕ, ದಿನ ಅಥವಾ ವಿಧಿಗಳನ್ನು ಹುಡುಕಿ..." : "Search sloka, day, ritual..."}
            className={`w-full pl-9 pr-4 py-2 text-xs md:text-sm rounded-full outline-none border transition-all ${isDarkMode ? "bg-[#2E241F] border-[#4E3F35] text-white focus:border-[#E85D44]" : "bg-white border-[#DCD3C1] text-[#2D241E] focus:border-[#8B0000] shadow-sm"}`}
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-2 text-xs font-bold text-gray-400 hover:text-red-500"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* SEARCH RESULTS OVERLAY PANEL */}
      {searchQuery && (
        <section className={`px-4 md:px-8 py-5 border-b shadow-inner transition-colors ${isDarkMode ? "bg-[#1E1511] border-[#3B2E25]" : "bg-[#FAF8F5] border-[#E5DFD3]"}`}>
          <div className="max-w-7xl mx-auto">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#8B4513] mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              {selectedLanguage === "kn" 
                ? `ಹುಡುಕಾಟದ ಫಲಿತಾಂಶಗಳು (${searchResults.length})` 
                : `Search Matching Results (${searchResults.length})`}
            </h3>
            {searchResults.length === 0 ? (
              <p className="text-sm italic text-gray-500">
                {selectedLanguage === "kn" ? "ಯಾವುದೇ ಹೊಂದಾಣಿಕೆಯ ಫಲಿತಾಂಶಗಳು ದಕ್ಕಲಿಲ್ಲ." : "No matching rituals or instructions found in records."}
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults.map((result) => (
                  <div 
                    key={result.id}
                    onClick={() => {
                      // Navigate to matched category & item
                      setActiveCategory(result.category);
                      const catTopics = EBOOK_TOPICS.filter(t => t.category === result.category);
                      const matchIdx = catTopics.findIndex(t => t.id === result.id);
                      if (matchIdx > -1) setCurrentTopicIndex(matchIdx);
                      setSearchQuery(""); // close search
                    }}
                    className={`p-4 rounded-xl border cursor-pointer hover:scale-[1.02] active:scale-95 transition-all text-left ${isDarkMode ? "bg-[#2D221D] border-[#49392E] hover:border-amber-400" : "bg-white border-[#E5DFD3] hover:border-[#8B0000] shadow"}`}
                  >
                    <span className="text-[10px] uppercase font-sans font-bold text-[#8B0000] dark:text-[#E85D44] tracking-widest bg-amber-100 dark:bg-[#3D231B] px-2 py-0.5 rounded-full inline-block mb-2">
                      {result.category}
                    </span>
                    <h4 className="font-serif font-bold text-sm md:text-base text-crimson-primary">
                      {selectedLanguage === "kn" ? result.titleKn : result.titleEn}
                    </h4>
                    <p className="text-xs line-clamp-2 mt-1 py-1 opacity-80">
                      {selectedLanguage === "kn" ? result.briefKn : result.briefEn}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* MAIN CONTAINER: Sidebar Navigation, Book Spread Canvas, Utility Panel */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        
        {/* COLUMN 1: LEFT SUB-NAVIGATION OR COMPREHENSIVE OUTLINE (Desktop Sidebar) */}
        {activeCategory !== "scriptures" && activeCategory !== "faq" && activeCategory !== "calculator" && activeCategory !== "priestPOV" && (
          <aside className={`w-full lg:w-64 p-4 lg:p-6 border-r flex flex-col justify-between transition-colors ${isDarkMode ? "bg-[#1A1310] border-[#312620]" : "bg-[#F9F6F0] border-[#E5DFD3]"}`}>
            <div className="space-y-4">
              {activeCategory === "yearly" && (
                <div className="p-3 bg-amber-500/5 dark:bg-amber-950/20 border border-amber-600/15 rounded-xl space-y-2">
                  <span className="text-[10px] font-sans font-black uppercase text-amber-800 dark:text-amber-400 block tracking-wider">
                    {selectedLanguage === "kn" ? "ವಿಷಯ ಪ್ರಕಾರ" : "Sub-Section Selector"}
                  </span>
                  <div className="flex flex-col gap-1.5 font-sans">
                    <button
                      onClick={() => { setYearlySubView("rites"); handleAcousticBell(); }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${yearlySubView === "rites" ? "bg-[#8B0000] text-white shadow" : "opacity-80 hover:bg-amber-500/10 text-slate-800 dark:text-[#C6B6A5]"}`}
                    >
                      📖 {selectedLanguage === "kn" ? "ತಾಳಪತ್ರ ವಿಧಿ ಸಂಗ್ರಹ" : "Ancestral Rites Study"}
                    </button>
                    <button
                      onClick={() => { setYearlySubView("calendar"); handleAcousticBell(); }}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${yearlySubView === "calendar" ? "bg-[#8B0000] text-white shadow" : "opacity-80 hover:bg-amber-500/10 text-slate-800 dark:text-[#C6B6A5]"}`}
                    >
                      📆 {selectedLanguage === "kn" ? "ಪಂಚಾಂಗ ಜ್ಞಾಪಕ ಯಂತ್ರ" : "Remedies Calendar"}
                    </button>
                  </div>
                </div>
              )}

              <div>
                <p className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#A69984] mb-3">
                  {selectedLanguage === "kn" ? "ಅಧ್ಯಾಯಗಳ ಮಾರ್ಗಸೂಚಿ" : "Ritual Journey Outline"}
                </p>
                
                {/* Lists clickable cards representing topics of the active category */}
                <div className="space-y-1.5 max-h-48 lg:max-h-[360px] overflow-y-auto pr-1">
                  {currentCategoryTopics.map((topic, idx) => {
                    const isSelected = displayTopic?.id === topic.id;
                    return (
                      <button
                        key={topic.id}
                        id={`outline-item-${topic.id}`}
                        onClick={() => {
                          setCurrentTopicIndex(idx);
                          if (activeCategory === "yearly") setYearlySubView("rites");
                        }}
                        className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-xs md:text-sm font-sans underline-offset-4 hover:underline transition-all cursor-pointer ${isSelected && (activeCategory !== "yearly" || yearlySubView === "rites") ? (isDarkMode ? "bg-[#3D261B] text-amber-300 font-bold border border-[#8B0000]" : "bg-white text-[#8B0000] font-bold border border-[#DCD3C1]") : (isDarkMode ? "text-[#C6B6A5] hover:bg-[#251B17]" : "text-[#5C4F44] hover:bg-[#F0EBE0]")}`}
                      >
                        <span className="opacity-70">
                          {topic.day ? `Day ${topic.day}` : "•"}
                        </span>
                        <span className="truncate font-sans font-medium">
                          {selectedLanguage === "kn" ? topic.titleKn : topic.titleEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SAVED BOOKMARKS ACCORDION */}
              {bookmarks.length > 0 && (
                <div className="border-t pt-4 dark:border-[#33251E]">
                  <p className="text-[10px] font-sans font-bold uppercase tracking-[0.15em] text-[#A69984] mb-2 flex items-center gap-1">
                    <BookmarkCheck className="w-3.5 h-3.5 text-amber-500" />
                    {selectedLanguage === "kn" ? "ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳು" : "Saved Bookmarks"}
                  </p>
                  <div className="space-y-1 max-h-24 overflow-y-auto">
                    {bookmarks.map((bm) => {
                      const refTopic = EBOOK_TOPICS.find((t) => t.id === bm.topicId);
                      if (!refTopic) return null;
                      return (
                        <button
                          key={bm.topicId}
                          onClick={() => handleReadBookmark(bm.topicId)}
                          className="w-full text-left text-[11px] truncate block opacity-85 hover:opacity-100 hover:text-[#8B0000] dark:hover:text-amber-400 py-0.5"
                        >
                          🔖 {selectedLanguage === "kn" ? refTopic.titleKn : refTopic.titleEn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* INTEGRATED MINI RITUAL CALCULATOR WIDGET */}
            <div className="mt-6 lg:mt-auto p-4 bg-[#8B0000] text-white rounded-2xl shadow-lg shadow-red-900/10 border border-red-700/30">
              <p className="text-[10px] font-sans opacity-85 uppercase tracking-widest mb-1 font-bold">
                📅 {selectedLanguage === "kn" ? "ಸಂಸ್ಕಾರ ದಿನ ಗಣಕ" : "Ritual Day Calculator"}
              </p>
              <h3 className="text-xs font-sans mb-3 leading-relaxed opacity-90">
                {selectedLanguage === "kn" 
                  ? "ಮರಣ ಹೊಂದಿದ ದಿನದ ಆಧಾರದ ಮೇಲೆ ೧೩ ದಿನಗಳ ಆಚರಣಾ ದಿನಪಟ್ಟಿ ಮತ್ತು ಕ್ರಿಯೆಗಳನ್ನು ಲೆಕ್ಕಹಾಕಿ."
                  : "Calculate the exact dates of the 13 days of transition rites from time & date of demise."}
              </h3>
              
              <div className="space-y-2 text-xs mb-3">
                <div>
                  <label htmlFor="sidebar-death-date" className="block text-[10px] opacity-75 mb-0.5">
                    {selectedLanguage === "kn" ? "ಮರಣ ಹೊಂದಿದ ತಾರೀಖು:" : "Date of Demise:"}
                  </label>
                  <input 
                    id="sidebar-death-date"
                    type="date"
                    value={deathDate}
                    onChange={(e) => {
                      setDeathDate(e.target.value);
                      if (cremationSameDay) {
                        setCremationDate(e.target.value);
                      }
                    }}
                    className="w-full bg-[#A52A2A] text-white rounded px-2 py-1 outline-none text-xs border border-red-500 cursor-pointer"
                  />
                </div>
              </div>

              <button 
                id="sidebar-calc-btn"
                onClick={() => {
                  setActiveCategory("calculator");
                  handleAcousticBell();
                }}
                className="w-full bg-white text-[#8B0000] hover:bg-[#FDFBF7] transition-all py-1.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider text-center cursor-pointer block"
              >
                {selectedLanguage === "kn" ? "ಪೂರ್ಣ ದಿನಪಟ್ಟಿ ಪಡೆಯಿರಿ" : "View Full Schedule"}
              </button>
            </div>
          </aside>
        )}

        {/* COLUMN 2: PRIMARY BOOKREADER FRAME & PAGES (The Kindle Spread Layout) */}
        <section className={`flex-1 flex flex-col p-4 md:p-8 overflow-y-auto`}>
          <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col justify-between">
            
             {/* BOOK READER META BAR */}
             {activeCategory !== "scriptures" && activeCategory !== "faq" && activeCategory !== "calculator" && activeCategory !== "priestPOV" && (activeCategory !== "yearly" || yearlySubView === "rites") && (
              <div className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4 pb-4 border-b transition-colors ${isDarkMode ? "border-[#3A302A]" : "border-[#F5F1E9]"}`}>
                <div>
                  <span className="inline-block px-3 py-1 bg-amber-100 dark:bg-[#3E2D22] text-[#8B4513] dark:text-[#E9D5C5] text-[10px] font-sans font-bold rounded-full uppercase tracking-widest mb-1">
                    {displayTopic.category} • {selectedTradition} Guide
                  </span>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl md:text-3xl font-serif font-black tracking-tight">
                      {selectedLanguage === "kn" ? displayTopic.titleKn : displayTopic.titleEn}
                    </h2>
                    <button
                      id="bookmark-btn"
                      onClick={() => handleBookmarkToggle(displayTopic.id)}
                      className={`hover:scale-110 active:scale-95 transition-transform cursor-pointer`}
                      title="Bookmark this topic"
                    >
                      {bookmarks.some(b => b.topicId === displayTopic.id) ? (
                        <BookmarkCheck className="w-6 h-6 text-amber-500 fill-amber-500" />
                      ) : (
                        <Bookmark className="w-6 h-6 opacity-65 hover:opacity-100 text-gray-400" />
                      )}
                    </button>
                  </div>
                </div>

                {/* ACCESSIBILITY: TEXT CONTROLS & DECORATORS */}
                <div className="flex items-center gap-3">
                  <div className="text-left font-sans text-xs">
                    <span className="text-[#A69984] whitespace-nowrap block">Sutra Reference</span>
                    <span className="font-bold whitespace-nowrap">Asvalayana / Baudhayana</span>
                  </div>
                  
                  {/* Font Sizer buttons */}
                  <div className={`flex items-center rounded-lg overflow-hidden border ${isDarkMode ? "bg-[#271E19] border-[#4D3F33]" : "bg-white border-[#DCD3C1]"}`}>
                    <button 
                      id="font-size-dec"
                      onClick={() => {
                        if (fontSize === "xl") setFontSize("lg");
                        else if (fontSize === "lg") setFontSize("md");
                        else if (fontSize === "md") setFontSize("sm");
                      }}
                      className="p-1 px-2.5 hover:bg-amber-100 dark:hover:bg-[#3D2D23] transition-colors font-bold text-xs"
                      title="Decrease font size"
                    >
                      A-
                    </button>
                    <button 
                      id="font-size-inc"
                      onClick={() => {
                        if (fontSize === "sm") setFontSize("md");
                        else if (fontSize === "md") setFontSize("lg");
                        else if (fontSize === "lg") setFontSize("xl");
                      }}
                      className="p-1 px-2.5 hover:bg-amber-100 dark:hover:bg-[#3D2D23] transition-colors font-bold text-sm"
                      title="Increase font size"
                    >
                      A+
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* BOOK PAGES ACTIVE VIEW AREA */}
            <div className="flex-1 space-y-6">
              
              {/* --- VIEW 0: RITUAL DAY CALCULATOR MAIN PANEL --- */}
              {activeCategory === "calculator" && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-center py-6 border-b border-dashed border-[#DCD3C1] dark:border-[#4E3F35]">
                    <span className="inline-block px-3 py-1 bg-amber-50 dark:bg-[#34271E] text-amber-800 dark:text-amber-400 text-[10px] font-sans font-bold rounded-full uppercase tracking-widest mb-2 border border-amber-200/40">
                      {selectedLanguage === "kn" ? "ಧರ್ಮಶಾಸ್ತ್ರ ಗಣಕ" : "Shastric Day Calculator"}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-black text-[#8B4513] dark:text-[#E99F5E] tracking-tight">
                      {selectedLanguage === "kn" ? "ಅಂತ್ಯೇಷ್ಟಿ ದಿನ ಗಣಕ ಯಂತ್ರ" : "13-Day Kriya Date Calculator"}
                    </h3>
                    <p className="text-xs opacity-80 mt-1 max-w-lg mx-auto">
                      {selectedLanguage === "kn" 
                        ? "ಧರ್ಮಶಾಸ್ತ್ರ ಹಾಗೂ ಸ್ಮೃತಿಗಳ ಅತಿ ಸೂಕ್ಷ್ಮ ಸಂಸ್ಕಾರ ನಿಯಮಗಳ ಅನ್ವಯ, ಮೃತರ ತತ್ಕಾಲದ ೧೩ ದಿನಗಳ ಕರ್ಮದಿನ ದಿನಪಟ್ಟಿಯ ನಿಖರ ಲೆಕ್ಕಾಚಾರ."
                        : "Accurately calculate the calendar dates for each of the 13 days of Brahmin sacraments (Antyeshti Days 1–13) based on the exact moment of departure."}
                    </p>
                  </div>

                  {/* INPUT FORM BLOCK */}
                  <div className={`p-6 rounded-2xl border ${isDarkMode ? "bg-[#251B17] border-[#423429]" : "bg-[#FAF8F4] border-[#E8DFD7]"} grid grid-cols-1 md:grid-cols-2 gap-6 text-left`}>
                    <div className="space-y-4">
                      <h4 className="font-serif font-black text-sm text-[#8B0000] dark:text-amber-400 uppercase tracking-wider border-b pb-1 border-dashed border-[#DCD3C1] dark:border-[#4E3F35]">
                        {selectedLanguage === "kn" ? "೧. ಮರಣ ಕಾಲದ ವಿವರಗಳು" : "1. Details of Demise"}
                      </h4>
                      
                      {/* Date of Death */}
                      <div>
                        <label htmlFor="death-date-input" className="block text-xs font-bold mb-1 opacity-85">
                          {selectedLanguage === "kn" ? "ಮರಣ ಹೊಂದಿದ ತಾರೀಖು:" : "Date of Death (Gregorian):"}
                        </label>
                        <input
                          id="death-date-input"
                          type="date"
                          value={deathDate}
                          onChange={(e) => {
                            setDeathDate(e.target.value);
                            if (cremationSameDay) {
                              setCremationDate(e.target.value);
                            }
                          }}
                          className={`w-full p-2.5 rounded-lg text-sm border focus:outline-none transition-colors ${isDarkMode ? "bg-[#1F1714] border-[#4F3F34] text-white focus:border-amber-400" : "bg-white border-[#DCD3C1] focus:border-[#8B0000]"}`}
                        />
                      </div>

                      {/* Time of Death */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="death-time-input" className="block text-xs font-bold mb-1 opacity-85">
                            {selectedLanguage === "kn" ? "ಮರಣ ಸಮಯ (Time):" : "Time of Death:"}
                          </label>
                          <input
                            id="death-time-input"
                            type="time"
                            value={deathTime}
                            onChange={(e) => {
                              setDeathTime(e.target.value);
                              const parts = e.target.value.split(":");
                              if (parts.length > 0) {
                                const hour = parseInt(parts[0], 10);
                                if (hour >= 18 || hour < 6) {
                                  setIsAfterSunset(true);
                                } else {
                                  setIsAfterSunset(false);
                                }
                              }
                            }}
                            className={`w-full p-2.5 rounded-lg text-sm border focus:outline-none transition-colors ${isDarkMode ? "bg-[#1F1714] border-[#4F3F34] text-white focus:border-amber-400" : "bg-white border-[#DCD3C1] focus:border-[#8B0000]"}`}
                          />
                        </div>

                        {/* Sunset Manual Toggle */}
                        <div className="flex flex-col justify-end">
                          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer py-2 text-[#8B4513] dark:text-amber-400">
                            <input
                              type="checkbox"
                              checked={isAfterSunset}
                              onChange={(e) => setIsAfterSunset(e.target.checked)}
                              className="w-4.5 h-4.5 rounded border-[#DCD3C1] text-[#8B0000] focus:ring-0 cursor-pointer"
                            />
                            <span>{selectedLanguage === "kn" ? "ಸೂರ್ಯಾಸ್ತದ ನಂತರ ಮರಣ?" : "Happened After Sunset?"}</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-serif font-black text-sm text-[#8B0000] dark:text-amber-400 uppercase tracking-wider border-b pb-1 border-dashed border-[#DCD3C1] dark:border-[#4E3F35]">
                        {selectedLanguage === "kn" ? "೨. ಅಂತ್ಯಸಂಸ್ಕಾರ (ದಹನ) ವಿವರ" : "2. Cremation & Ashaucha Timing"}
                      </h4>

                      {/* Same day toggle */}
                      <div>
                        <label className="flex items-center gap-2 text-xs font-bold cursor-pointer mb-2">
                          <input
                            type="checkbox"
                            checked={cremationSameDay}
                            onChange={(e) => {
                              setCremationSameDay(e.target.checked);
                              if (e.target.checked) {
                                setCremationDate(deathDate);
                              }
                            }}
                            className="w-4.5 h-4.5 rounded border-[#DCD3C1] text-[#8B0000] focus:ring-0 cursor-pointer"
                          />
                          <span>
                            {selectedLanguage === "kn" 
                              ? "ಮರಣ ಹೊಂದಿದ ದಿನವೇ ದಹನ ನಡೆದಿದೆಯೆ?" 
                              : "Did Cremation happen on the very same day?"}
                          </span>
                        </label>
                        <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed mb-3">
                          {selectedLanguage === "kn"
                            ? "*ಧರ್ಮವಿಧಾನ: ಜಲ ತರ್ಪಣ ಹಾಗು ಪಿಂಡಪ್ರದಾನಗಳು ಚಿತಾಗ್ನಿ ಸ್ಪರ್ಶ ಸಂಭವಿಸಿದ ತಾರೀಖಿನಿಂದ ಕಡ್ಡಾಯವಾಗಿ ಸಂಖ್ಯೆ ೧ ಎಂದು ಆರಂಭವಾಗುತ್ತದೆ. ಒಂದು ವೇಳೆ ಮರುದಿನ ದಹನ ಕ್ರಿಯೆ ನಡೆದರೆ ಆ ದಿನವೇ ೧ನೇ ದಿನ ಎಂದು ಲೆಕ್ಕ ಹಾಕಬೇಕು."
                            : "*Shastric rule: Though Ashaucha (mourning impurity) starts at death, the 1–13 direct ritual days (including Sanchayana and Pinda Pradana) begin strictly on the Day of Cremation (Dahana Dina)."}
                        </p>
                      </div>

                      {/* Cremation Date input if false */}
                      {!cremationSameDay && (
                        <div className="animate-fade-in">
                          <label htmlFor="cremation-date-input" className="block text-xs font-bold mb-1 opacity-85 text-[#8B0000] dark:text-red-400">
                            {selectedLanguage === "kn" ? "ಅಂತ್ಯಸಂಸ್ಕಾರ (ದಹನ) ಜರುಗಿದ ದಿನಾಂಕ:" : "Actual Date of Cremation:"}
                          </label>
                          <input
                            id="cremation-date-input"
                            type="date"
                            value={cremationDate}
                            onChange={(e) => setCremationDate(e.target.value)}
                            className={`w-full p-2.5 rounded-lg text-sm border focus:outline-none transition-colors border-red-300 dark:border-red-900 focus:border-[#8B0000] ${isDarkMode ? "bg-[#1F1714] text-white" : "bg-red-50/50 text-slate-900"}`}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* SUNSET / SURYASTOTTARA ALERT NOTE */}
                  {isAfterSunset && (
                    <div className="p-4 bg-amber-50 dark:bg-[#34271D] border border-amber-200 dark:border-amber-900/50 rounded-xl text-left text-xs text-[#8B4513] dark:text-amber-200 leading-relaxed animate-fade-in shadow-inner">
                      💡 <strong>{selectedLanguage === "kn" ? "ಸಜ್ಜಿತ ಮಾಹಿತಿ (ಸೂರ್ಯಾಸ್ತೋತ್ತರ ಮರಣ):" : "Suryastottara (Post-Sunset Demise) Guidance:"}</strong>
                      <p className="mt-1">
                        {selectedLanguage === "kn"
                          ? "ಸೌರ ಸಿದ್ಧಾಂತದಲ್ಲಿ ಸೂರ್ಯಾಸ್ತದ ನಂತರ ಪ್ರಾಣೋತ್ಕ್ರಮಣವಾಗಿರುವುದರಿಂದ, ದಹನ ಕ್ರಿಯೆಯನ್ನು ಹೆಚ್ಚಾಗಿ ಮಾರನೇ ದಿನವೇ ಆಯೋಜಿಸಲಾಗುತ್ತದೆ. ಇಂತಹ ಸಂದರ್ಭದಲ್ಲಿ ೧೦ ಪಿಂಡಪ್ರದಾನ ಮೊದಲಾದ ವಿಧಿಗಳು ದಹನ ದಿನದಿಂದಲೇ ಆರಂಭವಾಗುತ್ತವೆ. ಒಂದು ವೇಳೆ ರೋಗಾದಿ ಕಾರಣಗಳಿಂದ ಅದೇದಿನ ರಾತ್ರಿ ವಿಶೇಷ ದಹನ ಜರುಗಿದರೆ ಅದೇ ದಿನ ೧ನೇ ದಿನವೆನಿಸುತ್ತದೆ."
                          : "In traditional computation, because death occurred after sunset, physical cremation is usually conducted on the following calendar day. Thus, the 13-day ritual sequence starts from that later cremation date. Please align this with your local Purohita's guidance."}
                      </p>
                    </div>
                  )}

                  {/* CALENDAR SCHEDULE OUTPUT TABLE */}
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-[#DCD3C1] dark:border-[#4E3F35] pb-2">
                      <h4 className="font-serif font-black text-lg md:text-xl text-crimson-primary text-left">
                        {selectedLanguage === "kn" ? "ವಿಧಾನ ಸಂಬಂಧಿತ ೧೩ ದಿನಗಳ ಪಟ್ಟಿ" : "13-Day Transition Schedule"}
                      </h4>
                      <p className="text-[10px] sm:text-[11px] uppercase font-mono text-gray-500 font-bold dark:text-gray-400 mt-1 sm:mt-0">
                        {selectedLanguage === "kn" ? "ಲೌಕಿಕ ಆಧಾರ ದಿನ ತಾರೀಖು:" : "Ritual Base Date:"}{" "}
                        <span className="text-[#8B0000] dark:text-red-400 font-mono font-black">{cremationSameDay ? deathDate : cremationDate}</span>
                      </p>
                    </div>

                    <div className="space-y-3">
                      {calculateDays(cremationSameDay ? deathDate : cremationDate).map((calcDay) => {
                        return (
                          <div
                            key={calcDay.day}
                            className={`p-4 rounded-xl border text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all hover:translate-x-1 ${isDarkMode ? "bg-[#201815] border-[#3F3127] hover:border-[#8B4513]" : "bg-[#FAF9F6] border-[#EADFCB] hover:border-[#8B0000] shadow-sm"}`}
                          >
                            <div className="flex items-center gap-4">
                              {/* Day Circle counter */}
                              <div className="w-11 h-11 bg-amber-50 dark:bg-[#34271E] text-[#8B0000] dark:text-amber-400 rounded-full flex flex-col items-center justify-center font-mono shrink-0 shadow-sm border border-amber-200/30">
                                <span className="text-[8px] uppercase opacity-85 leading-none">DAY</span>
                                <span className="text-sm font-black mt-0.5 leading-none">{calcDay.day}</span>
                              </div>

                              <div className="space-y-1">
                                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                  <h5 className="font-serif font-black text-[#8B0000] dark:text-amber-300 text-sm md:text-base">
                                    {selectedLanguage === "kn" ? calcDay.nameKn : calcDay.nameEn}
                                  </h5>
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 bg-amber-100/40 dark:bg-[#201815] px-2 py-0.5 rounded border border-amber-200/20">
                                    {selectedLanguage === "kn" ? calcDay.formattedDateKn : calcDay.formattedDateEn}
                                  </span>
                                </div>
                                <p className="text-xs opacity-85 leading-normal">
                                  {selectedLanguage === "kn" ? calcDay.descKn : calcDay.descEn}
                                </p>
                              </div>
                            </div>

                            {/* View Liturgy shortcut */}
                            <button
                              id={`go-day-${calcDay.day}`}
                              onClick={() => {
                                setActiveCategory("daywise");
                                const targetDay = calcDay.day;
                                // 4-9 is grouped underneath topic with day: 4
                                const mappedDay = (targetDay >= 4 && targetDay <= 9) ? 4 : targetDay;
                                const daywiseTopics = EBOOK_TOPICS.filter((t) => t.category === "daywise");
                                const targetIdx = daywiseTopics.findIndex((t) => t.day === mappedDay);
                                if (targetIdx > -1) {
                                  setCurrentTopicIndex(targetIdx);
                                  handleAcousticBell();
                                }
                              }}
                              className="px-4 py-2 bg-[#8B0000] hover:bg-red-800 dark:bg-[#8B0000] dark:hover:bg-red-900 text-white text-[11px] font-bold rounded-lg shrink-0 transition-colors uppercase tracking-widest cursor-pointer"
                            >
                              {selectedLanguage === "kn" ? "ಮಂತ್ರ ಉಲ್ಲೇಖಗಳು" : "View Liturgies"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* --- VIEW 1: SCRIPTURES & STOTRAMALA --- */}
              {activeCategory === "scriptures" && (
                <div className="space-y-6 text-left">
                  
                  {/* Research & Guidance Tribute Banner */}
                  <div className={`p-5 rounded-2xl border-2 border-amber-600/30 bg-amber-500/10 dark:bg-amber-950/10 flex flex-col md:flex-row gap-4 items-center justify-between`}>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🎓</span>
                        <h4 className="font-serif font-black text-amber-950 dark:text-amber-300 text-sm md:text-base">
                          {selectedLanguage === "kn" ? "ಧರ್ಮಶಾಸ್ತ್ರ ಸಂಶೋಧನ ಸಹಯೋಗ" : "Shastric Research Collaboration"}
                        </h4>
                      </div>
                      <p className="text-xs opacity-90 leading-relaxed font-serif max-w-2xl">
                        {selectedLanguage === "kn" 
                          ? `ಈ ಧರ್ಮ ಗ್ರಂಥ ಮತ್ತು ಪುರೋಹಿತ ನಿತ್ಯಕರ್ಮ ಸಂಗ್ರಹವನ್ನು ${RESEARCH_CREDIT.researcherKn} ಅವರ ದಶಕಗಳ ಪೌರೋಹಿತ್ಯ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಜ್ಞಾನದ ಮೇರೆಗೆ ರಚಿಸಲಾಗಿದೆ. ಸಂಸ್ಕಾರಗಳು, ಶ್ಲೋಕ ಸಂಸ್ಕಾರಗಳ ನೈಜ ಅರ್ಥ ತಿಳಿಯಲು ನೀವು ಅವರನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.`
                          : `This sacred digital manual and liturgical priest repository was established under direct research and guidance of ${RESEARCH_CREDIT.researcherEn}. Contact for clarifications on rituals.`}
                      </p>
                    </div>
                    
                    <div className="shrink-0 p-3 bg-white dark:bg-black/30 border border-amber-600/20 rounded-xl text-center md:text-right space-y-1 shadow-sm">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 block">
                        {selectedLanguage === "kn" ? "ಸಂಪರ್ಕ ದೂರವಾಣಿ" : "Contact Phone"}
                      </span>
                      <a 
                        href={`tel:${RESEARCH_CREDIT.contact}`}
                        className="text-sm md:text-base font-bold font-mono tracking-wider text-[#8B0000] dark:text-amber-400 hover:underline block"
                      >
                        +91 {RESEARCH_CREDIT.contact}
                      </a>
                      <span className="text-[9px] block text-slate-500 dark:text-slate-400 font-medium">
                        {RESEARCH_CREDIT.researcherEn}
                      </span>
                    </div>
                  </div>

                  <div className="text-center py-4 border-b border-dashed border-[#DCD3C1]">
                    <h3 className="font-serif text-2xl font-black text-[#8B4513] dark:text-[#E99F5E] flex items-center justify-center gap-2">
                      <span>📿</span>
                      <span>{selectedLanguage === "kn" ? "ಪುರೋಹಿತ ನಿತ್ಯ ಸ್ತೋತ್ರಮಾಲಾ ಮತ್ತು ಗ್ರಂಥಾಲಯ" : "Purohits' Holy Stotramala & Library"}</span>
                    </h3>
                    <p className="text-xs opacity-80 mt-1 max-w-lg mx-auto">
                      {selectedLanguage === "kn" 
                        ? "ಋಗ್ವೇದ, ಯಜುರ್ವೇದ ಸೂತ್ರಗಳು ಮತ್ತು ಆಶ್ವಲಾಯನವಿಧಿಗಳಿಂದ ಆಯ್ದು ಸಂಗ್ರಹಿಸಲಾದ ನಿತ್ಯ ಕರ್ಮಗಳ ಮಂತ್ರ ಭಂಡಾರ."
                        : "High-recall Sanskrit liturgical verses, mantras, and actions designed to assist on-site priest duties."}
                    </p>
                  </div>

                  {/* STOTRAMALA SEARCH AND TOOLS CONTROLLER */}
                  <div className={`p-4 rounded-2xl border ${isDarkMode ? "bg-[#1E1714] border-[#443329]" : "bg-[#FAF8F5] border-[#EADFCB]"} space-y-4`}>
                    
                    {/* Search & Font Controller Row */}
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                      <div className="w-full md:max-w-md relative">
                        <span className="absolute left-3 top-2.5 opacity-60">🔍</span>
                        <input
                          id="stotra-search-input"
                          type="text"
                          value={stotraSearch}
                          onChange={(e) => setStotraSearch(e.target.value)}
                          placeholder={selectedLanguage === "kn" ? "ಶ್ಲೋಕ, ಮಂತ್ರ ಅಥವಾ ಶೀರ್ಷಿಕೆಯನ್ನು ಹುಡುಕಿ..." : "Search stotramala by keyword/text..."}
                          className={`w-full bg-white dark:bg-black/30 border ${isDarkMode ? "border-[#4A392F]" : "border-[#DCD3C1]"} rounded-xl py-2 pl-9 pr-4 text-xs md:text-sm outline-none font-sans focus:border-[#8B0000] transition-colors`}
                        />
                        {stotraSearch && (
                          <button 
                            onClick={() => setStotraSearch("")}
                            className="absolute right-3 top-2 text-xs font-bold text-gray-400 hover:text-gray-600"
                          >
                            ×
                          </button>
                        )}
                      </div>

                      {/* Font size controllers for outdoor chanting */}
                      <div className="flex items-center gap-3 bg-white dark:bg-black/30 border border-dashed border-amber-600/20 px-3 py-1.5 rounded-xl shrink-0">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-800 dark:text-amber-400">
                          {selectedLanguage === "kn" ? "ಸಂಸ್ಕೃತ ಅಕ್ಷರ ಗಾತ್ರ" : "Sanskrit Text Size"}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            id="dec-font-btn"
                            onClick={() => setStotraFontSize(Math.max(14, stotraFontSize - 2))}
                            className="w-7 h-7 bg-amber-100 dark:bg-amber-900/40 rounded flex items-center justify-center font-bold text-xs text-amber-800 dark:text-amber-200 hover:opacity-85 active:scale-95 cursor-pointer"
                            title="Decrease Chanting Text Size"
                          >
                            A-
                          </button>
                          <span className="text-xs font-mono font-bold px-2 text-amber-950 dark:text-amber-300">
                            {stotraFontSize}px
                          </span>
                          <button
                            id="inc-font-btn"
                            onClick={() => setStotraFontSize(Math.min(32, stotraFontSize + 2))}
                            className="w-7 h-7 bg-amber-100 dark:bg-amber-900/40 rounded flex items-center justify-center font-bold text-xs text-amber-800 dark:text-amber-200 hover:opacity-85 active:scale-95 cursor-pointer"
                            title="Increase Chanting Text Size"
                          >
                            A+
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Category Selector Tabs */}
                    <div className="flex flex-wrap gap-1.5 border-t border-dashed border-amber-900/10 pt-3">
                      {[
                        { id: "All", labelKn: "ಎಲ್ಲಾ", labelEn: "All" },
                        { id: "ವೈದಿಕ ಸೂಕ್ತಗಳು", labelKn: "ವೈದಿಕ ಸೂಕ್ತಗಳು", labelEn: "Vedic Suktas" },
                        { id: "ಪಿತೃ ಕಾರ್ಯಗಳು", labelKn: "ಪಿತೃ ಕಾರ್ಯಗಳು", labelEn: "Pitru Rites" },
                        { id: "ದಕ್ಷಿಣೆ ಮತ್ತು ದಾನಗಳು", labelKn: "ದಕ್ಷಿಣೆ ಮತ್ತು ದಾನಗಳು", labelEn: "Dana & Gifts" },
                        { id: "ಸಂಸ್ಕಾರ ಮಂತ್ರಗಳು", labelKn: "ಸಂಸ್ಕಾರ ಮಂತ್ರಗಳು", labelEn: "Samskaras" },
                        { id: "ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಶಾಂತಿ", labelKn: "ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಶಾಂತಿ", labelEn: "Prayers & Peace" },
                      ].map((tTab) => {
                        const isSelectedStotraCat = stotraCategory === tTab.id;
                        return (
                          <button
                            key={tTab.id}
                            id={`stotra-tab-${tTab.id}`}
                            onClick={() => {
                              setStotraCategory(tTab.id);
                              setExpandedStotraId(null); // collapse items on category change
                              handleAcousticBell();
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-serif transition-all cursor-pointer ${
                              isSelectedStotraCat 
                                ? "bg-[#8B0000] text-white shadow-sm font-bold" 
                                : `bg-white/60 dark:bg-[#201815] border ${isDarkMode ? "border-[#403126]" : "border-[#E5DFD3]"} hover:bg-amber-50`
                            }`}
                          >
                            {selectedLanguage === "kn" ? tTab.labelKn : tTab.labelEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Filter matches logic inside JSX */}
                  {(() => {
                    const filteredStorasList = STOTRAMALA_REPOSITORY.filter((stotra) => {
                      const matchesCategory =
                        stotraCategory === "All" ||
                        stotra.categoryKn === stotraCategory ||
                        stotra.categoryEn === stotraCategory;
                      
                      const query = stotraSearch.toLowerCase().trim();
                      if (!query) return matchesCategory;
                      
                      return (
                        matchesCategory && (
                          stotra.titleKn.toLowerCase().includes(query) ||
                          stotra.titleEn.toLowerCase().includes(query) ||
                          stotra.sanskrit.toLowerCase().includes(query) ||
                          stotra.transliteration.toLowerCase().includes(query) ||
                          stotra.meaningKn.toLowerCase().includes(query) ||
                          stotra.meaningEn.toLowerCase().includes(query) ||
                          stotra.priestNoteKn.toLowerCase().includes(query) ||
                          stotra.priestNoteEn.toLowerCase().includes(query)
                        )
                      );
                    });

                    if (filteredStorasList.length === 0) {
                      return (
                        <div className="text-center py-10 opacity-70 border rounded-2xl border-dashed border-[#DCD3C1]">
                          <p className="text-sm font-serif">
                            {selectedLanguage === "kn" 
                              ? "ಹೊಂದಿಕೆಯಾಗುವ ಯಾವುದೇ ಸ್ತೋತ್ರಮಾಲಾ ಮಂತ್ರಗಳು ಸಿಗಲಿಲ್ಲ." 
                              : "No matching stotramala verses found."}
                          </p>
                          <button 
                            onClick={() => { setStotraSearch(""); setStotraCategory("All"); }}
                            className="mt-2 text-xs text-amber-800 font-bold hover:underline"
                          >
                            {selectedLanguage === "kn" ? "ಎಲ್ಲಾ ರದ್ದುಗೊಳಿಸಿ" : "Reset Filter"}
                          </button>
                        </div>
                      );
                    }

                    return (
                      <div className="space-y-4">
                        {filteredStorasList.map((stotra) => {
                          const isExpanded = expandedStotraId === stotra.id;
                          return (
                            <div 
                              key={stotra.id}
                              className={`rounded-2xl border transition-all duration-300 ${
                                isExpanded 
                                  ? `${isDarkMode ? "bg-[#271E19] border-amber-600/40 shadow-md" : "bg-white border-amber-600/30 shadow-md"}`
                                  : `${isDarkMode ? "bg-[#201815] border-[#403126]" : "bg-[#FAF9F5] border-[#E8DFD3]"} hover:scale-[1.005]`
                              }`}
                            >
                              {/* Header Card Toggler */}
                              <div 
                                onClick={() => {
                                  setExpandedStotraId(isExpanded ? null : stotra.id);
                                  handleAcousticBell();
                                }}
                                className="p-4 flex justify-between items-center cursor-pointer select-none"
                              >
                                <div>
                                  <span className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#8B4513] bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-full border border-amber-600/10 mr-2">
                                    {selectedLanguage === "kn" ? stotra.categoryKn : stotra.categoryEn}
                                  </span>
                                  <h4 className="font-serif font-black text-sm md:text-base text-amber-950 dark:text-amber-200 mt-1 inline-block">
                                    {selectedLanguage === "kn" ? stotra.titleKn : stotra.titleEn}
                                  </h4>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-xs text-[#8B4513] dark:text-amber-400 font-mono">
                                    {isExpanded ? "Collapse ▲" : "Expand ▼"}
                                  </span>
                                </div>
                              </div>

                              {/* Expanded Chanting Form */}
                              {isExpanded && (
                                <div className="p-5 border-t border-amber-500/10 bg-white/40 dark:bg-black/10 space-y-4">
                                  
                                  {/* High clarity Sanskrit Board */}
                                  <div className="p-4 rounded-xl bg-white dark:bg-[#1A1310] border border-amber-600/10 shadow-inner space-y-4 text-center">
                                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-amber-950/20 pb-2">
                                      <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">
                                        {selectedLanguage === "kn" ? "ಮೂಲ సంಸ್ಕೃತ ಭಾಷ್ಯ" : "Sanskrit Original Text"}
                                      </span>
                                      <button 
                                        onClick={() => {
                                          navigator.clipboard.writeText(stotra.sanskrit);
                                          setCopiedStotraId(stotra.id);
                                          setTimeout(() => setCopiedStotraId(null), 2000);
                                          handleAcousticBell();
                                        }}
                                        className="text-[10px] font-mono font-bold tracking-wider text-[#8B0000] dark:text-amber-400 hover:underline px-2.5 py-1 rounded bg-amber-50 dark:bg-amber-900/40 border border-amber-600/10 flex items-center gap-1 cursor-pointer"
                                      >
                                        <span>📋</span>
                                        <span>{copiedStotraId === stotra.id ? "COPIED ✓" : "COPY CHANT"}</span>
                                      </button>
                                    </div>
                                    <p 
                                      className="font-serif text-slate-900 dark:text-white leading-relaxed antialiased font-semibold whitespace-pre-line tracking-wide"
                                      style={{ fontSize: `${stotraFontSize}px` }}
                                    >
                                      {stotra.sanskrit}
                                    </p>
                                  </div>

                                  {/* Roman Transliteration */}
                                  <div className="text-xs leading-relaxed opacity-90 p-3 rounded-xl bg-[#F5EFE1]/40 dark:bg-[#1E1714]">
                                    <strong className="text-[#8B4513] dark:text-amber-400 block mb-1">PHONETIC TRANSLITERATION:</strong>
                                    <p className="font-mono tracking-wide">{stotra.transliteration}</p>
                                  </div>

                                  {/* Translation meanings */}
                                  <div className="text-xs sm:text-sm leading-relaxed p-3 rounded-xl bg-[#FAF9F5] dark:bg-[#1E1714]">
                                    <strong className="text-amber-800 dark:text-amber-400 block mb-1">
                                      {selectedLanguage === "kn" ? "ಕನ್ನಡ ಭಾವಾರ್ಥ:" : "Shastric Translation:"}
                                    </strong>
                                    <p className="opacity-95 text-slate-800 dark:text-slate-200">
                                      {selectedLanguage === "kn" ? stotra.meaningKn : stotra.meaningEn}
                                    </p>
                                  </div>

                                  {/* PUJARI POV FIELD - ICONIC RED/GOLD DIRECTIVES */}
                                  <div className="p-4 rounded-xl border border-rose-900/20 bg-rose-50/50 dark:bg-[#251310] leading-relaxed text-xs text-rose-950 dark:text-[#E8C4BE] border-l-4 border-rose-700">
                                    <strong className="text-sm font-serif text-rose-900 dark:text-rose-400 block mb-1 flex items-center gap-1">
                                      <span>⚠️</span>
                                      <span>{selectedLanguage === "kn" ? "ಪೌರೋಹಿತ್ಯ ದಕ್ಷಿಣಾ ಕ್ರಿಯಾ ಸೂತ್ರ (ಪುರೋಹಿತ ಟಿಪ್ಪಣಿ):" : "Purohit Ritual Instructions (Priest POV):"}</span>
                                    </strong>
                                    <p className="font-medium">
                                      {selectedLanguage === "kn" ? stotra.priestNoteKn : stotra.priestNoteEn}
                                    </p>
                                  </div>

                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}

                  {/* GENERAL SCRIPTURE LIBRARY REFERENCE SECTION AT BOTTOM */}
                  <div className="pt-6 border-t border-dashed border-[#DCD3C1]">
                    <h4 className="font-serif font-black text-base text-[#8B4513] dark:text-[#E99F5E] mb-3">
                      {selectedLanguage === "kn" ? "ಮೂಲ ಶ್ರುತಿ ಉಲ್ಲೇಖಗಳು (ಪ್ರಮಾಣ ಗ್ರಂಥಾಲಯ)" : "Original Shruti References (Canonical References)"}
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {SCRIPTURAL_LIBRARY.map((item, index) => (
                        <div 
                          key={index} 
                          className={`p-4 rounded-xl border text-left flex flex-col justify-between transition-colors ${isDarkMode ? "bg-[#201815] border-[#403126]" : "bg-white border-[#E8E0CE]"}`}
                        >
                          <div>
                            <span className="text-[8px] uppercase font-bold tracking-widest text-[#8B4513] bg-[#FAF8F4]/90 dark:bg-amber-950/30 px-2 py-0.5 rounded-full inline-block mb-2">
                              {item.category}
                            </span>
                            <h5 className="font-serif font-bold text-xs text-crimson-primary mb-1">
                              {selectedLanguage === "kn" ? item.titleKn : item.titleEn}
                            </h5>
                            <p className="text-[11px] opacity-80 leading-relaxed">
                              {selectedLanguage === "kn" ? item.briefKn : item.briefEn}
                            </p>
                          </div>
                          <div className="mt-3 pt-2 border-t border-dashed border-slate-100 dark:border-slate-800 text-[9px] font-mono opacity-70 text-right">
                            Source: {item.reference}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {activeCategory === "faq" && (
                <div className="space-y-6">
                  <div className="text-center py-6 border-b border-dashed border-[#DCD3C1]">
                    <h3 className="font-serif text-2xl font-bold text-[#8B4513] dark:text-[#E99F5E]">
                      {selectedLanguage === "kn" ? "ಸಾಮಾನ್ಯ ಧರ್ಮ ಜಿಜ್ಞಾಸೆಗಳು ಹಾಗೂ ವಿವರಣೆಗಳು" : "Frequently Asked Scholarly Questions"}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {FAQS.map((faq, index) => (
                      <div 
                        key={index} 
                        className={`p-5 rounded-2xl border text-left transition-colors ${isDarkMode ? "bg-[#201815] border-[#403128]" : "bg-[#FAF8F5] border-[#E5DFD3]"}`}
                      >
                        <h4 className="font-serif font-black text-sm md:text-base text-[#8B0000] dark:text-[#E85D44] flex items-center gap-2 mb-2">
                          <HelpCircle className="w-5 h-5 shrink-0" />
                          Q: {selectedLanguage === "kn" ? faq.qKn : faq.qEn}
                        </h4>
                        <p className={`pl-7 font-sans leading-relaxed opacity-95 ${textMultiplierClass()}`}>
                          {selectedLanguage === "kn" ? faq.aKn : faq.aEn}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeCategory === "priestPOV" && (
                <div className="space-y-6 text-left animate-fade-in">
                  
                  {/* Research & Guidance Tribute Banner */}
                  <div className={`p-5 rounded-2xl border-2 border-amber-600/30 bg-amber-500/10 dark:bg-amber-950/10 flex flex-col md:flex-row gap-4 items-center justify-between`}>
                    <div className="space-y-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">🎓</span>
                        <h4 className="font-serif font-black text-amber-955 dark:text-amber-300 text-sm md:text-base">
                          {selectedLanguage === "kn" ? "ಧರ್ಮಶಾಸ್ತ್ರ ಸಂಶೋಧನ ಸಹಯೋಗ" : "Shastric Research Collaboration"}
                        </h4>
                      </div>
                      <p className="text-xs opacity-90 leading-relaxed font-serif max-w-2xl text-[#5C4F44] dark:text-[#DFD0BE]">
                        {selectedLanguage === "kn" 
                          ? `ಈ ಧರ್ಮ ಗ್ರಂಥ ಮತ್ತು ಪುರೋಹಿತ ನಿತ್ಯಕರ್ಮ ಸಂಗ್ರಹವನ್ನು ${RESEARCH_CREDIT.researcherKn} ಅವರ ದಶಕಗಳ ಪೌರೋಹಿತ್ಯ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ಜ್ಞಾನದ ಮೇರೆಗೆ ರಚಿಸಲಾಗಿದೆ. ಸಂಸ್ಕಾರಗಳು, ಶ್ಲೋಕ ಸಂಸ್ಕಾರಗಳ ನೈಜ ಅರ್ಥ ತಿಳಿಯಲು ನೀವು ಅವರನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.`
                          : `This sacred digital manual and liturgical priest repository was established under direct research and guidance of ${RESEARCH_CREDIT.researcherEn}. Contact for clarifications on rituals.`}
                      </p>
                    </div>
                    
                    <div className="shrink-0 p-3 bg-white dark:bg-black/30 border border-amber-600/20 rounded-xl text-center md:text-right space-y-1 shadow-sm">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 block font-sans">
                        {selectedLanguage === "kn" ? "ಸಂಪರ್ಕ ದೂರವಾಣಿ" : "Contact Phone"}
                      </span>
                      <a 
                        href={`tel:${RESEARCH_CREDIT.contact}`}
                        className="text-sm md:text-base font-bold font-mono tracking-wider text-[#8B0000] dark:text-amber-400 hover:underline block"
                      >
                        +91 {RESEARCH_CREDIT.contact}
                      </a>
                      <span className="text-[9px] block text-slate-500 dark:text-slate-400 font-medium font-sans">
                        {RESEARCH_CREDIT.researcherEn}
                      </span>
                    </div>
                  </div>

                  {/* Header Title with Gilded/Amber vibes */}
                  <div className="text-center py-4 border-b border-dashed border-[#DCD3C1]">
                    <h3 className="font-serif text-2xl font-black text-[#8B4513] dark:text-[#E99F5E] flex items-center justify-center gap-2">
                      <span>📿</span>
                      <span>
                        {selectedLanguage === "kn" ? "ಪುರೋಹಿತ ಸಕ್ರಿಯ ಕರ್ಮ ವೇದಿಕೆ (Pujari POV)" : "Purohits' Active Ceremony Helper (Priest POV)"}
                      </span>
                    </h3>
                    <p className="text-xs opacity-80 mt-1 max-w-xl mx-auto font-serif text-[#5C4F44] dark:text-[#DFD0BE]">
                      {selectedLanguage === "kn" 
                        ? "ಧರ್ಮಶಾಸ್ತ್ರ ಸಂಶೋಧನೆಯ ಆಧಾರದಲ್ಲಿ ಪೂಜಾ ಸ್ಥಳದಲ್ಲಿ ತ್ವರಿತ ಉಪಯೋಗಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾದ ಹಂತ-ಹಂತದ ಕೈಪಿಡಿ, ಧರಣಿ ಮಂತ್ರಗಳು ಹಾಗು ನೋટ્સ."
                        : "High-recall terminal designed for on-site utility. Step-by-step progress tracking, larger Sanskrit displays, and search filters."}
                    </p>
                  </div>

                  {/* PUJARI CEREMONY & MUHURTHA LEDGER BOARD (DATA MARKING FOR PRIESTS) */}
                  <div className={`p-5 rounded-2xl border-2 ${isDarkMode ? "bg-[#251D19] border-amber-900/40" : "bg-amber-50/30 border-amber-600/20"} space-y-4 text-left shadow-sm`}>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-amber-800/20">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">📓</span>
                        <div>
                          <h4 className="font-serif font-black text-amber-950 dark:text-amber-350 text-sm md:text-base">
                            {selectedLanguage === "kn" ? "ಯಜಮಾನ ಮಹೂರ್ತ ವಹಿ-ಖಾತೆ (Ceremony Bookings Ledger)" : "Yajamana Ritual & Muhurtha Ledger"}
                          </h4>
                          <p className="text-[10px] opacity-85 font-serif text-slate-500 dark:text-amber-400">
                            {selectedLanguage === "kn" ? "ಪೂಜಾ ಪಟ್ಟಿ, ಪರಿಕರ ಸಂಗ್ರಹ ಹಾಗು ದಕ್ಷಿಣೆ ದಾಖಲಿಸುವ ಸಕ್ರಿಯ ಪುರೋಹಿತ ಲೇಖನಿ." : "Track client lineages, auspicious timings, materials readiness, and dakshina."}
                          </p>
                        </div>
                      </div>
                      
                      {/* Notifications permission quick enable block */}
                      <button
                        type="button"
                        onClick={requestNotificationPermission}
                        className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg transition-all flex items-center gap-1.5 border border-dashed hover:scale-[1.02] cursor-pointer ${
                          notificationPermission === "granted"
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35"
                            : "bg-amber-500/10 text-[#8B4513] dark:text-amber-400 border-amber-600/30 animate-pulse"
                        }`}
                      >
                        <Bell className={`w-3 h-3 ${notificationPermission === "granted" ? "" : "animate-bounce"}`} />
                        {notificationPermission === "granted" 
                          ? (selectedLanguage === "kn" ? "ಅಲರ್ಟ್ ಸಕ್ರಿಯ" : "ALERTS LIVE") 
                          : (selectedLanguage === "kn" ? "ನೋಟಿಫಿಕೇಶನ್‌ ಸಕ್ರಿಯಗೊಳಿಸಿ" : "ENABLE NOTIFICATIONS")
                        }
                      </button>
                    </div>

                    {/* Bookings List Cards representation */}
                    <div className="space-y-3">
                      {priestBookings.length === 0 ? (
                        <div className="text-center py-6 border border-dashed border-amber-500/20 rounded-xl opacity-80">
                          <p className="text-xs font-serif text-slate-500">
                            {selectedLanguage === "kn" ? "ಯಾವುದೇ ಸಕ್ರಿಯ ಯಜಮಾನ ದಾಖಲಾತಿಗಳು ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ." : "No active ritual bookings recorded."}
                          </p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {priestBookings.map((bk) => (
                            <div 
                              key={bk.id} 
                              className={`p-4 rounded-xl border transition-all ${
                                isDarkMode 
                                  ? "bg-[#1E1714] border-amber-955/40" 
                                  : "bg-white border-amber-500/10"
                              } shadow-sm space-y-3`}
                            >
                              {/* Header metrics */}
                              <div className="flex justify-between items-start gap-2 border-b border-amber-500/10 pb-1.5">
                                <div className="text-left">
                                  <span className="text-[9px] font-mono font-extrabold uppercase bg-amber-100 dark:bg-amber-950/45 text-amber-900 dark:text-amber-300 px-1.5 py-0.5 rounded">
                                    {bk.ritualType}
                                  </span>
                                  <h5 className="font-serif font-black text-xs md:text-sm text-slate-900 dark:text-amber-100 mt-1 flex items-center gap-1.5">
                                    <User className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                                    {bk.yajamanaName}
                                  </h5>
                                </div>
                                <div className="text-right flex flex-col items-end gap-1 select-none shrink-0 border-0 p-0">
                                  {/* Delete booking */}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (confirm(selectedLanguage === "kn" ? "ಖಚಿತವಾಗಿ ಮಾಹಿತಿ ಅಳಿಸಬೇಕೇ?" : "Are you sure you want to delete this booking?")) {
                                        setPriestBookings(prev => prev.filter(b => b.id !== bk.id));
                                        handleAcousticBell();
                                      }
                                    }}
                                    className="p-1 hover:bg-rose-500/10 text-rose-500 hover:text-rose-700 transition-colors rounded-md shrink-0 cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>

                              {/* Details stack */}
                              <div className="grid grid-cols-2 gap-2 text-[11px] font-serif text-slate-700 dark:text-slate-300 leading-relaxed text-left">
                                <div>
                                  <strong>📞 {selectedLanguage === "kn" ? "ಸಂಪರ್ಕ:" : "Phone:"}</strong>{" "}
                                  <span className="font-mono">{bk.yajamanaPhone || "None"}</span>
                                </div>
                                <div>
                                  <strong>📿 {selectedLanguage === "kn" ? "ಗೋತ್ರ:" : "Gotra:"}</strong>{" "}
                                  <span>{bk.gotra || "None"}</span>
                                </div>
                                {bk.ancestorName && (
                                  <div className="col-span-2">
                                    <strong>🔱 {selectedLanguage === "kn" ? "ಸಂಕಲ್ಪ/ಕರ್ತೃ:" : "Subject/Ancestor:"}</strong>{" "}
                                    <span>{bk.ancestorName}</span>
                                  </div>
                                )}
                                <div>
                                  <strong>📅 {selectedLanguage === "kn" ? "ದಿನಾಂಕ:" : "Date:"}</strong>{" "}
                                  <span className="font-mono text-amber-900 dark:text-amber-400 font-bold">{bk.dateString}</span>
                                </div>
                                <div>
                                  <strong>⏰ {selectedLanguage === "kn" ? "ಮಹೂರ್ತ ಕಾಲ:" : "Muhurtha Time:"}</strong>{" "}
                                  <span className="font-mono text-amber-900 dark:text-amber-400 font-bold">{bk.timeString}</span>
                                </div>
                                {bk.dakshinaAmount && (
                                  <div className="col-span-2 flex items-center gap-1 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 mt-1">
                                    <Coins className="w-3.5 h-3.5" />
                                    <span>{selectedLanguage === "kn" ? "ನಿಶ್ಚಿತ ದಕ್ಷಿಣೆ:" : "Dakshina Promised:"}</span>
                                    <span>₹{bk.dakshinaAmount}</span>
                                  </div>
                                )}
                              </div>

                              {/* Notes */}
                              {bk.notes && (
                                <p className="text-[10px] italic leading-normal border-l-2 border-amber-600/30 pl-2 text-slate-500 dark:text-slate-400 text-left">
                                  "{bk.notes}"
                                </p>
                              )}

                              {/* MARKINGS: PREPARATION AND STATUS */}
                              <div className="pt-2 border-t border-dashed border-amber-500/10 flex flex-wrap items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPriestBookings(prev => prev.map(b => b.id === bk.id ? { ...b, materialsComplete: !b.materialsComplete } : b));
                                    handleAcousticBell();
                                  }}
                                  className={`px-2 py-1 rounded-md text-[10px] font-sans font-extrabold flex items-center gap-1 cursor-pointer transition-colors ${
                                    bk.materialsComplete
                                      ? "bg-green-500/15 text-green-700 dark:text-green-300 border border-green-500/20"
                                      : "bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/15"
                                  }`}
                                >
                                  {bk.materialsComplete ? "✓ " + (selectedLanguage === "kn" ? "ಪೂಜಾ ಪರಿಕರ ಸಿದ್ಧ" : "Materials Ready") : "✗ " + (selectedLanguage === "kn" ? "ಪರಿಕರಗಳು ಅಸಜ್ಜಿತ" : "Materials Pending")}
                                </button>

                                {/* Dropdown choice for Service Status */}
                                <div className="flex items-center gap-1.5">
                                  <span className="text-[9px] uppercase font-mono font-bold opacity-80">{selectedLanguage === "kn" ? "ಸ್ಥಿತಿ:" : "Status:"}</span>
                                  <select
                                    value={bk.status}
                                    onChange={(e) => {
                                      const newStatus = e.target.value as any;
                                      setPriestBookings(prev => prev.map(b => b.id === bk.id ? { ...b, status: newStatus } : b));
                                      handleAcousticBell();
                                      
                                      // Trigger customized alarm status update
                                      if (newStatus === "Ritual Done" || newStatus === "Dakshina Received") {
                                        setReminderNotification(
                                          selectedLanguage === "kn" 
                                            ? `ವಿಧಿ ಮುಕ್ತಾಯ ಯಶಸ್ವಿ! ಯಜಮಾನ ${bk.yajamanaName} ಅವರ ದಾಖಲೆಗೆ "${newStatus}" ಮಾರ್ಕಿಂಗ್ ಮಾಡಲಾಗಿದೆ.` 
                                            : `Status marked: "${newStatus}" for Yajamana ${bk.yajamanaName}. Excellent ceremony upkeep.`
                                        );
                                        
                                        // Browser Alert Push
                                        if (typeof window !== "undefined" && "Notification" in window && Notification.permission === "granted") {
                                          new Notification("Brahmana Samskara Ledger", {
                                            body: `Marked: "${newStatus}" for ceremony hosted by ${bk.yajamanaName}.`,
                                            icon: "https://img.icons8.com/color/192/000000/temple.png"
                                          });
                                        }
                                      }
                                    }}
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-sans font-bold border outline-none cursor-pointer bg-white dark:bg-[#201815] ${
                                      bk.status === "Scheduled" ? "text-blue-600 border-blue-400/30" :
                                      bk.status === "Materials Packed" ? "text-amber-600 border-amber-400/30" :
                                      bk.status === "Ritual Done" ? "text-emerald-600 border-emerald-400/30" :
                                      "text-purple-600 border-purple-400/30"
                                    }`}
                                  >
                                    <option value="Scheduled">{selectedLanguage === "kn" ? "ನಿಗದಿಯಾಗಿದೆ" : "Scheduled"}</option>
                                    <option value="Materials Packed">{selectedLanguage === "kn" ? "ಪರಿಕರ ಸಿದ್ಧತೆ" : "Materials Packed"}</option>
                                    <option value="Ritual Done">{selectedLanguage === "kn" ? "ವಿಧಿ ನೆರವೇರಿದೆ" : "Ritual Done"}</option>
                                    <option value="Dakshina Received">{selectedLanguage === "kn" ? "ದಕ್ಷಿಣೆ ಸ್ವೀಕೃತ" : "Dakshina Received"}</option>
                                  </select>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Button trigger form fold */}
                    <div className="pt-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-t border-dashed border-amber-500/10">
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingBooking(!isAddingBooking);
                          handleAcousticBell();
                        }}
                        className="px-3 py-1.5 rounded-xl bg-amber-700 text-white font-serif text-xs font-bold hover:bg-amber-800 transition-colors shadow flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {isAddingBooking 
                          ? (selectedLanguage === "kn" ? "ದಾಖಲಾತಿ ಮುಚ್ಚು" : "Cancel Registry") 
                          : (selectedLanguage === "kn" ? "ಹೊಸ ವಿಧಿ ದಾಖಲಿಸಿ" : "Add Ritual Booking Ledger")
                        }
                      </button>

                      <span className="text-[10px] font-mono opacity-70">
                        {selectedLanguage === "kn" ? "* ಮುಕ್ತಾಯಗೊಂಡ ಮಹೂರ್ತಗಳು ಮತ್ತು ಶುಲ್ಕ ಪಟ್ಟಿಯು ಬ್ರೌಸರ್ ಸಂಗ್ರಹದಲ್ಲೇ ಶಾಶ್ವತವಾಗಿ ಭದ್ರವಾಗಿರುತ್ತದೆ." : "* Caches locally onto your custom device; strictly confidential."}
                      </span>
                    </div>

                    {/* COLLAPSED FORM TO ADD NEW CEREMONY BOOKING */}
                    {isAddingBooking && (
                      <div
                        className={`p-4 rounded-xl border ${
                          isDarkMode ? "bg-black/30 border-amber-900/40" : "bg-white border-amber-500/10"
                        } space-y-3 mt-3`}
                      >
                        <h5 className="font-serif font-black text-xs md:text-sm text-amber-955 dark:text-amber-300">
                          {selectedLanguage === "kn" ? "ಹೊಸ ಪೂಜೆ / ಸಪಿಂಡೀಕರಣ ಮುಕ್ತಾಯ ಮಹೂರ್ತ ದಾಖಲಿಸಿ" : "Register Auspicious Yajamana Rite Booking"}
                        </h5>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ಯಜಮಾನನ ಹೆಸರು (Client Name):" : "Yajamana Name:"}
                            </label>
                            <input 
                              type="text"
                              value={bookingName}
                              onChange={(e) => setBookingName(e.target.value)}
                              placeholder={selectedLanguage === "kn" ? "ಉದಾ: ಸೋಮನಾಥ್ ಶಾಸ್ತ್ರಿ" : "e.g. Somasundara Bhat"}
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white" : "border-slate-200 text-slate-800"}`}
                              required
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ದೂರವಾಣಿ ಸಂಖ್ಯೆ (Ph. Number):" : "Phone Number:"}
                            </label>
                            <input 
                              type="tel"
                              value={bookingPhone}
                              onChange={(e) => setBookingPhone(e.target.value)}
                              placeholder="e.g. +91 98450 XXXXX"
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white" : "border-slate-200 text-slate-800"}`}
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ಕುಟುಂಬದ ಗೋತ್ರ (Gotra):" : "Family Gotra:"}
                            </label>
                            <input 
                              type="text"
                              value={bookingGotra}
                              onChange={(e) => setBookingGotra(e.target.value)}
                              placeholder="e.g. Bharadwaja / Kashyapa"
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white" : "border-slate-200 text-slate-800"}`}
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ಸಂಕಲ್ಪ ನಿಶ್ಚಿತ ಕರ್ತೃ/ಪಿತೃ:" : "Subjects (Subject Deceased/Karta):"}
                            </label>
                            <input 
                              type="text"
                              value={bookingDeceasedName}
                              onChange={(e) => setBookingDeceasedName(e.target.value)}
                              placeholder={selectedLanguage === "kn" ? "ಉದಾ: ದಿವಂಗತ ಈಶ್ವರ ಭಟ್" : "e.g. Late Shridhar Bhat"}
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white" : "border-slate-200 text-slate-800"}`}
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ಕರ್ಮದ ವಿಧ (Ceremony Type):" : "Ritual Type:"}
                            </label>
                            <select 
                              value={bookingRitual}
                              onChange={(e) => setBookingRitual(e.target.value)}
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white bg-[#221712]" : "border-slate-200 text-slate-850 bg-white"}`}
                            >
                              <option value="Varshika Shraddha (ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ)">Varshika Shraddha (ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ)</option>
                              <option value="Antyeshti Samskara (ಪರಲೋಕ ಕ್ರಿಯೆ)">Antyeshti Samskara (ಪರಲೋಕ ಕ್ರಿಯೆ/ದಹನ)</option>
                              <option value="Sapindikarana (ಸಪಿಂಡೀಕರಣ)">Sapindikarana (ಸಪಿಂಡೀಕರಣ)</option>
                              <option value="Upanayana Samskara (ಉಪನಯನ)">Upanayana Samskara (ಉಪನಯನ)</option>
                              <option value="Udaka Shanti & Puja (ಉದಕಶಾಂತಿ ಪೂರ್ವಕ ಹೋಮ)">Udaka Shanti & Puja (ಉದಕಶಾಂತಿ ಪೂರ್ವಕ ಹೋಮ)</option>
                              <option value="Other Grahayajnam / rituals">Other Grahayajnam / rituals</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ನಿರೀಕ್ಷಿತ ದಕ್ಷಿಣೆ (Promised Dakshina):" : "Estimated Dakshina (₹):"}
                            </label>
                            <input 
                              type="number"
                              value={bookingDakshina}
                              onChange={(e) => setBookingDakshina(e.target.value)}
                              placeholder="5000"
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white" : "border-slate-200 text-slate-800"}`}
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ಪೂಜೆ ತಾರೀಖು (Ritual Date):" : "Date of Ceremony:"}
                            </label>
                            <input 
                              type="date"
                              value={bookingDate}
                              onChange={(e) => setBookingDate(e.target.value)}
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white bg-[#221712]" : "border-slate-200 text-slate-800 bg-white"}`}
                              required
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                              {selectedLanguage === "kn" ? "ಮಹೂತ ಸಮಯ (Muhurtha Time):" : "Muhurtha Time:"}
                            </label>
                            <input 
                              type="time"
                              value={bookingTime}
                              onChange={(e) => setBookingTime(e.target.value)}
                              className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white bg-[#221712]" : "border-slate-200 text-slate-800 bg-white"}`}
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-1 text-left">
                          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                            {selectedLanguage === "kn" ? "ಡೈರಿ ಟಿಪ್ಪಣಿಗಳು (Materials, notes, etc.):" : "Required Materials / Personal Notes:"}
                          </label>
                          <textarea 
                            value={bookingNotesStr}
                            onChange={(e) => setBookingNotesStr(e.target.value)}
                            placeholder={selectedLanguage === "kn" ? "ದೇವಸ್ಥಾನದ ಜಾಗ ಹಾಗೂ ನದಿ ದಡ ಪೂಜೆ ಸಾಮಗ್ರಿಗಳು..." : "Requires extra black seeds, raw sesame oil, deep white sand blankets..."}
                            rows={2}
                            className={`w-full text-xs font-sans p-2 rounded-lg bg-transparent border ${isDarkMode ? "border-amber-900/35 text-white" : "border-slate-200 text-slate-800"}`}
                          />
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              if (!bookingName || !bookingDate || !bookingTime) {
                                alert(selectedLanguage === "kn" ? "ದಯವಿಟ್ಟು ದಕ್ಷಿಣೆ ದಿನಾಂಕ ಮತ್ತು ಹೆಸರು ದಾಖಲಿಸಿ." : "Please provide Yajamana Name, Date and precise Muhurtha.");
                                return;
                              }
                              const newBk: PriestBooking = {
                                id: "bk-" + Date.now(),
                                yajamanaName: bookingName,
                                yajamanaPhone: bookingPhone,
                                gotra: bookingGotra,
                                ancestorName: bookingDeceasedName,
                                ritualType: bookingRitual,
                                dateString: bookingDate,
                                timeString: bookingTime,
                                notes: bookingNotesStr,
                                dakshinaAmount: bookingDakshina,
                                materialsComplete: false,
                                status: "Scheduled",
                                createdAt: Date.now()
                              };
                              setPriestBookings([newBk, ...priestBookings]);
                              setIsAddingBooking(false);
                              
                              // reset-states
                              setBookingName("Bhim Bhat");
                              setBookingPhone("9123456780");
                              setBookingGotra("Gouthama");
                              setBookingDeceasedName("Shridhar Bhat");
                              setBookingDate("2026-05-27");
                              setBookingTime("08:00");
                              setBookingNotesStr("");
                              setBookingDakshina("5000");
                              handleAcousticBell();

                              setReminderNotification(
                                selectedLanguage === "kn"
                                  ? `ಯಶಸ್ವಿಯಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ! ${newBk.yajamanaName} ರವರ ${newBk.ritualType} ದಿನಾಂಕ ${newBk.dateString} ರಂದು ನಿಗದಿಯಾಗಿದೆ.`
                                  : `Success! Added booking for Yajamana ${newBk.yajamanaName} scheduling (${newBk.ritualType}) on ${newBk.dateString}.`
                              );
                            }}
                            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-serif text-xs font-bold rounded-xl transition-colors shadow cursor-pointer"
                          >
                            {selectedLanguage === "kn" ? "ವಹಿ-ಪತ್ರಕ್ಕೆ ಸೇರಿಸಿ ✍️" : "Record in Ledger ✍️"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* HIGH-RECALL PRIEST SEARCH ENGINE */}
                  <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-[#1E1714] border-[#443329]" : "bg-[#FAF8F5] border-[#EADFCB]"} space-y-3`}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 font-serif text-left">
                      {selectedLanguage === "kn" ? "ಅತಿ-ತ್ವರಿತ ಶಾಸ್ತ್ರೀಯ ಶೋಧನೆ (ಕ್ರಿಯಾ ಹಂತ ಮತ್ತು ಮಂತ್ರಗಳು):" : "On-Site Quick-Recall Shastric Search (Checklists & Chants):"}
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-2 text-[#8B4513] select-none">🔍</span>
                      <input
                        id="priest-subset-search"
                        type="text"
                        value={priestSearchQuery}
                        onChange={(e) => setPriestSearchQuery(e.target.value)}
                        placeholder={selectedLanguage === "kn" ? "ಮಂತ್ರದ ಶೀರ್ಷಿಕೆಯನ್ನು ಅಥವಾ ಸಂಸ್ಕೃತ ಪದವನ್ನು ಹುಡುಕಿ... (ಉದಾ: ಸಂಕಲ್ಪ, ಅಗ್ನಿ)" : "Search mantras, actions, or Sanskrit words... (e.g. Sankalpa, Agni)"}
                        className={`w-full bg-white dark:bg-[#1C1512] border ${isDarkMode ? "border-[#4A392F]" : "border-[#DCD3C1]"} rounded-xl py-2 pl-9 pr-8 text-xs md:text-sm outline-none font-sans focus:border-[#8B0000] dark:focus:border-amber-400 transition-colors text-slate-800 dark:text-white`}
                      />
                      {priestSearchQuery && (
                        <button 
                          onClick={() => setPriestSearchQuery("")}
                          className="absolute right-3 top-2 text-xs font-bold text-[#8B0000] dark:text-amber-400 hover:underline cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <p className="text-[10px] opacity-75 font-serif italic text-left">
                      {selectedLanguage === "kn" 
                        ? "* ಇದು ಎಲ್ಲಾ ೧೩ ದಿನಗಳ ಕರ್ಮಕಾಂಡದ ಮಂತ್ರಗಳು, ಹಂತಗಳು ಮತ್ತು ಸ್ತೋತ್ರಮಾಲಾ ಖಂಡವನ್ನು ತ್ವರಿತವಾಗಿ ಶೋಧಿಸುತ್ತದೆ."
                        : "* Instantly parses all ritual checklists, chants, specialized priest notes, plus the entire Stotramala."}
                    </p>
                  </div>

                  {/* CONDITIONAL RENDER: SEARCH RESULTS OR ACTIVE DAY */}
                  {priestSearchQuery.trim() !== "" ? (
                    // SEARCH RESULTS VIEW
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif font-bold text-sm uppercase text-amber-900 dark:text-amber-400 text-left">
                          {selectedLanguage === "kn" ? `"${priestSearchQuery}" ಪದಕ್ಕೆ ಹುಡುಕಾಟದ ಫಲಿತಾಂಶಗಳು:` : `Search Results for "${priestSearchQuery}"`}
                        </h4>
                        <button 
                          onClick={() => setPriestSearchQuery("")}
                          className="text-xs text-[#8B0000] dark:text-amber-400 hover:underline font-bold cursor-pointer"
                        >
                          {selectedLanguage === "kn" ? "ಕಾಂಡಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "Back to Day-wise"}
                        </button>
                      </div>

                      {(() => {
                        const searchQueryLower = priestSearchQuery.toLowerCase().trim();
                        
                        // Search in EBOOK_TOPICS (priestSteps and priestMantras)
                        const topicMatches: any[] = [];
                        EBOOK_TOPICS.forEach((topic) => {
                          if (!topic.priestStepsKn && !topic.priestMantras) return;
                          
                          let hasMatch = false;
                          const matchedSteps: string[] = [];
                          const matchedMantras: any[] = [];
                          
                          const title = (selectedLanguage === "kn" ? topic.titleKn : topic.titleEn).toLowerCase();
                          if (title.includes(searchQueryLower)) {
                            hasMatch = true;
                          }

                          const steps = selectedLanguage === "kn" ? (topic.priestStepsKn || []) : (topic.priestStepsEn || topic.priestStepsKn || []);
                          steps.forEach((step) => {
                            if (step.toLowerCase().includes(searchQueryLower)) {
                              matchedSteps.push(step);
                              hasMatch = true;
                            }
                          });

                          (topic.priestMantras || []).forEach((mantra) => {
                            if (
                              mantra.titleKn.toLowerCase().includes(searchQueryLower) ||
                              mantra.titleEn.toLowerCase().includes(searchQueryLower) ||
                              mantra.sanskrit.toLowerCase().includes(searchQueryLower) ||
                              mantra.transliteration.toLowerCase().includes(searchQueryLower) ||
                              mantra.actionKn.toLowerCase().includes(searchQueryLower) ||
                              mantra.actionEn.toLowerCase().includes(searchQueryLower)
                            ) {
                              matchedMantras.push(mantra);
                              hasMatch = true;
                            }
                          });

                          if (hasMatch) {
                            topicMatches.push({
                              type: "topic",
                              topic,
                              matchedSteps,
                              matchedMantras
                            });
                          }
                        });

                        // Search in STOTRAMALA_REPOSITORY
                        const stotraMatches = STOTRAMALA_REPOSITORY.filter((stotra) => {
                          return (
                            stotra.titleKn.toLowerCase().includes(searchQueryLower) ||
                            stotra.titleEn.toLowerCase().includes(searchQueryLower) ||
                            stotra.sanskrit.toLowerCase().includes(searchQueryLower) ||
                            stotra.transliteration.toLowerCase().includes(searchQueryLower) ||
                            stotra.meaningKn.toLowerCase().includes(searchQueryLower) ||
                            stotra.meaningEn.toLowerCase().includes(searchQueryLower) ||
                            (stotra.priestNoteKn && stotra.priestNoteKn.toLowerCase().includes(searchQueryLower)) ||
                            (stotra.priestNoteEn && stotra.priestNoteEn.toLowerCase().includes(searchQueryLower))
                          );
                        }).map(stotra => ({
                          type: "stotra",
                          stotra
                        }));

                        const totalMatchesCount = topicMatches.length + stotraMatches.length;

                        if (totalMatchesCount === 0) {
                          return (
                            <div className="text-center py-12 border-2 border-dashed border-[#DCD3C1] rounded-2xl opacity-80">
                              <p className="text-sm font-serif">
                                {selectedLanguage === "kn" ? "ಯಾವುದೇ ಶಾಸ್ತ್ರೀಯ ವಿಷಯಗಳು ಅಥವಾ ಪೂಜಾರಿ ಟಿಪ್ಪಣಿಗಳು ಸಿಗಲಿಲ್ಲ." : "No matching liturgical components found."}
                              </p>
                              <p className="text-xs mt-1 text-slate-500">
                                {selectedLanguage === "kn" ? "ಬೇರೆ ಕೀರ್ತಿ ಪದ ಬಳಸಿ ಹುಡುಕಿ." : "Try querying terms like 'Sankalpa', 'Kumbha', 'Bhasma', 'Pinda'."}
                              </p>
                            </div>
                          );
                        }

                        return (
                          <div className="space-y-4">
                            {/* Render Topic matches */}
                            {topicMatches.map((match, mIdx) => {
                              const t = match.topic;
                              const isDayText = t.day ? `Day ${t.day}` : "Concept";
                              return (
                                <div key={`topic-match-${mIdx}`} className={`p-4 rounded-xl border border-amber-600/20 bg-[#FAF7F0]/20 dark:bg-amber-950/5 space-y-3`}>
                                  <div className="flex justify-between items-center border-b border-amber-500/15 pb-2">
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-mono">
                                      {isDayText} • {selectedLanguage === "kn" ? "ಮಂತ್ರ ಸರಣಿ" : "Liturgy Guide"}
                                    </span>
                                    <h5 className="font-serif font-black text-sm text-amber-955 dark:text-amber-200">
                                      {selectedLanguage === "kn" ? t.titleKn : t.titleEn}
                                    </h5>
                                  </div>

                                  {/* Matched Steps */}
                                  {match.matchedSteps.length > 0 && (
                                    <div className="space-y-1 text-left">
                                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#8B4513] dark:text-amber-400 block">
                                        Matched Ceremony Steps:
                                      </span>
                                      {match.matchedSteps.map((step: string, sIdx: number) => (
                                        <p key={sIdx} className="text-xs pl-2 border-l-2 border-amber-500/50 italic opacity-95 text-slate-700 dark:text-slate-300">
                                          "{step}"
                                        </p>
                                      ))}
                                    </div>
                                  )}

                                  {/* Matched Mantras */}
                                  {match.matchedMantras.length > 0 && (
                                    <div className="space-y-3 pt-2">
                                      {match.matchedMantras.map((mantra: any, mantraIdx: number) => (
                                        <div key={mantraIdx} className="p-3 rounded-lg bg-white dark:bg-[#1C1613] border border-amber-500/10 space-y-2 text-left">
                                          <div className="flex justify-between items-center bg-[#FAF8F5] dark:bg-black/30 px-2.5 py-1 rounded">
                                            <strong className="text-xs font-serif text-amber-950 dark:text-amber-300">
                                              {selectedLanguage === "kn" ? mantra.titleKn : mantra.titleEn}
                                            </strong>
                                            <button 
                                              onClick={() => {
                                                navigator.clipboard.writeText(mantra.sanskrit);
                                                setCopiedStotraId(`search-m-${mIdx}-${mantraIdx}`);
                                                setTimeout(() => setCopiedStotraId(null), 2000);
                                                handleAcousticBell();
                                              }}
                                              className="text-[9px] font-mono tracking-wider font-bold text-amber-800 dark:text-amber-400 hover:underline px-2 py-0.5 rounded border border-amber-600/20 bg-white dark:bg-[#251B16] cursor-pointer"
                                            >
                                              {copiedStotraId === `search-m-${mIdx}-${mantraIdx}` ? "✓ COPIED" : "COPY CHANT"}
                                            </button>
                                          </div>
                                          <p className="text-base text-center font-serif text-slate-900 dark:text-white leading-relaxed antialiased font-semibold whitespace-pre-line" style={{ fontSize: `${stotraFontSize}px` }}>
                                            {mantra.sanskrit}
                                          </p>
                                          <p className="text-[10px] opacity-80 font-mono tracking-wide text-slate-500 dark:text-slate-400">
                                            Phonetics: {mantra.transliteration}
                                          </p>
                                          <div className="text-[11px] p-2 rounded bg-rose-50/50 dark:bg-rose-950/20 border-l-3 border-rose-700 text-rose-950 dark:text-rose-200 leading-relaxed font-sans">
                                            <strong>{selectedLanguage === "kn" ? "ಕರ್ತೃ ಕ್ರಿಯಾ ವಿಧಾನ:" : "Priest POV Directive:"} </strong>
                                            {selectedLanguage === "kn" ? mantra.actionKn : mantra.actionEn}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}

                            {/* Render Stotramala matches */}
                            {stotraMatches.map((match, mIdx) => {
                              const s = match.stotra;
                              return (
                                <div key={`stotra-match-${mIdx}`} className={`p-4 rounded-xl border border-amber-600/20 bg-rose-500/[0.01] space-y-3`}>
                                  <div className="flex justify-between items-center border-b border-rose-500/10 pb-2 text-left">
                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/40 text-rose-800 dark:text-rose-300 font-mono">
                                      Stotramala • {selectedLanguage === "kn" ? s.categoryKn : s.categoryEn}
                                    </span>
                                    <h5 className="font-serif font-black text-sm text-amber-955 dark:text-amber-200">
                                      {selectedLanguage === "kn" ? s.titleKn : s.titleEn}
                                    </h5>
                                  </div>

                                  <div className="p-3 rounded-lg bg-white dark:bg-[#1C1613] border border-amber-500/10 space-y-2 text-left">
                                    <div className="flex justify-between items-center bg-[#FAF8F5] dark:bg-black/30 px-2.5 py-1 rounded">
                                      <strong className="text-xs font-serif text-amber-950 dark:text-amber-300">
                                        {selectedLanguage === "kn" ? "ಮೂಲ ಮಂತ್ರ ವಾಚನ" : "Sanskrit Original Chanting"}
                                      </strong>
                                      <button 
                                        onClick={() => {
                                          navigator.clipboard.writeText(s.sanskrit);
                                          setCopiedStotraId(`search-s-${mIdx}`);
                                          setTimeout(() => setCopiedStotraId(null), 2000);
                                          handleAcousticBell();
                                        }}
                                        className="text-[9px] font-mono tracking-wider font-bold text-amber-800 dark:text-amber-400 hover:underline px-2 py-0.5 rounded border border-amber-600/20 bg-white dark:bg-[#251B16] cursor-pointer"
                                      >
                                        {copiedStotraId === `search-s-${mIdx}` ? "✓ COPIED" : "COPY CHANT"}
                                      </button>
                                    </div>
                                    <p className="text-base text-center font-serif text-slate-900 dark:text-white leading-relaxed antialiased font-semibold" style={{ fontSize: `${stotraFontSize}px` }}>
                                      {s.sanskrit}
                                    </p>
                                    <p className="text-[10px] opacity-80 font-mono tracking-wide text-slate-500 dark:text-slate-400">
                                      Phonetics: {s.transliteration}
                                    </p>
                                    <div className="text-[11px] p-2 rounded bg-[#FAF5ED] dark:bg-[#221A15] border-l-3 border-amber-700 text-amber-955 dark:text-amber-200 leading-relaxed font-sans">
                                      <strong>{selectedLanguage === "kn" ? "ಭಾವಾರ್ಥ ಮತ್ತು ಪುರೋಹಿತ ಸೂತ್ರ:" : "Meanings & Purohit Directive:"} </strong>
                                      <p className="mt-1 font-medium">{selectedLanguage === "kn" ? s.priestNoteKn : s.priestNoteEn}</p>
                                      <p className="mt-1 text-[10px] opacity-90 border-t border-dashed border-amber-500/10 pt-1">
                                        Meaning: {selectedLanguage === "kn" ? s.meaningKn : s.meaningEn}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })()}
                    </div>
                  ) : (
                    // STANDARD ACTIVE DAY VIEW (INTERACTIVE CHECKLISTS & TRACKERS)
                    <div className="space-y-6">
                      
                      {/* Interactive Horizontal Day Switcher */}
                      <div className="space-y-2 text-left">
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                          {selectedLanguage === "kn" ? "ಕರ್ಮಾಚರಣೆಯ ದಿನವನ್ನು ಆಯ್ಕೆ ಮಾಡಿ:" : "1. Select Ritual Day (Jump directly to instructions):"}
                        </label>
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                          {priestDays.map((pDay) => {
                            const isSelected = activePriestDay === pDay.day;
                            return (
                              <button
                                key={pDay.day}
                                id={`pDay-btn-${pDay.day}`}
                                onClick={() => {
                                  setActivePriestDay(pDay.day);
                                  handleAcousticBell();
                                }}
                                className={`px-3 py-2.5 rounded-xl text-center shrink-0 min-w-[90px] border transition-all cursor-pointer ${
                                  isSelected 
                                    ? "bg-[#8B0000] border-[#8B0000] text-white shadow font-bold scale-[1.02]"
                                    : `${isDarkMode ? "bg-[#251B17] border-[#423329]" : "bg-white border-[#EADFCB]"} text-slate-800 dark:text-[#C6B6A5] hover:bg-amber-50 dark:hover:bg-amber-950/20`
                                }`}
                              >
                                <span className="text-xs block lowercase md:uppercase tracking-wider font-mono font-bold">
                                  {selectedLanguage === "kn" ? pDay.labelKn : pDay.labelEn}
                                </span>
                                <span className="text-[9px] block opacity-90 mt-0.5 truncate max-w-[80px]">
                                  {selectedLanguage === "kn" ? pDay.descKn : pDay.descEn}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Day Topic Lookup */}
                      {(() => {
                        const priestTopic = EBOOK_TOPICS.find(t0 => t0.category === "daywise" && t0.day === activePriestDay) || EBOOK_TOPICS[0];
                        const stepsList = selectedLanguage === "kn" ? priestTopic.priestStepsKn : (priestTopic.priestStepsEn || priestTopic.priestStepsKn);
                        
                        // Checklist calculations
                        const totalSteps = stepsList?.length || 0;
                        const completedStepsCount = stepsList?.filter((_, idx) => completedPriestSteps[`${priestTopic.id}-step-${idx}`])?.length || 0;
                        const progressPercent = totalSteps > 0 ? Math.round((completedStepsCount / totalSteps) * 100) : 0;

                        return (
                          <div className="space-y-6">
                            
                            {/* Active Day Meta Card */}
                            <div className={`p-4 rounded-2xl border ${isDarkMode ? "bg-[#291F1A] border-[#554337]" : "bg-[#FAF7F0] border-[#E2D8C3]"} flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4`}>
                              <div className="text-left">
                                <span className="text-[10px] uppercase font-bold tracking-widest text-[#8B0000] dark:text-amber-400 bg-[#FAF8F5]/80 dark:bg-amber-950/30 px-2.5 py-0.5 rounded-full border border-amber-600/10">
                                  {selectedLanguage === "kn" ? "ಸಕ್ರಿಯ ಕರ್ಮ ಆಧಾರ" : "Live Ceremony Instructions"}
                                </span>
                                <h4 className="font-serif font-black text-lg text-amber-955 dark:text-amber-100 mt-1">
                                  {selectedLanguage === "kn" ? priestTopic.titleKn : priestTopic.titleEn}
                                </h4>
                              </div>
                              <div className="flex items-center gap-2 bg-white dark:bg-black/30 border border-amber-600/10 px-3 py-1.5 rounded-xl">
                                <span className="text-xs uppercase font-extrabold text-[#8B4513] dark:text-amber-400 tracking-wider font-mono text-[10px]">
                                  {selectedLanguage === "kn" ? "ಅಕ್ಷರ ಗಾತ್ರ:" : "Font Sizer:"}
                                </span>
                                <div className="flex gap-1.5 font-sans">
                                  <button onClick={() => setStotraFontSize(Math.max(14, stotraFontSize - 2))} className="w-6 h-6 bg-amber-100 dark:bg-amber-900/40 rounded flex items-center justify-center font-bold text-[10px] text-amber-800 dark:text-amber-200 cursor-pointer">A-</button>
                                  <span className="text-[11px] font-bold font-mono px-1 align-middle leading-6 text-[#8B4513] dark:text-[#E9D5C5]">{stotraFontSize}px</span>
                                  <button onClick={() => setStotraFontSize(Math.min(32, stotraFontSize + 2))} className="w-6 h-6 bg-amber-100 dark:bg-amber-900/40 rounded flex items-center justify-center font-bold text-[10px] text-amber-800 dark:text-amber-200 cursor-pointer">A+</button>
                                </div>
                              </div>
                            </div>

                            {/* Section A: LITURGICAL TRACKER CHECKLIST */}
                            {stepsList && (
                              <section className={`p-5 rounded-2xl border shadow-sm ${isDarkMode ? "bg-[#1F1714] border-[#44352B]" : "bg-white border-[#EADFCB]"} space-y-4`}>
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-dashed border-amber-500/20 pb-3">
                                  <div className="flex items-center gap-2">
                                    <span className="text-xl">📋</span>
                                    <div className="text-left">
                                      <h5 className="font-serif font-black text-sm text-[#8B4513] dark:text-amber-300">
                                        {selectedLanguage === "kn" ? "ಕರ್ಮಾನುಷ್ಠಾನ ಹಂತಗಳು ಹಾಗೂ ಸಕ್ರಿಯ ಟ್ರ್ಯಾಕರ್" : "Liturgical Steps & Real-Time Tracker"}
                                      </h5>
                                      <p className="text-[10px] text-slate-500 uppercase tracking-widest pl-0.5 font-sans">
                                        {selectedLanguage === "kn" ? "ಪೂಜಾ ಸ್ಥಳದಲ್ಲಿ ಮುಂದುವರಿಯುತ್ತಾ ಹಂತಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ" : "Mark steps completed on-site during ceremonies"}
                                      </p>
                                    </div>
                                  </div>

                                  {/* Progress Visual widget */}
                                  <div className="flex items-center gap-2 shrink-0">
                                    <div className="w-24 bg-gray-200 dark:bg-gray-800 h-2.5 rounded-full overflow-hidden">
                                      <div 
                                        className="bg-[#8B0000] dark:bg-[#FF8C00] h-full transition-all duration-500"
                                        style={{ width: `${progressPercent}%` }}
                                      />
                                    </div>
                                    <span className="text-xs font-mono font-bold text-amber-955 dark:text-amber-300">
                                      {progressPercent}%
                                    </span>
                                  </div>
                                </div>

                                {/* Checklist rows */}
                                <div className="grid grid-cols-1 gap-2">
                                  {stepsList.map((step, idx) => {
                                    const stepKey = `${priestTopic.id}-step-${idx}`;
                                    const isDone = completedPriestSteps[stepKey] || false;
                                    return (
                                      <div 
                                        key={idx}
                                        onClick={() => {
                                          setCompletedPriestSteps(prev => ({
                                            ...prev,
                                            [stepKey]: !isDone
                                          }));
                                          handleAcousticBell();
                                        }}
                                        className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer text-left ${
                                          isDone 
                                            ? "bg-green-500/10 border-green-500/30 line-through opacity-85" 
                                            : "bg-[#FAF9F5] dark:bg-[#251D18] border-amber-500/10 hover:border-amber-500/30 hover:scale-[1.002]"
                                        }`}
                                      >
                                        <div className="pt-0.5 shrink-0">
                                          <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                                            isDone 
                                              ? "bg-green-600 border-green-600 text-white" 
                                              : "border-amber-600/40 bg-white dark:bg-black/20"
                                          }`}>
                                            {isDone && <span className="text-[10px] font-bold">✓</span>}
                                          </div>
                                        </div>
                                        <div>
                                          <span className={`text-[10px] font-mono font-black text-amber-700 dark:text-amber-400 block mb-0.5 uppercase tracking-wide`}>
                                            Step {idx + 1}
                                          </span>
                                          <p className={`text-xs md:text-sm leading-relaxed ${isDarkMode ? "text-slate-300" : "text-slate-800"} font-medium`}>
                                            {step}
                                          </p>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>

                                <div className="flex justify-between items-center pt-2">
                                  <button
                                    onClick={() => {
                                      // Clear only this topic's steps
                                      setCompletedPriestSteps(prev => {
                                        const newSteps = { ...prev };
                                        stepsList.forEach((_, idx) => {
                                          delete newSteps[`${priestTopic.id}-step-${idx}`];
                                        });
                                        return newSteps;
                                      });
                                      handleAcousticBell();
                                    }}
                                    className="text-[10px] font-mono tracking-wider text-rose-800 hover:underline cursor-pointer uppercase font-bold"
                                  >
                                    Reset Current Day Steps
                                  </button>

                                  <button
                                    onClick={() => {
                                      setCompletedPriestSteps({});
                                      handleAcousticBell();
                                    }}
                                    className="text-[10px] font-mono tracking-wider text-gray-500 hover:underline cursor-pointer uppercase font-bold"
                                  >
                                    Reset All Days Progress
                                  </button>
                                </div>
                              </section>
                            )}

                            {/* Section B: CHANTING VERSES FOR THE ACTIVE DAY */}
                            {priestTopic.priestMantras && priestTopic.priestMantras.length > 0 && (
                              <section className="space-y-3 text-left">
                                <h5 className="text-xs font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif text-left">
                                  {selectedLanguage === "kn" ? "೨. ಈ ದಿನದ ಮುಖ್ಯ ಮಂತ್ರ ಭಂಡಾರ (ಪಠ್ಯ):" : "2. Core Chanting Verses (Pratyaksha Mantra):"}
                                </h5>

                                {priestTopic.priestMantras.map((mantra, mIdx) => (
                                  <div key={mIdx} className={`p-4 rounded-xl border border-amber-600/15 ${isDarkMode ? "bg-[#201815]" : "bg-white"} space-y-3 shadow-sm text-left`}>
                                    <div className="flex justify-between items-center bg-[#FAF8F5] dark:bg-black/30 px-3 py-1.5 rounded-lg border-b border-amber-500/10">
                                      <strong className="text-xs font-serif text-amber-955 dark:text-amber-300">
                                        {selectedLanguage === "kn" ? mantra.titleKn : mantra.titleEn}
                                      </strong>
                                      <button 
                                        onClick={() => {
                                          navigator.clipboard.writeText(mantra.sanskrit);
                                          setCopiedStotraId(`active-pm-m-${mIdx}`);
                                          setTimeout(() => setCopiedStotraId(null), 2000);
                                          handleAcousticBell();
                                        }}
                                        className="text-[9px] font-mono tracking-wider font-bold text-amber-800 dark:text-amber-400 hover:underline px-2.5 py-1 rounded border border-amber-600/20 bg-white dark:bg-[#251B16] cursor-pointer"
                                      >
                                        {copiedStotraId === `active-pm-m-${mIdx}` ? "✓ COPIED" : "COPY CHANT"}
                                      </button>
                                    </div>
                                    <p 
                                      className="text-center font-serif py-1 text-slate-900 dark:text-white leading-relaxed antialiased font-semibold whitespace-pre-line tracking-wide"
                                      style={{ fontSize: `${stotraFontSize}px` }}
                                    >
                                      {mantra.sanskrit}
                                    </p>
                                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tracking-wide leading-normal border-t border-dashed border-slate-100 dark:border-slate-800 pt-1.5">
                                      <strong>Phonetic:</strong> {mantra.transliteration}
                                    </p>
                                    <div className="text-[11px] p-3 rounded-lg bg-rose-50/50 dark:bg-[#251310] text-[#8B4513] dark:text-[#E8C4BE] leading-relaxed border-l-4 border-rose-700">
                                      <span className="font-bold">⚠️ {selectedLanguage === "kn" ? "ಸ್ಥಳೀಯ ಕ್ರಿಯಾ ಸೂತ್ರ:" : "Purohit Ritual Directive:"} </span>
                                      {selectedLanguage === "kn" ? mantra.actionKn : mantra.actionEn}
                                    </div>
                                  </div>
                                ))}
                              </section>
                            )}

                            {/* Section C: PUJARI PARCHMENT NOTES SCROLL */}
                            <section className="space-y-2 text-left">
                              <h5 className="text-xs font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                                {selectedLanguage === "kn" ? "೩. ಪುರೋಹಿತ ತಾಳಪತ್ರ ಗ್ರಂಥ ಲಿಖಿತ (ನೋಟ್ಸ್‌):" : "3. Pujari Talapatra Scroll (Write-in family specifics):"}
                              </h5>
                              <p className="text-[10px] opacity-75 text-slate-500 dark:text-slate-400">
                                {selectedLanguage === "kn" ? "* ಇಲ್ಲಿ ಮೃತರ ಹೆಸರು, ನಕ್ಷತ್ರ ಮತ್ತು ಪರಿಕರಗಳನ್ನು ಬರೆದಿಟ್ಟು ಆಚರಣೆಯ ಸಮಯದಲ್ಲಿ ತ್ವರಿತವಾಗಿ ನೋಡಿಕೊಳ್ಳಿ." : "* Note family lineage, deceased name, gotra, etc. for quick on-site reference. Updates save automatically."}
                              </p>
                              
                              <div className={`p-4 rounded-xl border border-dashed text-left ${isDarkMode ? "bg-[#251B17] border-amber-800/40" : "bg-amber-50/20 border-[#EADFCB]"} shadow-inner space-y-2`}>
                                <div className="flex justify-between items-center text-[10px] font-mono tracking-wider font-extrabold text-amber-800 dark:text-amber-400">
                                  <span>📜 TALAPATRA RITE SCROLL</span>
                                  <span>AUTOMATICALLY CACHED</span>
                                </div>
                                <textarea
                                  id="pujari-talapatra-notes"
                                  rows={4}
                                  value={pujariNotes}
                                  onChange={(e) => setPujariNotes(e.target.value)}
                                  placeholder={selectedLanguage === "kn" 
                                    ? "ಉದಾಹರಣೆ:\nಕುಟುಂಬಸ್ಥರ ಗೋತ್ರ: ಭಾರದ್ವಾಜ ಗೋತ್ರ\nಮೃತರ ಹೆಸರು: ಸೋಮಶೇಖರ್ ಶರ್ಮ\nನಕ್ಷತ್ರ: ಆಶ್ಲೇಷಾ ನಕ್ಷತ್ರ\nತಿಥಿ: ದ್ವಾದಶೀ ತಿಥಿ"
                                    : "Example:\nKarta Lineage: Bharadwaja Gotra\nDeceased Name: Somashekar Sharma\nLunar Nakshatra: Ashlesha\nTradition specifics: Havyaka Brahmin Rites"
                                  }
                                  className={`w-full bg-transparent border-0 outline-none resize-none font-serif text-sm leading-relaxed text-slate-850 dark:text-slate-100 placeholder-slate-400 dark:placeholder-amber-900/40 focus:ring-0 focus:outline-none`}
                                />
                                {pujariNotes && (
                                  <div className="text-right">
                                    <button
                                      onClick={() => {
                                        setPujariNotes("");
                                        handleAcousticBell();
                                      }}
                                      className="text-[9px] font-mono font-bold text-red-700 dark:text-amber-400 hover:underline cursor-pointer"
                                    >
                                      CLEAR SCROLL
                                    </button>
                                  </div>
                                )}
                              </div>
                            </section>

                            {/* Section D: LIVE AD-HOC EMERGENCY PROTOCOLS */}
                            <section className="space-y-3 pt-2 text-left">
                              <h5 className="text-xs font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400 font-serif">
                                {selectedLanguage === "kn" ? "೪. ಆಪದ್ಫಲ ಕಾರಕ ಶಾಸ್ತ್ರಗಳು (ತುರ್ತು ಸನ್ನಿವೇಶ ಸೂಚಿ):" : "4. Live Emergency Protocols (On-Site Ad-Hoc Solutions):"}
                              </h5>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {[
                                  {
                                    qKn: "ಮಡಕೆ ಒಡೆಯುವಾಗ ಮುಂಚೆಯೇ ಬಿದ್ದರೆ ಪ್ರಾಯಶ್ಚಿತ್ತವೇನು?",
                                    qEn: "What if Jala-Kumbha (water-pot) spills prematurely or breaks?",
                                    aKn: "ಒಂದು ವೇಳೆ ನೀರು ಬಿದ್ದರೆ ಮತ್ತೊಂದು ಮಡಕೆ ತಂದು ಎಳ್ಳು ತುಂಬಿ 'ವರಕೋಣ ತರ್ಪಣ' ಮಂತ್ರದಿಂದ ಸಂಪೂಜ್ಯ ಮಾಡಿ, ಹಿಂತಿರುಗಿ ಪ್ರೋಕ್ಷಣೆ ನಡೆಸಬೇಕು.",
                                    aEn: "Acquire a backup earthen pot. Consecrate it with raw sesame seed and recite 'Varakona' mantra. Sprinkle holy drops over Karta to wipe away minor accidental slips."
                                  },
                                  {
                                    qKn: "ಗ್ರಹಣ ಕಾಲ ದಲ್ಲೇ ಸೂತಕ ಒದಗಿ ಚಿತೆ ಅಗ್ನಿಸ್ಪರ್ಶ ಮಾಡಬಹುದೇ?",
                                    qEn: "Can cremation be lit during eclipses or extreme dark hours?",
                                    aKn: "ಹೌದು. ಪ್ರಾಣೋತ್ಕ್ರಮಣ ಮತ್ತು ಅಂತ್ಯೇಷ್ಟಿಗೆ ಗ್ರಹಣ ಸಮಯವಾಗಲಿ ಅಥವಾ ರಾತ್ರಿಯಾಗಲಿ ಸಂಬಂಧಿಸುವುದಿಲ್ಲ. 'ಅವತ್ಸಾರಸ್ಯ ಮಂತ್ರ' ಪಠಿಸಿ ತಕ್ಷಣ ಶರೀರ ದಹನ ಮಾಡಬಹುದು.",
                                    aEn: "Yes. Vedic scriptures dictate that final dross disposal is time-independent. Recite 'Avatsarasva Mantra' to clear astral blockages and initiate the fire safely."
                                  },
                                  {
                                    qKn: "ಶಿಲಾ ಸ್ಥಾಪನೆ ಮಾಡಿದ ಕಲ್ಲುಗಳನ್ನು ಪ್ರಾಣಿಗಳು ಮುಟ್ಟಿದರೆ ದೋಷವಿದೆಯೇ?",
                                    qEn: "What if stray animals disrupt the Preta-Shila stones?",
                                    aKn: "ದೋಷವಿರುತ್ತದೆ. ಅಕ್ಕಿ ಗಂಜಿಯಿಂದ ಶುದ್ಧೀಕರಿಸಿ 'ಅಪನಯತ ಪ್ರೇತಾಯ' ಎನ್ನುವ ರೇಷ್ಮೆ ಮಂತ್ರವನ್ನು ೩ ಬಾರಿ ಉಚ್ಚರಿಸಿ ಪಂಚಗವ್ಯ ಪ್ರೋಕ್ಷಣೆ ಮಾಡಬೇಕು.",
                                    aEn: "This disrupts local anchors. Wash the stone immediately using pure warm milk; chant 'Apanayata' purification formula 3 times to settle the stray influence."
                                  },
                                  {
                                    qKn: "ಪ್ರೇತ ಕ್ರಿಯೆಯಲ್ಲಿ ತರ್ಪಣ ನೀರು ಸಂಪೂರ್ಣ ಕೆಸರಾಗಿದ್ದರೆ ಮರ್ಯಾದೆಯೇನು?",
                                    qEn: "What if natural river water is overly muddy during sesame Tarpana?",
                                    aKn: "ನದಿಯ ಕೆಸರು ನೀರನ್ನೇ ಶ್ರೇಷ್ಠವೆನ್ನಬೇಕು. ಆದಾಗ್ಯೂ ಕೃತಕವಾಗಿ ಬಾವಿ ನೀರು ಸಿಕ್ಕರೆ ಅದರಲ್ಲಿ ಜಲ ಗಂಗಾ ಆವಾಹಿಸಿ ಬಿಳಿ ಹೂವಿಟ್ಟು ತರ್ಪಣ ಕೊಡುವುದು ವಿಹಿತ.",
                                    aEn: "Natural sand particles carry earthly storage memory. Alternatively, tap water can be treated by placing white leaves or sesame to simulate pristine river beds."
                                  }
                                ].map((prot, pIdx) => (
                                  <div 
                                    key={pIdx} 
                                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${isDarkMode ? "bg-[#1A1310] border-[#38261E]" : "bg-[#FAF9F5] border-[#E2D8C3]"}`}
                                  >
                                    <strong className="text-amber-900 dark:text-amber-300 block mb-1 font-serif text-left">
                                      🛡️ {selectedLanguage === "kn" ? prot.qKn : prot.qEn}
                                    </strong>
                                    <p className="opacity-90 text-left text-slate-750 dark:text-slate-300">
                                      {selectedLanguage === "kn" ? prot.aKn : prot.aEn}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </section>

                          </div>
                        );
                      })()}

                    </div>
                  )}

                </div>
              )}

              {/* --- VIEW 5: GREGORIAN CALENDAR & ANCESTRAL TITHI REMINDER --- */}
              {activeCategory === "yearly" && yearlySubView === "calendar" && (() => {
                const MONTH_NAMES = [
                  { en: "January", kn: "ಜನವರಿ" },
                  { en: "February", kn: "ಫೆಬ್ರವರಿ" },
                  { en: "March", kn: "ಮಾರ್ಚ್" },
                  { en: "April", kn: "ಏಪ್ರಿಲ್" },
                  { en: "May", kn: "ಮೇ" },
                  { en: "June", kn: "ಜೂನ್" },
                  { en: "July", kn: "ಜುಲೈ" },
                  { en: "August", kn: "ಆಗಸ್ಟ್" },
                  { en: "September", kn: "ಸೆಪ್ಟೆಂಬರ್" },
                  { en: "October", kn: "ಅಕ್ಟೋಬರ್" },
                  { en: "November", kn: "ನವೆಂಬರ್" },
                  { en: "December", kn: "ಡಿಸೆಂಬರ್" }
                ];

                const WEEK_DAYS = [
                  { en: "Sun", kn: "ಭಾನು" },
                  { en: "Mon", kn: "ಸೋಮ" },
                  { en: "Tue", kn: "ಮಂಗಳ" },
                  { en: "Wed", kn: "ಬುಧ" },
                  { en: "Thu", kn: "ಗುರು" },
                  { en: "Fri", kn: "ಶುಕ್ರ" },
                  { en: "Sat", kn: "ಶನಿ" }
                ];

                const getTithiGuideline = (lunarMonth: string, paksha: string, tithi: string, selectedLanguage: "en" | "kn") => {
                  const isBhadrapada = lunarMonth.toLowerCase().includes("bhadrapada");
                  const isAmavasya = tithi.toLowerCase() === "amavasya";
                  const isEkadashi = tithi.toLowerCase() === "ekadashi";
                  
                  if (selectedLanguage === "kn") {
                    if (isBhadrapada) {
                      return "ಮಹಾಲಯ ಪಕ್ಷದ ಪುಣ್ಯಕಾಲ. ಈ ಸಮಯದಲ್ಲಿ ಮಾಡುವ ಶ್ರಾದ್ಧವು ಕೋಟಿ ಪಟ್ಟು ಫಲ ನೀಡುತ್ತದೆ. ಕಪ್ಪು ಎಳ್ಳು, ದರ್ಭೆ ಹಾಗೂ ತಾಮ್ರದ ಪಾತ್ರೆ ಅತ್ಯಗತ್ಯ ಕೊಂಡಿ.";
                    }
                    if (isAmavasya) {
                      return "ದರ್ಶ ಶ್ರಾದ್ಧ ಪುಣ್ಯಕಾಲ. ನದಿ ತೀರ ಅಥವಾ ಪವಿತ್ರ ಕ್ಷೇತ್ರದಲ್ಲಿ ಅಥವಾ ತರ್ಪಣ ರೂಪದಲ್ಲಿ ಮನೆಯಲ್ಲೇ ಕಡ್ಡಾಯವಾಗಿ ಮಾಡಬೇಕಾದ ನಿತ್ಯ ಪಿತೃ ಕಾರ್ಯ.";
                    }
                    if (isEkadashi) {
                      return "ಏಕಾದಶಿ ಶ್ರಾದ್ಧ ಪದ್ಧತಿ. ಕೆಲವು ಸಂಪ್ರದಾಯಗಳಲ್ಲಿ ಅನ್ನ ಪಿಂಡಕ್ಕೆ ಬದಲು ಜವ ಗೋಧಿ ಅಥವಾ ಎಳ್ಳಿನ ಪಿಂಡ ಸಮರ್ಪಣೆ ಮಾಡಲಾಗುತ್ತದೆ. ಕಟ್ಟುನಿಟ್ಟಿನ ಉಪವಾಸ ನಿಯಮ ಪಾಲಿಸಿ.";
                    }
                    return "ವಾರ್ಷಿಕ ಸಾಂವತ್ಸರಿಕ ಶ್ರಾದ್ಧ. ವಸು, ರುದ್ರ, ಆದಿತ್ಯ ಸ್ವರೂಪ ಪಿತೃಗಳ ಆರಾಧನೆ. ಶುದ್ಧ ಸಾತ್ವಿಕ ಪಾಯಸಾನ್ನ ಸಿದ್ಧತೆ ನಡೆಸಿ. ಈರುಳ್ಳಿ, ಬೆಳ್ಳುಳ್ಳಿ ಕಡ್ಡಾಯವಾಗಿ ನಿಷೇಧ.";
                  } else {
                    if (isBhadrapada) {
                      return "Mahalaya Pitru Paksha period. Highly meritorious for lineage liberation. Incorporate black sesame, real dharbha grass, and chant Vedic Pitru Sukta.";
                    }
                    if (isAmavasya) {
                      return "Darsha Shraddha day. Highly recommended to perform Tarpanam either at home or at holy river beds (Tirtha Kshetras) for lineage energy-clears.";
                    }
                    if (isEkadashi) {
                      return "Ekadashi Shraddha guidelines: Use barley or sesame paste for Pinda offerings instead of standard cooked white rice if mandated by your family's sutra.";
                    }
                    return "Varshika (Annual) ritual representing Vasu, Rudra, and Aditya lineages. Ensure Satvik meal preparation (rice payasam with cow milk). Avoid grain/mustard seed variations.";
                  }
                };

                const handleDeleteReminder = (id: string) => {
                  const updated = remembranceTithis.filter(r => r.id !== id);
                  setRemembranceTithis(updated);
                  handleAcousticBell();
                };
                
                const handleToggleCompleted = (id: string) => {
                  const updated = remembranceTithis.map(r => r.id === id ? { ...r, isCompleted: !r.isCompleted } : r);
                  setRemembranceTithis(updated);
                  handleAcousticBell();
                };
                
                const handleTestFireReminder = (rem: any) => {
                  handleAcousticBell();
                  const isEn = selectedLanguage === "en";
                  const text = isEn 
                    ? `Today is the annual ritual anniversary for ${rem.ancestorName} (${rem.relationship}). Lunar date: ${rem.lunarMonth} ${rem.paksha} ${rem.tithi}. Instructions: Prepare clean sesame seeds, dharbha items and Satvik payasanna.`
                    : `ಇಂದು ಪೂಜ್ಯ ${rem.ancestorName} (${rem.relationship}) ರವರ ವಾರ್ಷಿಕ ಆಚರಣೆ ದಿನ. ತಿಥಿ ವಿವರ: ${rem.lunarMonth} ಮಾಸದ ${rem.paksha} ಪಕ್ಷದ ${rem.tithi} ತಿಥಿ. ಕೈಗೊಳ್ಳಬೇಕಾದ ಧರ್ಮಶಾಸ್ತ್ರ ಆಚರಣೆಗಳು: ಕಪ್ಪು ಎಳ್ಳಿನ ತರ್ಪಣ, ಸಾತ್ವಿಕ ಪಾಯಸ ಸಿದ್ಧತೆ.`;
                  
                  setReminderNotification(text);
                  setTimeout(() => {
                    setReminderNotification(null);
                  }, 9000);
                };

                const handleAddReminderSubmit = (e: React.FormEvent) => {
                  e.preventDefault();
                  if (!newReminderDate || !newReminderName) {
                    alert(selectedLanguage === "kn" ? "ಹೆಸರು ಮತ್ತು ತಾರೀಖು ದಾಖಲಿಸಿ." : "Please enter ancestor name and Gregorian date.");
                    return;
                  }
                  
                  const newRem = {
                    id: "rem-" + Date.now(),
                    dateString: newReminderDate,
                    ancestorName: newReminderName,
                    relationship: newReminderRelation,
                    paksha: newReminderPaksha,
                    tithi: newReminderTithi,
                    lunarMonth: newReminderLunarMonth,
                    notes: newReminderNotes,
                    isCompleted: false
                  };
                  
                  setRemembranceTithis([...remembranceTithis, newRem]);
                  setIsAddingReminder(false);
                  setNewReminderName("");
                  setNewReminderNotes("");
                  handleAcousticBell();
                };

                const handlePrevMonth = () => {
                  if (calendarMonth === 0) {
                    setCalendarMonth(11);
                    setCalendarYear(calendarYear - 1);
                  } else {
                    setCalendarMonth(calendarMonth - 1);
                  }
                  handleAcousticBell();
                };
                
                const handleNextMonth = () => {
                  if (calendarMonth === 11) {
                    setCalendarMonth(0);
                    setCalendarYear(calendarYear + 1);
                  } else {
                    setCalendarMonth(calendarMonth + 1);
                  }
                  handleAcousticBell();
                };

                // Gregorian Grid Calculation
                const totalDays = new Date(calendarYear, calendarMonth + 1, 0).getDate();
                const firstDayIndex = new Date(calendarYear, calendarMonth, 1).getDay();
                const blanks = Array(firstDayIndex).fill(null);
                const daysInMonth = Array.from({ length: totalDays }, (_, i) => i + 1);
                const gridItems = [...blanks, ...daysInMonth];

                return (
                  <div className="space-y-6">
                    {/* Simulated Notification Toast Banner inside container */}
                    {reminderNotification && (
                      <div className="bg-[#8B0000] text-amber-50 p-4 rounded-xl shadow-lg border-2 border-amber-600/30 flex items-center justify-between mb-4 transition-all">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl animate-spin">🔔</span>
                          <p className="text-xs font-sans font-medium text-left">{reminderNotification}</p>
                        </div>
                        <button onClick={() => setReminderNotification(null)} className="text-white/85 hover:text-white hover:scale-110 p-1 font-bold text-sm">✕</button>
                      </div>
                    )}

                    <div className="text-center py-6 border-b border-dashed border-[#DCD3C1] dark:border-[#4E3F35]">
                      <span className="inline-block px-3 py-1 bg-amber-50 dark:bg-[#34271E] text-amber-850 dark:text-amber-400 text-[10px] font-sans font-bold rounded-full uppercase tracking-widest mb-2 border border-amber-200/40">
                        📆 {selectedLanguage === "kn" ? "ತಿಥಿ ಜ್ಞಾಪಕ ಮತ್ತು ಪ್ರಾರ್ಥನಾ ಜಾಲ" : "Shraddha Ancestral Reminders System"}
                      </span>
                      <h3 className="font-serif text-2xl md:text-3xl font-black text-[#8B4513] dark:text-[#E99F5E] tracking-tight">
                        {selectedLanguage === "kn" ? "ಪಿತೃ ತರ್ಪಣ ವಾರ್ಷಿಕ ಪಂಚಾಂಗ ವ್ಯವಸ್ಥೆ" : "Gregorian Reminders Calendar"}
                      </h3>
                      <p className="text-xs opacity-80 mt-1 max-w-lg mx-auto">
                        {selectedLanguage === "kn" 
                          ? "ಇಲ್ಲಿ ನಿಮ್ಮ ಹಿರಿಯರ ಪುಣ್ಯ ದಿನ ಹಾಗೂ ತಿಥಿಗಳನ್ನು ನಮೂದಿಸಿ, ವಾರ್ಷಿಕ ಆಚರಣೆಗೆ ಬೇಕಾದ ನಿಖರ ಅಲರ್ಟ್ ದಿನಗಳನ್ನು ಪರಿಶೀಲಿಸಿ."
                          : "Align your ancestors' lunar dates (Tithis) with the current Gregorian Calendar to obtain precise ritual preparations and alarms."}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      
                      {/* Left: Gregorian Grid */}
                      <div className="lg:col-span-2 space-y-4">
                        {/* Month Year Banner Controller */}
                        <div className={`p-4 rounded-2xl border flex items-center justify-between ${isDarkMode ? "bg-[#251B17] border-[#44352B]" : "bg-[#FAF8F4] border-[#E8DFD7]"}`}>
                          <div className="flex items-center gap-2">
                            <button 
                              type="button"
                              onClick={handlePrevMonth}
                              className={`p-2 rounded-lg border hover:bg-amber-100 dark:hover:bg-[#3D2D23] transition-colors cursor-pointer ${isDarkMode ? "border-[#4D3F33]" : "border-[#DCD3C1]"}`}
                              title="Previous Month"
                            >
                              <ChevronLeft className="w-4 h-4 text-amber-800 dark:text-amber-500" />
                            </button>
                            <h3 className="font-serif font-black text-xs md:text-base text-crimson-primary">
                              {selectedLanguage === "kn" ? MONTH_NAMES[calendarMonth].kn : MONTH_NAMES[calendarMonth].en} {calendarYear}
                            </h3>
                            <button 
                              type="button"
                              onClick={handleNextMonth}
                              className={`p-2 rounded-lg border hover:bg-amber-100 dark:hover:bg-[#3D2D23] transition-colors cursor-pointer ${isDarkMode ? "border-[#4D3F33]" : "border-[#DCD3C1]"}`}
                              title="Next Month"
                            >
                              <ChevronRight className="w-4 h-4 text-amber-800 dark:text-amber-500" />
                            </button>
                          </div>
                          
                          <div className="flex gap-1.5">
                            <button
                              type="button"
                              onClick={() => { setCalendarYear(2026); handleAcousticBell(); }}
                              className={`px-3 py-1 text-[11px] font-bold rounded cursor-pointer ${calendarYear === 2026 ? "bg-amber-100 dark:bg-[#3E2D22] text-[#8B4513]" : "opacity-50"}`}
                            >
                              2026
                            </button>
                            <button
                              type="button"
                              onClick={() => { setCalendarYear(2027); handleAcousticBell(); }}
                              className={`px-3 py-1 text-[11px] font-bold rounded cursor-pointer ${calendarYear === 2027 ? "bg-amber-100 dark:bg-[#3E2D22] text-[#8B4513]" : "opacity-50"}`}
                            >
                              2027
                            </button>
                          </div>
                        </div>

                        {/* Calendar Board */}
                        <div className={`p-4 md:p-6 rounded-2xl border ${isDarkMode ? "bg-[#1E1512] border-[#31251E]" : "bg-white border-[#EADFCB] shadow-sm"}`}>
                          <div className="grid grid-cols-7 gap-2 text-center mb-3">
                            {WEEK_DAYS.map((day, dIdx) => (
                              <span key={dIdx} className="text-[10px] md:text-xs font-sans font-black uppercase text-[#887864] opacity-85">
                                {selectedLanguage === "kn" ? day.kn : day.en}
                              </span>
                            ))}
                          </div>

                          <div className="grid grid-cols-7 gap-2">
                            {gridItems.map((cellDay, cellIdx) => {
                              if (cellDay === null) {
                                return <div key={`empty-${cellIdx}`} className="h-14 md:h-16 rounded-xl bg-transparent opacity-30" />;
                              }
                              
                              const dateStr = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-${String(cellDay).padStart(2, '0')}`;
                              const dayReminders = remembranceTithis.filter((r: any) => r.dateString === dateStr);
                              const isCurrentDate = new Date().getFullYear() === calendarYear && new Date().getMonth() === calendarMonth && new Date().getDate() === cellDay;
                              
                              return (
                                <div 
                                  key={`day-${cellDay}`}
                                  onClick={() => {
                                    setNewReminderDate(dateStr);
                                    setIsAddingReminder(true);
                                    handleAcousticBell();
                                  }}
                                  className={`h-14 md:h-16 p-1 md:p-2 border rounded-xl flex flex-col justify-between cursor-pointer transition-all ${dayReminders.length > 0 ? "bg-amber-50 dark:bg-amber-950/20 border-amber-600/40" : "hover:border-[#8B0000]"} ${isCurrentDate ? "ring-2 ring-amber-600 border-[#8B0000]" : (isDarkMode ? "bg-[#251B17] border-[#423429]" : "bg-[#FAF9F5] border-[#EADFCB]")}`}
                                >
                                  <div className="flex justify-between items-center w-full">
                                    <span className={`text-[10px] md:text-xs font-sans font-extrabold ${isCurrentDate ? "text-amber-800 bg-amber-100 dark:bg-amber-950 px-1 rounded" : "opacity-80"}`}>
                                      {cellDay}
                                    </span>
                                    {dayReminders.length > 0 && (
                                      <span className="text-[10px] md:text-xs animate-bounce" title="Reminders Set">🔔</span>
                                    )}
                                  </div>
                                  
                                  <div className="truncate text-left w-full h-4 overflow-hidden">
                                    {dayReminders.map((rem: any, rIdx: number) => (
                                      <span key={rIdx} className="block text-[8px] md:text-[9px] font-sans font-semibold tracking-tight text-amber-900 dark:text-amber-300 truncate">
                                        • {rem.ancestorName}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          <p className="text-[10px] italic opacity-75 mt-3 text-center">
                            {selectedLanguage === "kn" 
                              ? "* ಯಾವುದೇ ದಿನದ ದರ್ಜೆಯನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ಆ ದಿನದ ಪಿತೃ ವಿಧಿಯನ್ನು ಅಥವಾ ತಿದ್ದುಪಡಿಯನ್ನು ದಾಖಲಿಸಿ." 
                              : "* Click any calendar cell to register or look up a remembrance tracker on that specific day."}
                          </p>
                        </div>

                        {/* Dietary Code guidelines */}
                        <div className={`p-4 md:p-5 rounded-2xl border leading-relaxed ${isDarkMode ? "bg-[#251B17] border-[#44352B]" : "bg-[#FDFBF7] border-[#EADFCB]"}`}>
                          <h4 className="font-serif font-black text-sm text-[#8B0000] dark:text-amber-400 uppercase tracking-widest border-b pb-2 mb-3 border-dashed border-[#DCD3C1] dark:border-[#4E3F35] flex items-center gap-2">
                            🌾 {selectedLanguage === "kn" ? "ಪಿತೃ ಕಾರ್ಯ ಪಾಕಶಾಸ್ತ್ರ ಹಾಗೂ ಆಚರಣಾ ನಿಯಮಗಳು" : "Purity Guide & Shraddha Dietary Code"}
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed text-slate-700 dark:text-[#C6B6A5]">
                            <div className="space-y-1">
                              <strong className="text-[#8B4513] dark:text-amber-300 block font-serif">🍲 Satvik Culinary Rules (ಸಾತ್ವಿಕ ಅಡುಗೆ ವಿಧಾನ):</strong>
                              <ul className="list-disc pl-4 space-y-1 opacity-90 text-left">
                                <li>{selectedLanguage === "kn" ? "ಆದಷ್ಟು ಹಸುವಿನ ಹಾಲು, ತುಪ್ಪ ಮತ್ತು ಸಾವಯವ ಬೆಲ್ಲ ಬಳಸಿ." : "Prefer pure cow milk, organic ghee, and natural jaggery."}</li>
                                <li>{selectedLanguage === "kn" ? "ಈರುಳ್ಳಿ, ಬೆಲ್ಲ, ಸಾಸಿವೆ ಮತ್ತು ನಿದ್ರಾಹೀನ ತರಕಾರಿಗಳು ಶ್ರಾದ್ಧ ಆಚರಣೆಯಲ್ಲಿ ನಿಷೇಧ." : "Strictly eliminate onion, garlic, mustard seeds, and non-satvik materials."}</li>
                                <li>{selectedLanguage === "kn" ? "ಹೆಸರುಬೇಳೆ ಹೆಚ್ಚಾಗಿ ಬಳಸಿ; ಅಡುಗೆ ಎಣ್ಣೆ ಬಳಸದೆ ದೇಶಿ ತುಪ್ಪದಲ್ಲೇ ಸಿದ್ಧತೆ ಮಾಡಿ." : "Utilize split green grams (Moong); prepare all recipes only inside native cow ghee."}</li>
                              </ul>
                            </div>
                            
                            <div className="space-y-1 font-sans font-medium text-xs">
                              <strong className="text-[#8B4513] dark:text-amber-300 block font-serif">🧘 Performer Discipline (ಕರ್ತೃ ಧರ್ಮ):</strong>
                              <ul className="list-disc pl-4 space-y-1 opacity-90 text-left">
                                <li>{selectedLanguage === "kn" ? "ಶ್ರಾದ್ಧ ದಿನಕ್ಕೆ ಮುಂಚಿನ ದಿನದಿಂದಲೇ ಗಾಯತ್ರಿ ಏಕಾಗ್ರತೆ ಹಾಗೂ ಬ್ರಹ್ಮಚರ್ಯ ವ್ರತ ಕಡ್ಡಾಯ." : "Observe strict celibacy (Brahmacharya) and engage in intensive Gayatri prayers prior."}</li>
                                <li>{selectedLanguage === "kn" ? "ಕುಟುಂಬದ ಪ್ರಮುಖ ಕರ್ತೃ ಬರಿಗಾಲಿನಲ್ಲಿ ಮೂರು ಕಡೆ ಸ್ನಾನ ಮುಗಿಸಿ ದರ್ಭೆ ಉಂಗುರ ಧರಿಸಬೇಕು." : "Performer must keep bare feet, undergo ritual purifications, and wear organic Dharbha rings."}</li>
                                <li>{selectedLanguage === "kn" ? "ಸಂಕಲ್ಪ ಹಾಗೂ ತರ್ಪಣ ತೀರ್ಥವನ್ನು ದಕ್ಷಿಣ ದಿಕ್ಕಿಗೆ ಮುಖಮಾಡಿ ಭ್ರೂಣ ಬಿಡಬೇಕು." : "Pour libations facing absolute South (Dakshinabhimukha) representing Pitru planes."}</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right: Forms and Alarm Center */}
                      <div className="space-y-6">
                        
                        {/* Live Alarm Systems Container */}
                        <div className={`p-4 rounded-2xl border text-slate shadow-sm flex flex-col justify-between relative ${isDarkMode ? "bg-amber-950/10 border-amber-900/35" : "bg-amber-50 border-amber-200/50"}`}>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[10px] font-sans font-black bg-amber-500/10 text-amber-800 dark:text-amber-200 px-2 py-0.5 rounded uppercase tracking-wider">
                              TEST-FIRE ENGINE
                            </span>
                            <span className="text-xs">📣</span>
                          </div>
                          <h4 className="font-serif font-black text-sm text-[#8B4513] dark:text-amber-300 mb-1">
                            {selectedLanguage === "kn" ? "ರಿಯಲ್-ಟೈಮ್ ಅಲರ್ಟ್ ಪರೀಕ್ಷೆ" : "Simulated Ritual Alarms"}
                          </h4>
                          <p className="text-[11px] opacity-90 leading-relaxed mb-3">
                            {selectedLanguage === "kn" 
                              ? "ಜ್ಞಾಪಕ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ಉಳಿಸಿದ ಪೂರ್ವಜರ ತಿಥಿ ಬಂದಾಗ ಆ್ಯಪ್ ಹೇಗೆ ಎಚ್ಚರಿಸುತ್ತದೆ ತಿಳಿಯಲು 'ಅಲರ್ಟ್ ಪರೀಕ್ಷಿಸಿ / Test 🔔' ಕ್ಲಿಕ್ ಮಾಡಿ."
                              : "Instantly test how the application sounds a high-frequency temple brass bell and triggers precise alerts on the scheduled morning."}
                          </p>
                          
                          {remembranceTithis.length === 0 ? (
                            <p className="text-xs italic text-gray-500 text-center py-2">
                              {selectedLanguage === "kn" ? "ಯಾವುದೇ ಆಚರಣೆಗಳು ನೋಂದಾಯಿತವಾಗಿಲ್ಲ." : "No ancestral dates registered yet."}
                            </p>
                          ) : (
                            <div className="space-y-1.5 max-h-36 overflow-y-auto">
                              {remembranceTithis.map((rem: any) => (
                                <button
                                  key={rem.id}
                                  type="button"
                                  onClick={() => handleTestFireReminder(rem)}
                                  className="w-full text-left bg-white dark:bg-[#201713] border border-amber-600/30 hover:border-[#8B0000] p-2 rounded-lg text-xs font-sans flex items-center justify-between transition-all cursor-pointer text-slate-800 dark:text-[#C6B6A5]"
                                >
                                  <div className="truncate">
                                    <span className="font-semibold">{rem.ancestorName}</span>{" "}
                                    <span className="opacity-75 text-[10px]">({rem.relationship})</span>
                                  </div>
                                  <span className="bg-[#8B0000] text-white p-1 rounded-md text-[10px] font-bold shrink-0">Test 🔔</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Ancestral Register Forms */}
                        <div className={`p-4 md:p-5 rounded-2xl border ${isDarkMode ? "bg-[#251B17] border-[#44352B]" : "bg-[#FAF8F4] border-[#EADFCB]"}`}>
                          <div className="flex items-center justify-between mb-3 border-b pb-2 border-dashed border-[#DCD3C1] dark:border-[#4B3B30]">
                            <h4 className="font-serif font-black text-sm text-[#8B0000] dark:text-amber-400 uppercase tracking-wide">
                              {isAddingReminder ? (selectedLanguage === "kn" ? "ಹೊಸ ವಿಧಿ ನೋಂದಣಿ" : "Register Remembrance") : (selectedLanguage === "kn" ? "ನೋಂದಾಯಿತ ಪೂರ್ವಜರು" : "Registered Ancestors")}
                            </h4>
                            {remembranceTithis.length > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setIsAddingReminder(!isAddingReminder);
                                  if (!isAddingReminder) {
                                    setNewReminderDate(new Date().toISOString().split("T")[0]);
                                  }
                                }}
                                className="text-xs font-bold text-[#8B0000] hover:underline cursor-pointer"
                              >
                                {isAddingReminder ? "Back List" : "Add New +"}
                              </button>
                            )}
                          </div>

                          {isAddingReminder || remembranceTithis.length === 0 ? (
                            <form onSubmit={handleAddReminderSubmit} className="space-y-3 font-sans text-xs text-slate-800 dark:text-[#C6B6A5]">
                              <div>
                                <label className="block font-bold mb-1 opacity-80">{selectedLanguage === "kn" ? "ಪೂರ್ವಜರ ಪುಣ್ಯನಾಮ:" : "Ancestor Name:"}</label>
                                <input 
                                  type="text" 
                                  required
                                  value={newReminderName}
                                  onChange={(e) => setNewReminderName(e.target.value)}
                                  className={`w-full p-2 border rounded-lg ${isDarkMode ? "bg-[#1E1410] border-[#423429]" : "bg-white border-[#DCD3C1]"}`}
                                  placeholder="Sridhara Sastri"
                                />
                              </div>
                              
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block font-bold mb-1 opacity-80">{selectedLanguage === "kn" ? "ಗ್ರೆಗೋರಿಯನ್ ತಾರೀಖು:" : "Gregorian Date:"}</label>
                                  <input 
                                    type="date" 
                                    required
                                    value={newReminderDate}
                                    onChange={(e) => setNewReminderDate(e.target.value)}
                                    className={`w-full p-2 border rounded-lg ${isDarkMode ? "bg-[#1E1410] border-[#423429]" : "bg-white border-[#DCD3C1]"}`}
                                  />
                                </div>
                                <div>
                                  <label className="block font-bold mb-1 opacity-80">{selectedLanguage === "kn" ? "ಸಂಬಂಧ:" : "Relationship:"}</label>
                                  <select
                                    value={newReminderRelation}
                                    onChange={(e) => setNewReminderRelation(e.target.value)}
                                    className={`w-full p-2 border rounded-lg ${isDarkMode ? "bg-[#1E1410] border-[#423429]" : "bg-white border-[#DCD3C1]"}`}
                                  >
                                    <option value="Father (ಪಿತೃ)">Father (ಪಿತೃ)</option>
                                    <option value="Mother (ಮಾತೃ)">Mother (ಮಾತೃ)</option>
                                    <option value="Grandfather (ಪಿತಾಮಹ)">Grandfather (ಪಿತಾಮಹ)</option>
                                    <option value="Grandmother (ಪಿತಾಮಹಿ)">Grandmother (ಪಿತಾಮಹಿ)</option>
                                    <option value="Great Grandfather (ಪ್ರಪಿತಾಮಹ)">Great Grandfather (ಪ್ರಪಿತಾಮಹ)</option>
                                    <option value="Great Grandmother (ಪ್ರಪಿತಾಮಹಿ)">Great Grandmother (ಪ್ರಪಿತಾಮಹಿ)</option>
                                    <option value="Spouse (ಪತಿ/ಪತ್ನಿ)">Spouse (ಪತಿ/ಪತ್ನಿ)</option>
                                    <option value="Other Relative (ಬಂಧು)">Other Relative (ಬಂಧು)</option>
                                  </select>
                                </div>
                              </div>

                              <div className="space-y-2 p-2.5 rounded-lg border border-dashed border-[#DCD3C1] dark:border-[#423429] bg-amber-500/5">
                                 <span className="text-[10px] font-black tracking-wider uppercase text-amber-800 dark:text-amber-400 block mb-1">
                                    LUNAR CALENDAR ALIGNMENT (ಪಂಚಾಂಗ ವಿವರಣೆ)
                                 </span>
                                 
                                 <div className="grid grid-cols-2 gap-2">
                                   <div>
                                     <label className="block text-[10px] mb-1 font-semibold">{selectedLanguage === "kn" ? "ಮಾಸ:" : "Lunar Month:"}</label>
                                     <select
                                       value={newReminderLunarMonth}
                                       onChange={(e) => setNewReminderLunarMonth(e.target.value)}
                                       className={`w-full p-1 border rounded bg-transparent text-[11px]`}
                                     >
                                       <option value="Bhadrapada (Pitru Paksha)">Bhadrapada</option>
                                       <option value="Chaitra">Chaitra</option>
                                       <option value="Vaishakha">Vaishakha</option>
                                       <option value="Jyeshtha">Jyeshtha</option>
                                       <option value="Ashadha">Ashadha</option>
                                       <option value="Shravana">Shravana</option>
                                       <option value="Ashvina font-normal text-xs">Ashvina</option>
                                       <option value="Kartika">Kartika</option>
                                       <option value="Margashirsha">Margashirsha</option>
                                       <option value="Pausha">Pausha</option>
                                       <option value="Magha">Magha</option>
                                       <option value="Phalguna">Phalguna</option>
                                     </select>
                                   </div>
                                   <div>
                                     <label className="block text-[10px] mb-1 font-semibold">{selectedLanguage === "kn" ? "ಪಕ್ಷ:" : "Paksha:"}</label>
                                     <select
                                       value={newReminderPaksha}
                                       onChange={(e) => {
                                         setNewReminderPaksha(e.target.value as any);
                                       }}
                                       className={`w-full p-1 border rounded bg-transparent text-[11px]`}
                                     >
                                       <option value="Krishna">Krishna (ಕೃಷ್ಣ ಪಕ್ಷ)</option>
                                       <option value="Shukla">Shukla (ಶುಕ್ಲ ಪಕ್ಷ)</option>
                                     </select>
                                   </div>
                                 </div>

                                 <div>
                                   <label className="block text-[10px] mb-1 font-semibold">{selectedLanguage === "kn" ? "ತಿಥಿ:" : "Tithi:"}</label>
                                   <select
                                     value={newReminderTithi}
                                     onChange={(e) => setNewReminderTithi(e.target.value)}
                                     className={`w-full p-1 border rounded bg-transparent text-[11px]`}
                                   >
                                     <option value="Pratipada">Pratipada (ಪ್ರಥಮಾ / ಏಕಾದಿ)</option>
                                     <option value="Dwitiya">Dwitiya (ದ್ವಿತೀಯಾ)</option>
                                     <option value="Tritiya">Tritiya (ತೃತೀಯಾ)</option>
                                     <option value="Chaturthi">Chaturthi (ಚತುರ್ಥಿ)</option>
                                     <option value="Panchami">Panchami (ಪಂಚಮಿ)</option>
                                     <option value="Shashti">Shashti (ಷಷ್ಠಿ)</option>
                                     <option value="Saptami">Saptami (ಸಪ್ತಮಿ)</option>
                                     <option value="Ashtami">Ashtami (ಅಷ್ಟಮಿ)</option>
                                     <option value="Navami">Navami (ನವಮಿ)</option>
                                     <option value="Dashami">Dashami (ದಶಮಿ)</option>
                                     <option value="Ekadashi">Ekadashi (ಏಕಾದಶಿ)</option>
                                     <option value="Dvadashi">Dvadashi (ದ್ವಾದಶಿ)</option>
                                     <option value="Trayodashi">Trayodashi (ತ್ರಯೋದಶಿ)</option>
                                     <option value="Chaturdashi">Chaturdashi (ಚತುರ್ದಶಿ)</option>
                                     <option value="Amavasya">Amavasya (ಅಮಾವಾಸ್ಯೆ)</option>
                                     <option value="Pournima">Pournima (ಪೂರ್ಣಿಮಾ)</option>
                                   </select>
                                 </div>
                              </div>

                              <div>
                                <label className="block font-bold mb-1 opacity-80">{selectedLanguage === "kn" ? "ಟಿಪ್ಪಣಿಗಳು / ದರ್ಸೆ ವಿವರ:" : "Special Ritual Notes:"}</label>
                                <textarea 
                                  value={newReminderNotes}
                                  onChange={(e) => setNewReminderNotes(e.target.value)}
                                  className={`w-full p-2 border rounded-lg ${isDarkMode ? "bg-[#1E1410] border-[#423429]" : "bg-white border-[#DCD3C1]"}`}
                                  placeholder="E.g. Place black sesame of top quality & black dharbha."
                                />
                              </div>

                              <div className="flex gap-2">
                                <button 
                                  type="submit"
                                  className="flex-1 bg-[#8B0000] hover:bg-[#a30000] text-white py-2 rounded-lg font-bold cursor-pointer"
                                >
                                  💾 {selectedLanguage === "kn" ? "ಖಚಿತಪಡಿಸಿ ಉಳಿಸಿ" : "Submit & Save"}
                                </button>
                                {remembranceTithis.length > 0 && (
                                  <button 
                                    type="button"
                                    onClick={() => setIsAddingReminder(false)}
                                    className="px-3 border text-gray-500 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer"
                                  >
                                    Cancel
                                  </button>
                                )}
                              </div>
                            </form>
                          ) : (
                            /* Reminders listing */
                            <div className="space-y-4">
                              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                                {remembranceTithis.map((rem: any) => (
                                  <div 
                                    key={rem.id}
                                    className={`p-3 rounded-xl border relative text-left transition-all ${rem.isCompleted ? "opacity-60 bg-green-500/5 border-green-500/20" : (isDarkMode ? "bg-[#1E1511] border-[#3F3027] hover:border-amber-400" : "bg-white border-[#EADFCB] hover:border-[#8B0000] shadow-sm")}`}
                                  >
                                    <button 
                                      type="button"
                                      onClick={() => handleDeleteReminder(rem.id)}
                                      className="absolute top-2 right-2 text-red-500 hover:text-red-700 p-1.5 rounded hover:bg-red-500/10 cursor-pointer"
                                      title="Delete reminder"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                    
                                    <h5 className="font-serif font-black text-sm text-[#8B4513] dark:text-[#E99F5E] truncate max-w-[80%]">
                                      {rem.ancestorName}
                                    </h5>
                                    <p className="font-bold text-[10px] text-[#8B0000] dark:text-amber-500 capitalize mb-1">
                                      {rem.relationship} • {rem.dateString}
                                    </p>
                                    
                                    <div className="my-1.5 p-1.5 rounded bg-amber-500/5 border border-dashed border-amber-500/20 text-[10px] dark:text-[#C6B6A5]">
                                      <span className="font-bold text-amber-900 dark:text-amber-300">Luni-Solar Align:</span> {rem.lunarMonth} • {rem.paksha} • {rem.tithi}
                                    </div>
                                    
                                    {rem.notes && (
                                      <p className="opacity-80 italic my-1 text-[11px] truncate text-slate-600 dark:text-[#A69984]">
                                        "{rem.notes}"
                                      </p>
                                    )}
                                    
                                    {/* Action Guidance based on Tithi details */}
                                    <div className="mt-2 text-[10px] text-[#8B4513] dark:text-[#E99F5E] font-serif border-t pt-1.5 border-dashed border-amber-400/20 leading-relaxed text-left">
                                      <strong>🌾 Ritual Prep Checklist:</strong> {getTithiGuideline(rem.lunarMonth, rem.paksha, rem.tithi, selectedLanguage)}
                                    </div>

                                    <hr className="my-1.5 border-dashed border-amber-600/10" />

                                    <div className="flex items-center justify-between">
                                      <button
                                        type="button"
                                        onClick={() => handleToggleCompleted(rem.id)}
                                        className={`flex items-center gap-1 font-bold text-[10px] cursor-pointer ${rem.isCompleted ? "text-green-600 font-black" : "text-gray-500 hover:text-[#8B0000]"}`}
                                      >
                                        <CheckCircle className={`w-3.5 h-3.5 ${rem.isCompleted ? "fill-green-600 text-white" : ""}`} />
                                        {rem.isCompleted ? (selectedLanguage === "kn" ? "ಮುಗಿದಿದೆ" : "Observed") : (selectedLanguage === "kn" ? "ಬಾಕಿ ಆಚರಣೆ" : "Observe Pending")}
                                      </button>
                                      
                                      <button
                                        type="button"
                                        onClick={() => handleTestFireReminder(rem)}
                                        className="text-[10px] font-bold text-amber-700 hover:underline cursor-pointer"
                                      >
                                        Ring Alert 🔔
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                              
                              <button
                                type="button"
                                onClick={() => {
                                  setIsAddingReminder(true);
                                  setNewReminderDate(new Date().toISOString().split("T")[0]);
                                  handleAcousticBell();
                                }}
                                className="w-full bg-amber-100 dark:bg-[#34271E] hover:bg-amber-155 text-amber-900 dark:text-amber-300 font-bold py-2 rounded-xl border border-amber-300/40 text-center flex items-center justify-center gap-2 cursor-pointer text-xs"
                              >
                                <Plus className="w-4 h-4" /> {selectedLanguage === "kn" ? "ಪೂರ್ವಜರ ದಾಖಲೆ ಸೇರಿಸು" : "Register Another Ancestor"}
                              </button>
                            </div>
                          )}
                        </div>
                        
                      </div>

                    </div>

                    {/* Section: Hosting Manual Scroll */}
                    <div className={`p-5 md:p-6 rounded-2xl border leading-relaxed bg-gradient-to-br from-[#1E140F] to-[#120B08] border-[#8B0000] text-[#DCCDBC] text-left mt-6 shadow-xl`}>
                      <div className="flex items-center gap-3 border-b border-amber-600/30 pb-3 mb-4">
                        <span className="text-2xl">📦</span>
                        <div>
                          <h3 className="font-serif font-black text-xs md:text-base text-amber-400">
                            {selectedLanguage === "kn" ? "ಬ್ರಾಹ್ಮಣ ಸಂಸ್ಕಾರ ಗ್ರಂಥ ಕಂಟೇನರ್ ಆತಿಥೇಯ ಮಾರ್ಗದರ್ಶಿ" : "Brahmana Samskara Grantha Production Hosting Manual"}
                          </h3>
                          <p className="text-[10px] text-[#A69984] font-sans uppercase tracking-wider block">
                            PRO FULL-STACK BUNDLE CONFIGURATION • PORT 3000 INGRESS Routing
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-xs leading-relaxed mb-4 opacity-90 font-sans">
                        {selectedLanguage === "kn" 
                          ? "ಈ ಧರ್ಮಶಾಸ್ತ್ರ ತಂತ್ರಾಂಶವನ್ನು ಕ್ಲೌಡ್ ತಂತ್ರಜ್ಞಾನದಲ್ಲಿ ಅತ್ಯಂತ ಸುಲಭವಾಗಿ ಲೈವ್ ಸರ್ವರ್ ರೂಪಕ್ಕೆ ತರಬಹುದು. ನಾವು ಪ್ರತ್ಯೇಕ ಡಿಪ್ลಾಯ್‌ಮೆಂಟ್ ಡಾಕ್ಯುಮೆಂಟ್ (DEPLOYMENT.md) ಫೈಲ್ ತಯಾರಿಸಿದ್ದೇವೆ."
                          : "This full-stack scriptural app and Tithi planner compiles with a unified Node script. We have created a physical deployment file (DEPLOYMENT.md) at your server root containing all copyable build commands."}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
                        <div className="p-3 rounded-xl bg-black/40 border border-amber-500/10 space-y-2">
                          <span className="font-bold text-amber-500 block font-serif">1. Build Package:</span>
                          <p className="opacity-80 text-[11px] leading-relaxed select-none">
                            {selectedLanguage === "kn" 
                              ? "ಸರ್ವರ್ ಕೋಡ್ ಹಾಗೂ ರಿಯಾಕ್ಟ್ ವಿಟ್ ಅಸೆಟ್‌ಗಳನ್ನು 'dist/' ಫೋಲ್ಡರ್‌ಗೆ ಕಂಪ್ರೆಸ್ ಮಾಡಲು ಆದೇಶ:"
                              : "Compress React client and Node.js server inside standard folder:"}
                          </p>
                          <code className="block bg-[#120B08] p-1.5 text-red-400 font-mono text-[10px] rounded border border-red-950">npm run build</code>
                        </div>
                        
                        <div className="p-3 rounded-xl bg-black/40 border border-amber-500/10 space-y-2">
                          <span className="font-bold text-amber-500 block font-serif">2. Google Cloud Run (Docker):</span>
                          <p className="opacity-80 text-[11px] leading-relaxed select-none">
                            {selectedLanguage === "kn" 
                              ? "ಪೋರ್ಟ್ 3000 ನಲ್ಲಿ ರನ್ ಮಾಡಲು ನಿಮ್ಮ GCP ಅಕೌಂಟ್‌ಗೆ ಅಪ್ಲೋಡ್ ಮಾಡಲು ಸಿಎಲ್ಐ ಬಳಸಿ:"
                              : "Build and deploy immediately inside a serverless secure container over port 3000:"}
                          </p>
                          <code className="block bg-[#120B08] p-1.5 text-amber-400 font-mono text-[10px] rounded border border-amber-950 overflow-x-auto whitespace-pre-wrap">gcloud run deploy --source . --port 3000</code>
                        </div>
                        
                        <div className="p-3 rounded-xl bg-black/40 border border-amber-500/10 space-y-2">
                          <span className="font-bold text-amber-500 block font-serif">3. Standalone Start (PM2 VPS):</span>
                          <p className="opacity-80 text-[11px] leading-relaxed select-none">
                            {selectedLanguage === "kn" 
                              ? "ಲೈನಕ್ಸ್ ಅಥವಾ AWS EC2 ಸರ್ವರ್‌ಗಳಲ್ಲಿ ಅತ್ಯಂತ ಪರಿಣಾಮಕಾರಿಯಾಗಿ ರನ್ ಮಾಡಲು PM2 ಬಳಸಿ:"
                              : "Run continuously in background on Linux machines, AWS EC2, or DigitalOcean droplet:"}
                          </p>
                          <code className="block bg-[#120B08] p-1.5 text-blue-400 font-mono text-[10px] rounded border border-blue-950">pm2 start dist/server.cjs</code>
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })()}

              {/* --- STANDING EBOOK MAIN DISPLAY --- */}
              {activeCategory !== "scriptures" && activeCategory !== "faq" && activeCategory !== "calculator" && activeCategory !== "priestPOV" && (activeCategory !== "yearly" || yearlySubView === "rites") && displayTopic && (
                <div className="space-y-6">
                  
                  {/* 1. MANTRA / SLOKA SPOTLIGHT CARD */}
                  {displayTopic.sloka && (
                    <section className="relative">
                      <div className={`p-4 md:p-6 rounded-2xl border-2 border-dashed relative shadow-inner overflow-hidden flex flex-col justify-between transition-colors ${isDarkMode ? "bg-[#291F1A] border-[#654E41]" : "bg-[#FAF8F4] border-[#DCD3C1]"}`}>
                        <div className="absolute top-2 right-2 flex gap-2">
                          <button
                            id="speech-sloka-btn"
                            onClick={() => handlePlayVoice(displayTopic.sloka!.sanskrit, "sanskrit")}
                            className={`p-1.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/30 text-[#8B4513] transition-all cursor-pointer ${currentlyPlayingSection === displayTopic.sloka!.sanskrit ? "scale-110 !text-red-600 font-bold" : ""}`}
                            title="Audio Pronunciation Guide"
                          >
                            <Volume2 className="w-5 h-5" />
                          </button>
                        </div>
                        
                        <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#8B0000] dark:text-[#E99F5E] mb-2 block">
                          🕉️ {selectedLanguage === "kn" ? "ಸಂಸ್ಕೃತ ಶ್ಲೋಕ / ಮಂತ್ರ" : "Sanskrit Sloka / Vedic Mantra"}
                        </span>
                        
                        {/* Highlights feature directly hooked into click */}
                        <p 
                          onClick={() => handleAddHighlight(displayTopic.sloka!.sanskrit)}
                          title="Click to highlight or save this verse"
                          className={`${slokaMultiplierClass()} text-center font-serif leading-relaxed italic cursor-pointer p-2 hover:bg-amber-100/40 rounded transition-colors ${highlights.some(h => h.text === displayTopic.sloka!.sanskrit) ? "bg-yellow-200 dark:bg-amber-800/60" : ""}`}
                        >
                          {displayTopic.sloka.sanskrit}
                        </p>

                        <div className={`mt-4 pt-3 border-t border-amber-200/50 text-xs text-left leading-relaxed opacity-90 space-y-2`}>
                          <p><strong className="text-bronze">Transliteration:</strong> {displayTopic.sloka.transliteration}</p>
                          <hr className="border-amber-100/40" />
                          <p>
                            <strong className="text-bronze">{selectedLanguage === "kn" ? "ಶ್ಲೋಕದ ಅನುವಾದ:" : "Translation Context:"}</strong>{" "}
                            {selectedLanguage === "kn" ? displayTopic.sloka.translationKn : displayTopic.sloka.translationEn}
                          </p>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* 2. OVERVIEW PANEL */}
                  <section className="space-y-4 text-left">
                    <div className="space-y-2">
                      <h4 className="font-serif font-bold text-lg text-crimson-primary border-l-4 border-[#8B0000] pl-3">
                        {selectedLanguage === "kn" ? "ವಿವರಣೆ (ಸ್ಥೂಲ ಪರಿಕಲ್ಪನೆ)" : "Overview (Understanding)"}
                      </h4>
                      <p 
                        onClick={() => handleAddHighlight(selectedLanguage === "kn" ? displayTopic.overviewKn : displayTopic.overviewEn)}
                        className={`leading-relaxed text-slate-800 dark:text-slate-200 rounded cursor-pointer p-1 hover:bg-amber-100/20 ${textMultiplierClass()} ${highlights.some(h => h.text === (selectedLanguage === "kn" ? displayTopic.overviewKn : displayTopic.overviewEn)) ? "bg-yellow-100 dark:bg-amber-900/40" : ""}`}
                        title="Click to highlight section"
                      >
                        {selectedLanguage === "kn" ? displayTopic.overviewKn : displayTopic.overviewEn}
                      </p>
                    </div>

                    {/* 2.5 PUJARI LITURGICAL SEQUENCE AND CHECKLIST */}
                    {(displayTopic.priestStepsKn || displayTopic.priestMantras) && (
                      <section className="mt-4 p-5 rounded-2xl border-2 border-amber-600/30 bg-[#FAF7F0]/30 dark:bg-amber-950/10 space-y-4">
                        <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">📿</span>
                            <div>
                              <h4 className="font-serif font-bold text-base md:text-lg text-amber-950 dark:text-amber-300">
                                {selectedLanguage === "kn" ? "ಪುರೋಹಿತ ಸರಣಿ ಕೈಪಿಡಿ (ಪೂಜಾರಿ ದೃಷ್ಟಿಕೋನ)" : "Purohits' Liturgical Sequence (Pujari POV)"}
                              </h4>
                              <p className="text-[10px] uppercase tracking-wider text-amber-750 dark:text-amber-400">
                                {selectedLanguage === "kn" ? "ಅನುಷ್ಠಾನ ಕಾಲದ ಸಕ್ರಿಯ ಹಂತಗಳು ಹಾಗೂ ಮಂತ್ರಗಳು" : "Sequential Steps and Active Site Mantras"}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300">
                            PRIEST MODE
                          </span>
                        </div>

                        {/* Priest Steps */}
                        {displayTopic.priestStepsKn && (
                          <div className="space-y-2">
                            <h5 className="text-xs font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400">
                              {selectedLanguage === "kn" ? "ಕರ್ಮಾನುಷ್ಠಾನ ಹಂತಗಳು (ಹಂತ ಹಂತವಾಗಿ):" : "Liturgical Action Checklist (Step-by-Step):"}
                            </h5>
                            <div className="grid grid-cols-1 gap-2 pl-1">
                              {(selectedLanguage === "kn" ? displayTopic.priestStepsKn : displayTopic.priestStepsEn || displayTopic.priestStepsKn).map((step, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs md:text-sm leading-relaxed p-2.5 rounded-lg bg-white/60 dark:bg-[#1E1612] border border-amber-500/10 shadow-sm">
                                  <span className="text-amber-700 font-bold shrink-0 font-serif">[{idx + 1}]</span>
                                  <span className="opacity-95">{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Priest Mantras */}
                        {displayTopic.priestMantras && displayTopic.priestMantras.length > 0 && (
                          <div className="space-y-3 pt-2">
                            <h5 className="text-xs font-bold uppercase tracking-wider text-[#8B4513] dark:text-amber-400">
                              {selectedLanguage === "kn" ? "ಸ್ಥಳೀಯ ಜಪಕ್ಕೆ ಮುಖ್ಯ ಮಂತ್ರಗಳು:" : "Immediate Chanting Verses:"}
                            </h5>
                            
                            {displayTopic.priestMantras.map((mantra, mIdx) => (
                              <div key={mIdx} className="p-4 rounded-xl border border-amber-600/20 bg-white dark:bg-[#201712] space-y-2 text-left shadow-inner">
                                <div className="flex justify-between items-center bg-[#FAF8F5] dark:bg-black/30 px-3 py-1.5 rounded-lg border-b border-amber-500/10">
                                  <strong className="text-xs font-serif text-amber-950 dark:text-amber-200">
                                    {selectedLanguage === "kn" ? mantra.titleKn : mantra.titleEn}
                                  </strong>
                                  <button 
                                    onClick={() => {
                                      navigator.clipboard.writeText(mantra.sanskrit);
                                      setCopiedStotraId(`priest-m-${mIdx}`);
                                      setTimeout(() => setCopiedStotraId(null), 2000);
                                      handleAcousticBell();
                                    }}
                                    className="text-[10px] font-mono tracking-wider font-bold text-amber-800 dark:text-amber-400 hover:underline px-2.5 py-1 rounded border border-amber-600/20 bg-white dark:bg-black/45 hover:bg-amber-50"
                                  >
                                    {copiedStotraId === `priest-m-${mIdx}` ? "✓ COPIED" : "COPY SANSKRIT"}
                                  </button>
                                </div>
                                <p className="text-base text-center font-serif py-2 text-slate-900 dark:text-white leading-relaxed antialiased font-medium">
                                  {mantra.sanskrit}
                                </p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tracking-wide leading-normal border-t border-dashed border-slate-100 dark:border-slate-800 pt-1.5">
                                  <strong>Phonetic:</strong> {mantra.transliteration}
                                </p>
                                <div className="text-xs p-3 rounded-lg bg-[#FAF5ED] dark:bg-[#251D18] text-amber-950 dark:text-[#E8D4BE] leading-relaxed border-l-4 border-amber-700">
                                  <span className="font-bold">⚠️ {selectedLanguage === "kn" ? "ಪುರೋಹಿತ ಕ್ರಿಯಾ ಸೂತ್ರ:" : "Purohit Instruction:"} </span>
                                  {selectedLanguage === "kn" ? mantra.actionKn : mantra.actionEn}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="pt-2.5 text-[9px] uppercase tracking-wider font-mono text-center text-amber-800/70 dark:text-amber-500/40 border-t border-amber-500/10 select-none">
                          SHASTRIC ACCURACY UNDER RESEARCH BY {RESEARCH_CREDIT.researcherEn} • +91 {RESEARCH_CREDIT.contact}
                        </div>
                      </section>
                    )}

                    {/* 3. PROCEDURE & REQUIRED MATERIALS (IF DAYWISE) */}
                    {displayTopic.procedureKn && (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                        <div className="md:col-span-2 space-y-2">
                          <h4 className="font-serif font-bold text-lg text-crimson-primary border-l-4 border-[#8B0000] pl-3">
                            {selectedLanguage === "kn" ? "ಕರ್ಮ ಅನುಷ್ಠಾನ ಕ್ರಮ" : "Ritual Procedure"}
                          </h4>
                          <p className={`whitespace-pre-line leading-relaxed ${textMultiplierClass()} opacity-90`}>
                            {selectedLanguage === "kn" ? displayTopic.procedureKn : displayTopic.procedureEn}
                          </p>
                        </div>
                        
                        {/* Materials Card */}
                        <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-[#251D19] border-[#423429]" : "bg-[#FAF7F0] border-[#E5DFD3]"}`}>
                          <h5 className="font-serif font-black text-sm text-[#8B4513] dark:text-amber-400 mb-2 uppercase tracking-wide">
                            {selectedLanguage === "kn" ? "ಅಗತ್ಯ ಪೂಜಾ ಸಾಮಗ್ರಿಗಳು" : "Required Materials"}
                          </h5>
                          <ul className="space-y-1 text-xs md:text-sm list-disc pl-4 text-[#5C4F44] dark:text-[#DFD0BE] text-left">
                            {selectedLanguage === "kn" 
                              ? displayTopic.materialsKn?.map((m, i) => <li key={i}>{m}</li>)
                              : displayTopic.materialsEn?.map((m, i) => <li key={i}>{m}</li>)
                            }
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* 4. PHILOSOPHICAL WHY */}
                    <div className="space-y-2 pt-2">
                      <h4 className="font-serif font-bold text-lg text-crimson-primary border-l-4 border-[#8B0000] pl-3">
                        {selectedLanguage === "kn" ? "ಯಾಕೆ ಮಾಡಬೇಕು? (ಭೌತಿಕ ಹಾಗು ಆಧ್ಯಾತ್ಮಿಕ ಹಿನ್ನೆಲೆ)" : "Philosophical / Metaphysical Why?"}
                      </h4>
                      <p className={`leading-relaxed italic opacity-90 ${textMultiplierClass()}`}>
                        {selectedLanguage === "kn" ? displayTopic.whyKn : displayTopic.whyEn}
                      </p>
                    </div>

                    {/* 5. NOTES AND REGIONAL VARIATIONS */}
                    {displayTopic.regionalVariationsKn && (
                      <div className={`p-4 rounded-xl text-xs leading-relaxed border mt-2 transition-colors ${isDarkMode ? "bg-[#1E1714] border-[#443329]" : "bg-[#FAF9F5] border-[#E8DFD7]"}`}>
                        <strong className="text-amber-600 block mb-1">
                          🎭 {selectedLanguage === "kn" ? "ಪ್ರಾದೇಶಿಕ ಹಾಗು ಶಾಖಾ ಭಿನ್ನತೆಗಳು:" : "Regional & Branch Variations:"}
                        </strong>
                        {selectedLanguage === "kn" ? displayTopic.regionalVariationsKn : displayTopic.regionalVariationsEn}
                      </div>
                    )}

                    {/* Meta scriptural source footer */}
                    <div className="pt-2 text-[11px] uppercase tracking-wider text-right font-mono opacity-60">
                      Source: {selectedLanguage === "kn" ? displayTopic.sourceKn : displayTopic.sourceEn}
                    </div>

                  </section>

                  {/* NOTE TAKING INTERACTIVE AREA FOR PREPARING EXPOSITORY WRITEUPS */}
                  <div className={`mt-6 p-4 rounded-2xl border ${isDarkMode ? "bg-[#1E1613] border-[#49392F]" : "bg-[#FAF8F5] border-[#EADFCB]"}`}>
                    <label htmlFor="user-notes-area" className="text-xs font-bold uppercase tracking-widest text-[#8B4513] dark:text-[#EADFCB] mb-2 block flex items-center gap-2">
                      <FileText className="w-4 h-4 text-[#8B0000]" />
                      {selectedLanguage === "kn" ? "ನನ್ನ ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿಗಳು (ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಯುತ್ತದೆ)" : "My Personal Study Notes (Persists Offline)"}
                    </label>
                    <textarea
                      id="user-notes-area"
                      rows={3}
                      value={activeNoteText}
                      onChange={(e) => setActiveNoteText(e.target.value)}
                      placeholder={selectedLanguage === "kn" ? "ಶ್ಲೋಕದ ತಾತ್ಪರ್ಯ, ಕುಟುಂಬದ ಆಚರಣೆಗಳನ್ನು ಇಲ್ಲಿ ಬರೆದಿಡಿ..." : "Jot down your custom family traditions, notes from elders or references..."}
                      className={`w-full p-3 rounded-lg text-sm transition-colors border focus:outline-none ${isDarkMode ? "bg-[#2A1E19] border-[#4F3F34] text-white focus:border-amber-400" : "bg-white border-[#DCD3C1] text-[#2D241E] focus:border-[#8B0000]"}`}
                    />
                    <div className="flex justify-end gap-2 mt-2">
                      <button
                        id="save-notes-btn"
                        onClick={handleSaveNote}
                        className="bg-[#8B0000] hover:bg-red-800 text-white text-xs font-bold px-4 py-2 rounded-lg py-1.5 transition-colors cursor-pointer"
                      >
                        {selectedLanguage === "kn" ? "ಉಳಿಸಿ" : "Save Notes"}
                      </button>
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* KINDLE-STYLE PAGE CONTROLLER & NAVIGATION */}
            {activeCategory !== "scriptures" && activeCategory !== "faq" && activeCategory !== "calculator" && activeCategory !== "priestPOV" && (activeCategory !== "yearly" || yearlySubView === "rites") && (
              <div className="mt-8 pt-4 border-t flex flex-col sm:flex-row gap-4 items-center justify-between opacity-95">
                <div className="flex gap-4">
                  
                  {/* Share button tool */}
                  <button 
                    onClick={() => {
                      const shareTitle = selectedLanguage === "kn" ? displayTopic.titleKn : displayTopic.titleEn;
                      alert(`Copyable link or text for sharing generated!\n\n"${shareTitle}" is cached on your browser.`);
                    }}
                    className="flex items-center gap-2 text-xs font-bold hover:text-[#8B0000]"
                  >
                    <Share2 className="w-4 h-4" /> SHARE TOPIC
                  </button>

                  {/* Trigger voice synthesis reading key explanations */}
                  <button 
                    onClick={() => {
                      const spokenExplain = selectedLanguage === "kn" ? displayTopic.whyKn : displayTopic.whyEn;
                      handlePlayVoice(spokenExplain, "explanation");
                    }} 
                    className="flex items-center gap-2 text-xs font-bold hover:text-[#8B0000] transition-colors"
                  >
                    <span>🔊</span> {isPlayingAudio ? "STOP AUDIO" : "AUDIO COMMENTARY"}
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    id="prev-page-btn"
                    disabled={currentTopicIndex === 0}
                    onClick={() => {
                      setCurrentTopicIndex(p => Math.max(0, p - 1));
                      handleAcousticBell();
                    }}
                    className="px-3 py-2 rounded-lg flex items-center gap-1 hover:bg-amber-100 dark:hover:bg-[#342721] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>PREV PAGE</span>
                  </button>

                  <span className="text-xs font-semibold">
                    Page {currentTopicIndex + 1} of {currentCategoryTopics.length}
                  </span>

                  <button 
                    id="next-page-btn"
                    disabled={currentTopicIndex === currentCategoryTopics.length - 1}
                    onClick={() => {
                      setCurrentTopicIndex(p => Math.min(currentCategoryTopics.length - 1, p + 1));
                      handleAcousticBell();
                    }}
                    className="px-3 py-2 rounded-lg flex items-center gap-1 hover:bg-amber-100 dark:hover:bg-[#342721] disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                  >
                    <span>NEXT PAGE</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

          </div>
        </section>

        {/* COLUMN 3: GENERAL INTERACTIVE TIMELINE & DETAILED CHATBOT WINDOW (Right Column Widgets) */}
        <aside className={`w-full lg:w-72 p-4 lg:p-6 lg:border-l flex flex-col gap-6 transition-colors ${isDarkMode ? "bg-[#1B120F] border-[#3F3127]" : "bg-white border-[#E5DFD3]"}`}>
          
          {/* A. 13-DAY IMMERSIVE PROCESS TIMELINE NAVIGATION */}
          <div className={`p-4 rounded-2xl border text-left ${isDarkMode ? "bg-[#291F1A] border-[#392E26]" : "bg-[#F9F6F0] border-[#E8DFD3]"}`}>
            <h4 className="text-xs font-sans font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8B0000] animate-pulse"></span>
              {selectedLanguage === "kn" ? "ಅಂತ್ಯೇಷ್ಟಿ ದಿನಚರಿ (೧೩ ದಿನಗಳು)" : "Timeline (13 Rites)"}
            </h4>
            
            {/* Quick timeline scroller nodes */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {Array.from({ length: 13 }).map((_, dIndex) => {
                const dayNum = dIndex + 1;
                // find mapped item in list
                const assocTopic = EBOOK_TOPICS.find((t) => t.category === "daywise" && t.day === dayNum);
                const isCurrentActive = displayTopic?.category === "daywise" && displayTopic?.day === dayNum;
                const isRead = readingProgress[assocTopic?.id || ""] === 100;

                return (
                  <button
                    key={dayNum}
                    onClick={() => {
                      if (assocTopic) {
                        setActiveCategory("daywise");
                        const matchedIdx = EBOOK_TOPICS.filter(t => t.category === "daywise").findIndex(t => t.id === assocTopic.id);
                        if (matchedIdx > -1) {
                          setCurrentTopicIndex(matchedIdx);
                        }
                        handleAcousticBell();
                      } else {
                        alert("Detailed lesson page is currently in progress of syncing.");
                      }
                    }}
                    className={`h-9 rounded-lg flex flex-col items-center justify-center text-xs font-mono font-bold transition-all relative cursor-pointer ${isCurrentActive ? "bg-[#8B0000] text-white ring-2 ring-amber-400 scale-105" : (isRead ? "bg-amber-100 hover:bg-amber-200 dark:bg-[#4E3F35] text-[#8B4513] dark:text-amber-200" : "bg-white hover:bg-gray-100 dark:bg-[#201815] border border-gray-200 dark:border-gray-800 shadow-sm")}`}
                    title={`Day ${dayNum} - ${assocTopic ? assocTopic.titleEn : "Ritual"}`}
                  >
                    <span>D{dayNum}</span>
                    {isRead && <span className="absolute bottom-0 w-1.5 h-1.5 rounded-full bg-[#8B0000]"></span>}
                  </button>
                );
              })}
            </div>
            
            <p className="text-[10px] text-[#A69984] font-medium tracking-wide">
              * Click any node to open that specific Antyeshti Day rite lesson sequence.
            </p>
          </div>

          {/* B. GRANTHA AI ASSISTANT EMBEDDED WIDGET */}
          <div className={`p-4 rounded-2xl border text-left flex flex-col flex-1 min-h-[300px] lg:min-h-0 ${isDarkMode ? "bg-[#251B17] border-[#443329]" : "bg-white border-[#E5DFD3] shadow-sm"}`}>
            
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-[#8B4513] dark:text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#8B0000]" />
                Ask Grantha AI
              </h4>
              <button 
                onClick={() => setChatMessages(prev => [prev[0]])}
                className="text-[9px] uppercase tracking-wider text-red-500 hover:underline cursor-pointer"
                title="Clear current stream history"
              >
                Clear Chats
              </button>
            </div>

            {/* Chatbox messages scroll stream */}
            <div className="flex-1 overflow-y-auto mb-3 space-y-3.5 pr-1 max-h-72 lg:max-h-none">
              {chatMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`p-2.5 rounded-xl text-xs leading-relaxed ${msg.sender === "user" ? "bg-amber-100/60 dark:bg-[#3B2C24] text-right font-medium self-end block" : "bg-gray-50 dark:bg-[#1E1714] text-left block"}`}
                >
                  <span className={`block font-mono text-[9px] uppercase tracking-wider mb-1 opacity-60 ${msg.sender === "user" ? "text-right" : "text-left"}`}>
                    {msg.sender === "user" ? "Me (Sutra Seeker)" : "Grantha Scholar AI"}
                  </span>
                  <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                </div>
              ))}
              
              {isChatLoading && (
                <div className="text-left bg-gray-50 dark:bg-[#1E1714] p-3 rounded-xl animate-pulse text-xs">
                  <span className="block font-mono text-[9px] uppercase tracking-wider mb-1 opacity-60">Grantha Scholar AI</span>
                  Translating Sanskrit Sutras and compiling references...
                </div>
              )}
            </div>

            {/* Quick shortcut tags */}
            <div className="flex flex-wrap gap-1 mb-2.5">
              <button 
                onClick={() => setChatInput("Explain Sapindikarana (Day 12)")}
                className="text-[10px] bg-amber-50 dark:bg-[#342721] p-1.5 px-2 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer"
              >
                Day 12?
              </button>
              <button 
                onClick={() => setChatInput("Why do we offer Pinda rice balls?")}
                className="text-[10px] bg-amber-50 dark:bg-[#342721] p-1.5 px-2 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer"
              >
                Why Pinda?
              </button>
              <button 
                onClick={() => setChatInput("What is the meaning of Shraddha?")}
                className="text-[10px] bg-amber-50 dark:bg-[#342721] p-1.5 px-2 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer"
              >
                Shraddha?
              </button>
            </div>

            {/* Chatbox Input interface */}
            <div className="relative">
              <input
                id="chat-input-box"
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendChatMessage()}
                placeholder={selectedLanguage === "kn" ? "ವಿಧಿಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನಿಸಿ..." : "Ask regarding ritual science..."}
                className={`w-full bg-gray-100 dark:bg-[#201815] border-none rounded-full px-4 py-2.5 text-xs pr-10 focus:ring-1 focus:ring-[#8B0000] outline-none`}
              />
              <button 
                id="submit-chat-btn"
                onClick={handleSendChatMessage}
                className="absolute right-2 top-2 text-white bg-[#8B0000] hover:bg-red-800 w-6 h-6 rounded-full flex items-center justify-center shadow-sm cursor-pointer"
              >
                →
              </button>
            </div>
            <p className="text-[9px] opacity-70 italic text-center mt-2 leading-tight">
              AI provides educational support; consult family purohitas for definitive rulings.
            </p>
          </div>

        </aside>

      </main>

      {/* FOOTER & OFFLINE SYSTEM PORT */}
      <footer className="h-auto md:h-11 bg-[#2D241E] text-[#FDFBF7] flex flex-col md:flex-row items-center justify-between px-4 md:px-8 py-3 md:py-0 text-[10px] uppercase tracking-[0.2em] font-sans transition-colors gap-3 md:gap-0">
        <div className="flex flex-wrap gap-4 md:gap-6 justify-center">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-ping"></span>
            Status: <span className="text-[#FFD700] ml-0.5 underline">Offline-Enabled</span>
          </span>
          <span>Indexed Assets: June 24, 2026</span>
          <span className="hidden lg:inline">• Powered by local IndexedDB cache</span>
        </div>
        
        <div className="text-center md:text-right opacity-85 leading-relaxed text-[9px] sm:text-[10px] space-y-1">
          <span className="block font-medium tracking-normal md:tracking-wider text-amber-400 font-sans normal-case">
            🔍 Designed after research by: <strong>Surya Prakash Puranik</strong> (Contact: +91 6361204908)
          </span>
          <span className="block">Note: Brahmin rituals differ significantly by family lineage, Shakha, and localized practices (Siddhanta).</span>
        </div>
      </footer>

    </div>
  );
}
