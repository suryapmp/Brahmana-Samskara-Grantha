/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Topic } from "../types";

export const RESEARCH_CREDIT = {
  researcherKn: "ಸೂರ್ಯ ಪ್ರಕಾಶ್ ಪುರಾಣಿಕ್",
  researcherEn: "Surya Prakash Puranik",
  contact: "6361204908",
  notesKn: "ಶ್ರೀ ಸೂರ್ಯ ಪ್ರಕಾಶ್ ಪುರಾಣಿಕ್ ಅವರ ತಲಸ್ಪರ್ಶಿ ಧರ್ಮಶಾಸ್ತ್ರ ಸಂಶೋಧನೆ ಹಾಗೂ ಮಾರ್ಗದರ್ಶನದ ಮೇರೆಗೆ ಸಿದ್ಧಪಡಿಸಲಾದ ಪೌರೋಹಿತ್ಯ ದರ್ಪಣ ಕೈಪಿಡಿ.",
  notesEn: "Designed and structured after extensive Shastric research and guidance by Surya Prakash Puranik."
};

export const EBOOK_TOPICS: Topic[] = [
  // --- BASICS ---
  {
    id: "basic-soul-atman",
    titleKn: "ಆತ್ಮ ಮತ್ತು ಮರಣದ ಪರಿಭಾವನೆ",
    titleEn: "Atman and the Concept of Transition",
    category: "basics",
    estimatedReading: 4,
    briefKn: "ಸನಾತನ ಧರ್ಮದಲ್ಲಿ ಆತ್ಮನ ಅಮರತ್ವ ಮತ್ತು ಶರೀರ ಬದಲಾವಣೆಯ ಸಿದ್ಧಾಂತ.",
    briefEn: "The immortal nature of Atman and the spiritual journey beyond the physical body.",
    sloka: {
      sanskrit: "न जायते म्रियते वा कदाचिन्\nनायं भूत्वा भविता वा न भूयः।\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे॥",
      transliteration: "na jāyate mriyate vā kadācin\nnāyaṁ bhūtvā bhavitā vā na bhūyaḥ |\najo nityaḥ śāśvato'yaṁ purāṇo\ndo'yaṁ purāṇo\nn hanyate hanyamāne śarīre ||",
      translationKn: "ಆತ್ಮನು ಎಂದಿಗೂ ಹುಟ್ಟುವುದಿಲ್ಲ, ಸಾಯುವುದೂ ಇಲ್ಲ. ಜನಿಸಿ ಮತ್ತೆ ಇಲ್ಲವಾಗುವವನಲ್ಲ. ಜನ್ಮರಹಿತನೂ, ನಿತ್ಯನೂ, ಶಾಶ್ವತನೂ, ಪುರಾತನನೂ ಆದ ಈತನು ಶರೀರವು ನಾಶವಾದರೂ ನಶಿಸುವುದಿಲ್ಲ.",
      translationEn: "The Atman is neither born, nor does it die at any time; nor having once been, does it again cease to be. It is unborn, eternal, permanent, and ancient. It is not destroyed when the body is destroyed.",
      meaningKn: "ಭಗವದ್ಗೀತೆಯ ಈ ಶ್ಲೋಕವು ನಮಗೆ ಭೌತಿಕ ದೇಹ ಮತ್ತು ಚೇತನದ ನಡುವಿನ ವ್ಯತ್ಯಾಸವನ್ನು ಕಲಿಸುತ್ತದೆ. ಅಂತ್ಯಸಂಸ್ಕಾರವು ಕೇವಲ ನಶ್ವರ ದೇಹಕ್ಕೇ ಹೊರತು ನಿತ್ಯನಾದ ಆತ್ಮನಿಗಲ್ಲ.",
      meaningEn: "This verse from Bhagavad Gita (2.20) establishes that post-death rites are performed to aid the transition of the physical elements, while the core soul remains eternal."
    },
    overviewKn: "ಹಿಂದೂ ಸಂಪ್ರದಾಯದಲ್ಲಿ ಮರಣವು ವಿನಾಶವಲ್ಲ, ಅದೊಂದು ಸುದೀರ್ಘ ಆಧ್ಯಾತ್ಮಿಕ ಪ್ರಯಾಣದ ಸಂಕ್ರಮಣ ಕಾಲ. ಜೀವಾತ್ಮನು ಹಳೆಯ ಬಟ್ಟೆಗಳನ್ನು ಕಳಚಿ ಹೊಸ ಬಟ್ಟೆಗಳನ್ನು ಧರಿಸುವಂತೆ ಭೌತಿಕ ಶರೀರವನ್ನು ತ್ಯಜಿಸಿ ಸೂಕ್ಷ್ಮ ಶರೀರದೊಂದಿಗೆ (Sukshma Sharira) ಪ್ರಯಾಣ ಬೆಳೆಸುತ್ತಾನೆ.",
    overviewEn: "In Sanatana Dharma, death is not an end but a profound transition. The individual soul (Atman) sheds the physical body (Sthula Sharira) while retaining the subtle body (Sukshma Sharira), which carries impressions of karma.",
    whyKn: "ಭೌತಿಕ ದೇಹದ ಮೇಲಿನ ಮೋಹ ಕಳಚಲು ಮತ್ತು ಸೂಕ್ಷ್ಮ ಶರೀರದ ಮುಂದಿನ ಸೂಕ್ತ ಲೋಕಗಳ ಗಮನಕ್ಕೆ ಅಗತ್ಯ ಶಕ್ತಿಯನ್ನು ಸಂಸ್ಕಾರಗಳ ಮೂಲಕ ತುಂಬಲು ಈ ವಿಧಿಗಳನ್ನು ಮಾಡಲಾಗುತ್ತದೆ.",
    whyEn: "Rituals dissolve the earthly attachments of the subtle body, providing the metaphysical energy required to journey through the realms and transition from a roaming spirit (Preta) to an honored ancestor (Pitru).",
    sourceKn: "ಭಗವದ್ಗೀತಾ ಅಧ್ಯಾಯ ೨, ಗರುಡ ಪುರಾಣ ಪ್ರೇತಕಾಂಡ",
    sourceEn: "Bhagavad Gita Chapter 2, Garuda Purana - Preta Khanda",
    regionalVariationsKn: "ಎಲ್ಲಾ ಪದ್ಧತಿಗಳಲ್ಲೂ ಆತ್ಮನ ಅಮರತ್ವ ಒಪ್ಪಲ್ಪಟ್ಟಿದೆ. ಆದರೆ ಅದ್ವೈತ ಮತ್ತು ದ್ವೈತ ದರ್ಶನಗಳು ಮುಕ್ತಿಯ ಸ್ವರೂಪವನ್ನು ಭಿನ್ನವಾಗಿ ನಿರೂಪಿಸುತ್ತವೆ.",
    regionalVariationsEn: "While Advaita views transition as merging into Brahman, Dvaita emphasizes the soul's journey under the supreme direction of Lord Vishnu."
  },
  {
    id: "basic-antyeshti",
    titleKn: "ಅಂತ್ಯೇಷ್ಟಿ ಸಂಸ್ಕಾರ ಪರಿಚಯ",
    titleEn: "Introduction to Antyeshti",
    category: "basics",
    estimatedReading: 5,
    briefKn: "ಹದಿನಾರನೇ ಸಂಸ್ಕಾರವಾದ ಅಂತ್ಯೇಷ್ಟಿಯ ಮೂಲ ತತ್ವಗಳು ಮತ್ತು ಹಿನ್ನೆಲೆ.",
    briefEn: "The philosophy and significance of the 16th and final sacrament of human life.",
    sloka: {
      sanskrit: "अस्माद्वै त्वमजायथा अयं त्वदधि जायताम्।\nअसौ स्वर्गाय लोकाय स्वाहेति॥",
      transliteration: "asmād vai tvam ajāyathā ayaṁ tvadadhi jāyatām |\nasau svargāya lokāya svāheti ||",
      translationKn: "ನೀನು ಈತನಿಂದಲೇ ಹುಟ್ಟಿದೆ, ಈಗ ಈತನು ನಿನ್ನಲ್ಲಿ ಲೀನನಾಗುತ್ತಿದ್ದಾನೆ. ಇವನು ಸ್ವರ್ಗಲೋಕವನ್ನು ಪಡೆಯಲಿ, ಸ್ವಾಹಾ!",
      translationEn: "From him you were created, may he now be dissolved in you. May he attain the heavenly worlds, Svaha!",
      meaningKn: "ಚಿತಾಗ್ನಿಗೆ ಶರೀರವನ್ನು ಅರ್ಪಿಸುವಾಗ ಹೇಳುವ ವೇದ ಮಂತ್ರ. ಪಂಚಭೂತಗಳಿಂದ ಬಂದ ದೇಹವನ್ನು ಪುನಃ ಪಂಚಭೂತಗಳಲ್ಲೇ ವಿಲೀನಗೊಳಿಸುವುದು ಇದರ ಉದ್ದೇಶ.",
      meaningEn: "This Vedic mantra chanted during cremation represents returning the physical constitution back to the cosmic fire, wishing for the spiritual progress of the deceased."
    },
    overviewKn: "ಮನುಷ್ಯನಿಗೆ ಜನನದಿಂದ ಮರಣದವರೆಗೆ ಶಾಸ್ತ್ರಗಳು ೧೬ ಪ್ರಮುಖ ಸಂಸ್ಕಾರಗಳನ್ನು ನಿರೂಪಿಸಿವೆ. ಅದರಲ್ಲಿ ಕೊನೆಯದೇ ಅಂತ್ಯೇಷ್ಟಿ ಅಥವಾ ದಹನ ಕ್ರಿಯೆ. ಇಷ್ಟಿ ಎಂದರೆ ಯಜ್ಞ. ಅಂತ್ಯೇಷ್ಟಿ ಎಂದರೆ ಜೀವನದ ಅಂತಿಮ ಯಜ್ಞ. ಇಲ್ಲಿ ವ್ಯಕ್ತಿಯ ಕಳೇಬರವನ್ನು ಅಗ್ನಿಗೆ ಹವಿಸ್ಸನ್ನಾಗಿ ಅರ್ಪಿಸಲಾಗುತ್ತದೆ. ಭೌತಿಕ ಕಾಯವು ಪೃಥ್ವಿ, ಜಲ, ತೇಜಸ್ಸು, ವಾಯು ಮತ್ತು ಆಕಾಶ ಎಂಬ ಪಂಚಭೂತಗಳಲ್ಲಿ ಸಮರಸಗೊಳ್ಳುತ್ತದೆ.",
    overviewEn: "In the Vedic tradition, human life is sanctified through 16 major ceremonies (Samskaras). Antyeshti is the last. 'Ishti' means sacrifice or Yajna. Thus, Antyeshti is the final offering of one's physical vehicle into the sacred fire (Agni), returning the borrowing elements back to Mother Nature.",
    whyKn: "ಶರೀರದ ಅಶುದ್ಧತೆಯನ್ನು ಕಳೆದು ಪುಣ್ಯಲೋಕ ಪ್ರಾಪ್ತಿಗೆ ಹಾದಿ ಮಾಡಿಕೊಡಲು ಅಗ್ನಿಸಂಸ್ಕಾರ ಅನಿವಾರ್ಯ.",
    whyEn: "Fire acts as a divine purifier, severing physical cellular bonds completely so the soul does not hover near its dead body due to attachment.",
    sourceKn: "ಯಜುರ್ವೇದ ಬ್ರಾಹ್ಮಣ भाग, ಆಶ್ವಲಾಯನ ಗೃಹ್ಯಸೂತ್ರ",
    sourceEn: "Yajur Veda Brahmana, Ashvalayana Grihya Sutras"
  },

  // --- DAY-WISE ---
  {
    id: "day-1",
    day: 1,
    titleKn: "ದಿನ ೧: ದಹನ ಕ್ರಿಯೆ ಮತ್ತು ಪ್ರಾರಬ್ಧ",
    titleEn: "Day 1: Dahana Kriya (Cremation)",
    category: "daywise",
    estimatedReading: 6,
    briefKn: "ಶರೀರ ದಹನ, ಪ್ರಾಣೋತ್ಕ್ರಮಣ ವಿಧಿಗಳು ಹಾಗೂ ಸೂತಕದ ನಿಯಮಗಳು.",
    briefEn: "The transition ritual, fire offering, and commencement of immediate impurity (Sutaka).",
    sloka: {
      sanskrit: "क्रव्यादमग्निं प्रहिणोमि दूरं यमराज्यं गच्छतु रिप्रवाहः।\nइहैवायमितरो जातवेदा देवेभ्यो हव्यं वहतु प्रजानन्॥",
      transliteration: "kravyādam agniṁ prahiṇomi dūraṁ yamarājyaṁ gacchatu ripravāhaḥ |\nihaivāyam itaro jātavedā devebhyo havyaṁ vahatu prajānan ||",
      translationKn: "ಮೃತದೇಹವನ್ನು ಭಕ್ಷಿಸುವ ಲೌಕಿಕ ಅಗ್ನಿಯನ್ನು ದೂರ ಕಳುಹಿಸುತ್ತೇವೆ. ಅದು ಕಲ್ಮಶಗಳನ್ನು ಯಮರಾಜ್ಯಕ್ಕೆ ಒಯ್ಯಲಿ. ಶುದ್ಧ ಯಜ್ಞಾಗ್ನಿಯು ದೇವತೆಗಳಿಗೆ ಹವಿಸ್ಸನು ತಲುಪಿಸಲಿ.",
      translationEn: "I send the flesh-consuming fire to a distance. May it carry the impurities to the realm of Death. May the benevolent fire remain here and guide the offerings to the divine.",
      meaningKn: "ಚಿತಾ ರೋಹಣದ ಸಮಯದಲ್ಲಿ ಲೌಕಿಕ ರೂಪದ ತಾಪವನ್ನು ಕಳೆದು ಅಲೌಕಿಕ ಉನ್ನತಿಗೆ ಹೋಮಾದಿಗಳನ್ನು ಪ್ರತಿನಿಧಿಸುವ ಮಂತ್ರ.",
      meaningEn: "This Rigvedic mantra distinguishes the physical consuming fire from the spiritual sacrificial vehicle, guiding the transition from earth to the higher states."
    },
    overviewKn: "ಮೊದಲನೆಯ ದಿನ ಪ್ರಾಣೋತ್ಕ್ರಮಣವಾಗುತ್ತಿದ್ದಂತೆ ಶವ ಸಂಸ್ಕಾರಕ್ಕೆ ಸಿದ್ಧತೆ ಆರಂಭವಾಗುತ್ತದೆ. ಮೃತರ ಹಿರಿಯ ಮಗ ಅಥವಾ ಅರ್ಹ ಕರ್ತೃ ಶಾಸ್ತ್ರೋಕ್ತವಾಗಿ ಸ್ನಾನ ಮಾಡಿ, ದರ್ಭೆ ಹಿಡಿದು, ಅಪಸವ್ಯ ರೀತಿಯಲ್ಲಿ ಸಂಕಲ್ಪ ಮಾಡುತ್ತಾನೆ. ಗಂಗಾಜಲ ತರ್ಪಣ ನೀಡಿ ಪವಿತ್ರ ಕಾಷ್ಠಗಳಿಂದ ಚಿತೆಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ, ಜಲಕುಂಭ ಒಡೆದು ಅಗ್ನಿಸ್ಪರ್ಶ ಮಾಡಲಾಗುತ್ತದೆ. ಅಂದಿನಿಂದ ಹತ್ತು ದಿನಗಳ ತೀವ್ರ ಆಶೌಚ (ಸೂತಕ/ಅಶುಚಿಗೊಳಿಸುವಿಕೆ) ಆಚರಣೆಗೆ ಬರುತ್ತದೆ.",
    overviewEn: "On the first day, immediately following physical demise, preparations are made for cremation. The chief mourner (Karta) purifies himself and makes the sacred vow (Sankalpa). Water from holy rivers like Ganga is offered. A clay water-pot (Jala-Kumbha) is pierced, circled around the departed, and broken to represent the physical departure, followed by lighting the funeral pyre.",
    procedureKn: "೧. ದೇಹ ಪ್ರಕ್ಷಾಲನೆ ಮತ್ತು ಗೋಪಿಚಂದನ/ತಿಲಕ ಧಾರಣೆ.\n೨. ಶರ್ಯಾತರ್ಪಣ ಮತ್ತು ಕರ್ತೃವಿನಿಂದ ಚಿತಾಗ್ನಿ ಸ್ಪರ್ಶ.\n೩. ಜಲಘಟ ಭಂಜನ ಕ್ರಿಯೆ.\n೪. ಮನೆಗೆ ಹಿಂತಿರುಗಿ ಬೇವೂ-ಬೆಲ್ಲ ಸೇವನೆ, ದೀಪಾರಾಧನೆ ಮತ್ತು ನಗ್ನಪ್ರಚ್ಛಾದನ ಶ್ರಾದ್ಧ.",
    procedureEn: "1. Washing the body and application of sacred clay/sandalwood pastes.\n2. Pathheya Shraddha and formal lighting of the pyre by the chief agent.\n3. Jala-Ghata Bhanjana (breaking of the water vessel to symbolise finite life closure).\n4. Lighting of a single oil lamp ('Nagna-Pracchadana Lamp') on the spot of demise.",
    materialsKn: ["ಪವಿತ್ರ ಸಮಿಧೆಗಳು / ಕಟ್ಟಿಗೆ", "ತುಪ್ಪ", "ಕಳಶ", "ಎಳ್ಳು", "ದರ್ಭೆ", "ಮಣ್ಣಿನ ಕುಡಿಕೆ"],
    materialsEn: ["Sandalwood/Mango fire logs", "Clarified butter (Ghee)", "Earthen clay pot", "Black Sesame seeds", "Dharba grass", "White cotton shroud"],
    whyKn: "ಜಲ ಘಟವನ್ನು ಭೇದಿಸುವುದು ದೇಹದಲ್ಲಿನ ಪ್ರಾಣವಾಯು ಜಲತತ್ವಗಳೊಂದಿಗೆ ಶಾಶ್ವತವಾಗಿ ಭಿನ್ನವಾಗಿದೆ ಎಂಬುದಕ್ಕೆ ಸಾಂಕೇತಿಕ ನಿದರ್ಶನ.",
    whyEn: "Breaking the water-pot symbolizes that the individual shell is broken; the water inside (representing the life force) merges back into the continuous global ocean.",
    sourceKn: "ಋಗ್ವೇದ ೧೦ನೇ ಮಂಡಲ, ಗರುಡ ಪುರಾಣ",
    sourceEn: "Rigveda Mandala 10, Garuda Purana - Preta Khanda",
    regionalVariationsKn: "ಸ್ಮಾರ್ತರು ಹಾಗೂ ಮಾಧ್ವರು ಮೊದಲ ದಿನ ಪಿಂಡ ಪ್ರದಾನವನ್ನು ಸ್ಮಶಾನದಲ್ಲೇ ಆರಂಭಿಸುತ್ತಾರೆ, ಆದರೆ ಕೆಲ ವೈಷ್ಣವ ಪದ್ಧತಿಗಳಲ್ಲಿ ಇದನ್ನು ಮನೆಯ ಹೊರಗಿನ ಅಂಗಳದಲ್ಲಿ ಮಾಡಲಾಗುತ್ತದೆ.",
    regionalVariationsEn: "Smartha and Madhwa groups begin the primary Preta-Pinda offerings right at the cremation ground or temporary outer sheds, whereas Sri Vaishnavas may wait until specific intermediate coordinates.",
    
    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ಪ್ರಾಯಶ್ಚಿತ್ತ ಸಂಕಲ್ಪ ಮತ್ತು ದಶದಾನ ಮಂತ್ರ ಪಠಣ.",
      "೨. ದೇಹೋತ್ಕ್ರಮಣ ಕಾಲದ ಮಂತ್ರ ಹಾಗು ಹರಿನಾಮ ಸ್ಮರಣೆ ಮಾಡಿಸುವುದು.",
      "೩. ಸ್ಮಶಾನ ಭೂಮಿಯಲ್ಲಿ ಶವ ಸಂಸ್ಕಾರದ ನಿವೇಶನ ಭೂಮಿ ಪೂಜೆ (ಚಿತಾ ಭೂಮಿ ಪ್ರಾರ್ಥನೆ).",
      "೪. ಅಗ್ನಿ ಸಿದ್ಧತೆ ಮತ್ತು ಚಿತಾರೋಹಣ (ಅಗ್ನಿ ಪ್ರದಕ್ಷಿಣ ಮತ್ತು ತರ್ಪಣ ಸೇಚನೆ).",
      "೫. ಜಲಘಟ ಭಂಜನೆ ಮಂತ್ರ ಮತ್ತು ಮನೆ ಮೂಲೆಗಳಲ್ಲಿ ಧ್ರುವದೀಪ ಸ್ಥಾಪನೆ."
    ],
    priestStepsEn: [
      "1. Prayashchitta Sankalpa and chanting of Dasha-Dana mantras for cosmic absolute exit.",
      "2. Chanting transit chants near the body and invoking Vishnu Sahasranama.",
      "3. Purifying the cremation ground with Bhoomi Pooja formulas (Smashana Shodhana).",
      "4. Lighting the pyro with specialized Agni Pradakshina and initial sesame-water streams.",
      "5. Breaking the Jala-Ghata and establishing the 'Nagna-Pracchadana Lamp' indoors."
    ],
    priestMantras: [
      {
        titleKn: "ಚಿತಾಗ್ನಿ ಆವಾಹನೆ ಮತ್ತು ಅಗ್ನಿಸ್ಪರ್ಶ ಮಂತ್ರ",
        titleEn: "Agni Sparsha Mantra (Pyre Consecration)",
        sanskrit: "ॐ अस्मात्त्वमधिजातोऽसि त्वदयं जायतां पुनः।\nसौ स्वर्गाय लोकाय स्वाहेति॥",
        transliteration: "om asmāt tvam adhi jāto'si tvad ayaṁ jāyatāṁ punaḥ |\nsau svargāya lokāya svāheti ||",
        actionKn: "ಕರ್ತೃವಿನ ಕೈಗೆ ಅಗ್ನಿಜ್ಯೋತಿಯನ್ನು ಕೊಟ್ಟು ಚಿತೆಗೆ ಅಗ್ನಿಸ್ಪರ್ಶ ಮಾಡಿಸುವಾಗ ಪಠಿಸಿರಿ.",
        actionEn: "Chant this when directing the chief mourner (Karta) to light the wood pile near the head of the deceased."
      },
      {
        titleKn: "ಜಲಕುಂಭ ಭಂಜನ ಮತ್ತು ಸ್ರವಂತಿ ಮಂತ್ರ",
        titleEn: "Jala Kumbha Sukta (Breaking the Earthen Pot)",
        sanskrit: "ॐ अयमुदಕಕುಂಭಃ ಪ್ರಸೇವಿತೋ ವ್ಯಕ್ತೋ ದೇವಾನ್ ಗಚ್ಛತು ನಿರ್ವ್ರಣಃ।\nಸ್ಥೂಲ ದೇಹಂ ಪರಿತ್ಯಜ್ಯ ದಿವ್ಯ ಲೋಕೇ ಮಹೀಯತಾಮ್॥",
        transliteration: "om ayam udaka-kumbhaḥ prasevito vyakto devān gacchatu nirvraṇaḥ |\nsthūla dehaṁ parityajya divya loke mahīyatām ||",
        actionKn: "ಕರ್ತೃವು ಚಿತೆಯ ಸುತ್ತಲೂ ಮೂರು ಪ್ರದಕ್ಷಿಣೆ ಬಂದು ಹಿಂಬದಿಯಿಂದ ಮಡಕೆ ಒಡೆಯುವಾಗ ಪಠಿಸಿರಿ.",
        actionEn: "Guide the Karta to encircle the pyre carrying the dripping pot; chant as he drops it behind him."
      }
    ]
  },
  {
    id: "day-2",
    day: 2,
    titleKn: "ದಿನ ೨: ಸಂಚಯನ (ಅಸ್ಥಿ ಸಂಗ್ರಹಣ)",
    titleEn: "Day 2: Sanchayana (Bone Gathering)",
    category: "daywise",
    estimatedReading: 4,
    briefKn: "ಚಿತಾ ಭಸ್ಮ ಮತ್ತು ಪ್ರೇತ ತತ್ವ ಸಂಚಯನ ವಿಧಿಗಳು.",
    briefEn: "The collection of ash and bone fragments for sacred immersion.",
    sloka: {
      sanskrit: "सं गच्छस्व पितृभिः सं यमेनाभिहितेन सुकृतेन च।\nहित्वायावद्यं पुनरस्तमेहि सं गच्छस्व तन्वा सुवर्चाः॥",
      transliteration: "sam gacchasva pitṛbhiḥ sam yamenābhihitena sukṛtena ca |\nhitvāyāvadyāṁ punar astam ehi sam gacchasva tanvā suvarcāḥ ||",
      translationKn: "ಪیتೃಗಳೊಡನೆ ಕೂಡು, ಯಮನ ನಿಯಂತ್ರಣ ಹಾಗೂ ನಿನ್ನ ಸುಕೃತ ಫಲಗಳನ್ನು ಹೊಂದು. ದೋಷಗಳನ್ನು ಇಲ್ಲೇ ಬಿಟ್ಟು ಪುನಃ ಮನೆಗೆ ಬಾ, ತೇಜಸ್ವಿಯಾದ ಸೂಕ್ಷ್ಮ ಶರೀರವನ್ನು ಹೊಂದು.",
      translationEn: "Meet the ancestors, meet with Yama, and attain the rewards of your righteous deeds. Leaving behind all imperfections, return and assume a luminous spiritual form.",
      meaningKn: "ಅಸ್ಥಿಗಳನ್ನು ಮಣ್ಣಿನಿಂದ ತೆಗೆದು ಪುಣ್ಯ ನದಿಗಳಲ್ಲಿ ಮುಳುಗಿಸುವ ಮುನ್ನ ಪಠಿಸುವ ಭವಿಷ್ಯದ ದಾರಿದೀಪ ಮಂತ್ರ.",
      meaningEn: "Recited while recovering bones, asking the soul to shake off biological dross and rise with spiritual luster."
    },
    overviewKn: "ಎರಡನೆಯ ದಿನ ಅಥವಾ ಮೂರನೆಯ ದಿನ ಅಸ್ಥಿವಿಸರ್ಜನೆಗಾಗಿ ಸಂಚಯನ ಮಾಡಲಾಗುತ್ತದೆ. ಚಿತಾ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ ಕ್ಷೀರ ಮತ್ತು ಜಲದಿಂದ ಚಿತೆಯನ್ನು ತಂಪಾಗಿಸಿ, ಅಸ್ಥಿ ಶೇಷಗಳನ್ನು ಭಕ್ತಿಪೂರ್ವಕವಾಗಿ ಆಯ್ದುಕೊಂಡು ಕಲಶದಲ್ಲಿ ತುಂಬಲಾಗುತ್ತದೆ. ಇದನ್ನು ಪುಣ್ಯನದಿಗಳಲ್ಲಿ ವಿಸರ್ಜನೆ ಮಾಡಲು ಒಯ್ಯಲಾಗುತ್ತದೆ.",
    overviewEn: "Usually performed on Day 2 or 3, Sanchayana involves gathering the leftover bone fragments (Asthi) and holy ash from the crematorium. The cooling is initiated with milk and holy water (Ksheera-Sinchana). The gathered essence is placed in an earthen vessel for water immersion (Asthi Visarjana) in sacred rivers.",
    procedureKn: "೧. ಚಿತಾಭೂಮಿಗೆ ಹಾಲು ನೀರೆರೆದು ಶೀತಲೀಕರಣ.\n೨. ಅಸ್ಥಿಗಳನ್ನು ಬೇರ್ಪಡಿಸಿ ಆಯ್ದುಕೊಳ್ಳುವುದು.\n೩. ಪಂಚಗವ್ಯ ಹಾಗೂ ಗಂಗಾಜಲದಿಂದ ಪ್ರೋಕ್ಷಣೆ.\n೪. ಸೂಕ್ತ ತರ್ಪಣ ಮತ್ತು ಭಸ್ಮ ನದಿ ವಿಸರ್ಜನೆ.",
    procedureEn: "1. Cooling of the pyre using milk and pure water mixtures.\n2. Respectfully hand-picking pristine bone remnants with wooden tongs.\n3. Purification with Panchagavya (5 holy cow products) and Ganga water.\n4. Immersion of remains in a nearby running stream or sea.",
    materialsKn: ["ಹಾಲು", "ಎಣ್ಣೆಕಾಳುಗಳು", "ಮಕ್ಕಳ ಮಣ್ಣಿನ ಮಡಕೆ", "ಶ್ರೀಗಂಧ ಲೇಪ"],
    materialsEn: ["Raw cow milk", "Earthen vessel or bio-bag", "Sandalwood paste", "Holy water (Ganga jal)"],
    whyKn: "ಅಸ್ಥಿಗಳು ನದಿ ನೀರಿನಲ್ಲಿ ಕರಗುವವರೆಗೂ ಮೃತರ ಸೂಕ್ಷ್ಮ ಶರೀರಕ್ಕೆ ಶಾಂತಿ ಸಿಗುವುದಿಲ್ಲ ಎಂಬ ನಂಬಿಕೆಯಿದೆ.",
    whyEn: "As long as the physical bone residues are swept by holy waters, scriptures say the soul resides peacefully in Brahmaloka.",
    sourceKn: "ಬೋಧಾಯನ ಪಿತೃಮೇಧ ಸೂತ್ರ",
    sourceEn: "Bodhayana Pitrumedha Sutras",
    regionalVariationsKn: "ಕರಾವಳಿಯ ಕಂಬಳಗದ್ದೆ ಅಥವಾ ತೀರ್ಥಕ್ಷೇತ್ರಗಳಲ್ಲಿ ಅಸ್ಥಿಯನ್ನು ತಕ್ಷಣವೇ ಒಯ್ದು ವಿಸರ್ಜಿಸುತ್ತಾರೆ.",
    regionalVariationsEn: "In coastal Karnataka, bones are immediately transported to Gokarna, Varadaraja Puram, or Kaveri Triveni Sangama for deep immersion rituals.",

    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ಚಿತಾಸ್ಥಳಕ್ಕೆ ಹೋಗಿ ಮ್ಲೇಚ್ಛ ನಿವಾರಣೆ ಮತ್ತು ಪುಣ್ಯಹೋದಕ ಪ್ರೋಕ್ಷಣೆ.",
      "೨. ಪಂಚಗವ್ಯ ಮಿಶ್ರಿತ ಹಾಲಿನಿಂದ ಚಿತೆಯನ್ನು ಶಾಂತಿಗೊಳಿಸುವುಹು (ಕ್ಷೀರ ಪ್ರೇಕ್ಷಣ).",
      "೩. ಮೃತರ ಅಸ್ಥಿ ಶೇಷಗಳನ್ನು ಪವಿತ್ರವಾಗಿ ಕಲಶದಲ್ಲಿ ಆಯುವುದು (ಅಸ್ಥಿ ಚಯನ).",
      "೪. ಅಸ್ಥಿ ಕಲಶ ದೇವ ಆರಾಧನೆ ಮತ್ತು ವಿಸರ್ಜನಾ ಸಂಕಲ್ಪ ಮಂತ್ರಗಳು."
    ],
    priestStepsEn: [
      "1. Arriving at the pyre, driving away negative elements, and sprinkling holy pure water.",
      "2. Consecrated milk cooling prayers (Ksheera Sechana) over the residue grains.",
      "3. Extracting the white major bone fragments with wood tweezers into a container (Asthi Chayana).",
      "4. Kalasha prayers of bones and establishing the vows for river deposition (Visarjana)."
    ],
    priestMantras: [
      {
        titleKn: "ಚಿತಾ ಶೀತಲೀಕರಣ ಮಹಾ ಮಂತ್ರ",
        titleEn: "Pyre Cooling Prayer (Ksheera-Sinchana)",
        sanskrit: "ॐ शीतले शीतलाय नमः। अमृते अमृतेश्वरी।\nमयि तच्छीतलं कृत्वा अमुकं भुवि मुञ्चतु॥ ",
        transliteration: "om śītale śītalāya namaḥ | amṛte amṛteśvarī |\nmayi tac chītalaṁ kṛtvā amukaṁ bhuvi muñcatu ||",
        actionKn: "ಚಿತೆಯ ಮೇಲೆ ಹಸಿ ಹಾಲನ್ನು ಸಿಂಪಡಿಸುತ್ತ ಈ ಮಂತ್ರವನ್ನು ೧೦ ಬಾರಿ ಉಚ್ಚರಿಸಿ ಪ್ರಕ್ಷಾಲನೆ ಮಾಡಿರಿ.",
        actionEn: "Pour raw milk gently through a flower bud onto the hot ash bed while reciting."
      }
    ]
  },
  {
    id: "day-3",
    day: 3,
    titleKn: "ದಿನ ೩: ಶೈಶವ ಪಿಂಡಾಲಯ ಮತ್ತು ಶಿಲಾ ಸ್ಥಾಪನೆ",
    titleEn: "Day 3: Udaka Shanti & Sthapana of the Sacred Stones",
    category: "daywise",
    estimatedReading: 5,
    briefKn: "ಪ್ರೇತಶಿಲಾ ಸ್ಥಾಪನೆ ಮತ್ತು ತರ್ಪಣದ ಪ್ರಾರಂಭ.",
    briefEn: "The invocation of the temporary spiritual anchor stones (Preta-Shila) for daily water rites.",
    sloka: {
      sanskrit: "आ धूर्ष्व स्म प्र पथा मयि रमस्व।\nअस्मिन् प्रतिष्ठितो भव॥",
      transliteration: "ā dhūrṣva sma pra pathā mayi ramasva |\nasmin pratiṣṭhito bhava ||",
      translationKn: "ಈ ಕಲ್ಲಿನಲ್ಲಿ ನೆಲೆಸು, ನಾವು ನೀಡುವ ಜಲ ಮತ್ತು ಪಿಂಡಗಳನ್ನು ಸ್ವೀಕರಿಸಿ ನಮಗೆ ಪ್ರಸನ್ನನಾಗು.",
      translationEn: "Abide in this stone for these 10 days; accept the nourishing waters and food we lay for your journey.",
      meaningKn: "ಮೃತರ ಪ್ರತಿನಿಧಿಯಾಗಿ 'ಪ್ರೇತ ಶಿಲೆ' ಎಂಬ ದೇವತಾರೂಪೀ ಗುರುತಿನ ಕಲ್ಲನ್ನು ಸ್ಥಾಪಿಸುವ ಸಮಯದಲ್ಲಿ ಹೇಳುವ ಮಂತ್ರ.",
      meaningEn: "This mantra anchors the gaseous, unstable state of the Preta (departed spirit) into a physical medium (Preta-Shilas) to receive nourishment."
    },
    overviewKn: "ಮೂರನೇ ದಿನ ಎರಡು ಶಿಲೆಗಳನ್ನು (ಕಲ್ಲುಗಳನ್ನು) ಪ್ರತಿಷ್ಠಾಪಿಸಲಾಗುತ್ತದೆ. ಒಂದನ್ನು ಮನೆಯ ಹೊರಗೆ ಹಾಗೂ ಇನ್ನೊಂದನ್ನು ಜಲಮೂಲದ ಹತ್ತಿರ ಸ್ಥಾಪಿಸಲಾಗುತ್ತದೆ. ಈ ಕಲ್ಲಿನಲ್ಲಿ ಮೃತರ ಪ್ರೇತಶಕ್ತಿಯನ್ನು ಆವಾಹಿಸಿ ದಿನವೂ 'ವಾಸೋದಕ' ಮತ್ತು ಯವೋದಕ ತರ್ಪಣಗಳನ್ನು ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ. ಇದು ಹತ್ತು ದಿನಗಳವರೆಗೆ ನಿಯಮಿತವಾಗಿ ನಡೆಯುತ್ತದೆ.",
    overviewEn: "On the third day, two smooth stones representing the departed (Preta-Shilas) are selected and anchored. One represents the ancestral transition and is placed near water or under a tree. For the next ten days, the family feeds this focal point with water and black sesame (Tarpana) and a daily ball of rice (Pinda).",
    procedureKn: "೧. ಶುದ್ಧವಾದ ಎರಡು ದುಂಡನೆಯ ಶಿಲೆಗಳ ಆಯ್ಕೆ.\n೨. ದರ್ಭೆಯ ಮೇಲೆ ಪ್ರೇತರ ಸಂಪ್ರೋಕ್ಷಣೆ ಮತ್ತು ಶಿಲಾ ಸ್ಥಾಪನೆ.\n೩. ತಿಲತರ್ಪಣ ಮತ್ತು ಕ್ಷೀರ ಸೇಚನೆ.",
    procedureEn: "1. Finding two clean, natural river stones.\n2. Sanctifying them on clean Dharba grass clusters.\n3. Daily Tilodaka (Sesame water) and Vasodaka (clothes water juice) offerings.",
    materialsKn: ["ಎರಡು ನಯವಾದ ಶಿಲೆಗಳು", "ಯವ ಧಾನ್ಯ", "ಕಪ್ಪು ಎಳ್ಳು", "ಹೊಸ ವಸ್ತ್ರದ ನಾರು"],
    materialsEn: ["Two smooth river stones (Shilas)", "Barley seeds (Yava)", "Black sesame", "Torn white thread from new dhoti"],
    whyKn: "ಆಯಾ ದಿನದ ಸೂಕ್ಷ್ಮದೇಹದ ಪ್ರಕ್ಷಾಲನೆಗಾಗಿ ಈ ಕಲ್ಲುಗಳನ್ನು ಆಧಾರವನ್ನಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ. ಸೂಕ್ಷ್ಮ ಶರೀರವು ಗಾಳಿಯಂತೆ ಪ್ರವಹಿಸುವುದರಿಂದ ಅದಕ್ಕೆ ಭೌತಿಕ ಆಧಾರ ಬೇಕಾಗುತ್ತದೆ.",
    whyEn: "The ghost and subtle body (Sukshma Sharira) are volatile and lack a physical nervous system. The Shila serves as a temporary sensory receiving station.",
    sourceKn: "ಯಜುರ್ವೇದ ಸೂತ್ರಾವಳಿ",
    sourceEn: "Yajurveda Sutravahi, Ashvalayana.",
    regionalVariationsKn: "ಕೆಲವು ಮನೆಗಳಲ್ಲಿ ಇದನ್ನು 'ಕಲ್ಮನೆ' ಅಥವಾ ಸಣ್ಣ ಗುಡಿಸಲು ಕಟ್ಟಿ ಅದರೊಳಗೆ ಇಡುತ್ತಾರೆ.",
    regionalVariationsEn: "Some Iyengar groups construct a tiny sand structure (Kallu Mane) to protect the stones from scavengers and weather.",

    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ದರ್ಭೆ ಹಾಸಿ ರೇಖಾತನ ಮಾಡುವುದು.",
      "೨. ನಯವಾದ ಎರಡು ಶಿಲೆಗಳ ಆಯ್ಕೆ ಹಾಗು ಪ್ರಾಣಪ್ರತಿಷ್ಠೆ.",
      "೩. ಶಿಲೆಗಳಿಗೆ ವಾಯುವ್ಯ ದಿಶೆಯಲ್ಲಿ ದೀಪ ಹಚ್ಚುವುದು.",
      "೪. ವಾಸೋದಕ ತರ್ಪಣ ಮತ್ತು ಕ್ಷೀರ ಸೇಚನೆಯ ಪ್ರಾರಂಭಿಕ ಸಂಕಲ್ಪಗಳು."
    ],
    priestStepsEn: [
      "1. Drawing boundary lines on sand with Kusha grass roots.",
      "2. Summoning the Preta spirit into two sleek anchor river stones.",
      "3. Lighting of single oil wick pointing Northwest to guide directions.",
      "4. Sankalpa of daily clothes-juice water (Vasodaka) and sesame tila grains."
    ],
    priestMantras: [
      {
        titleKn: "ಪ್ರೇತಶಿಲಾ ಆವಾಹನೆ ಮತ್ತು ಆಸನ ಮಂತ್ರ",
        titleEn: "Preta-Shila Ahavana (Anchoring the Soul)",
        sanskrit: "ॐ अत्र संनिहितो भव। अमुकगोत्र प्रेत!\nइमं शिलासनं गृह्ण वन्द्यो भव प्रतिष्ठितः॥",
        transliteration: "om atra saṁnihito bhava | amukagotra preta! |\nimaṁ śilāsanaṁ gṛhṇa vandyo bhava pratiṣṭhitaḥ ||",
        actionKn: "ಕಲ್ಲುಗಳಲ್ಲಿ ಪ್ರೇತನ ಗೋತ್ರ ನುಡಿದು ಆವಾಹಿಸುವಾಗ ದರ್ಭೆ ಮತ್ತು ತುಳಸಿ ನೀರಿನಿಂದ ಪ್ರೋಕ್ಷಿಸಿರಿ.",
        actionEn: "Recite while dropping whole black sesame and water onto the stones to seat the spirit."
      }
    ]
  },
  {
    id: "day-4-9",
    day: 4,
    titleKn: "ದಿನ ೪ ರಿಂದ ೯: ನವಶ್ರಾದ್ಧ ಮತ್ತು ವಾಸೋದಕ ತರ್ಪಣ",
    titleEn: "Days 4 to 9: Nava-Shraddha and Daily Nourishment",
    category: "daywise",
    estimatedReading: 5,
    briefKn: "ದೈನಂದಿನ ಪಿಂಡಪ್ರದಾನಗಳು ಮತ್ತು ಹಂತಹಂತವಾಗಿ ಇಂದ್ರಿಯಗಳ ಪುನರ್ನಿಮಾಣ.",
    briefEn: "Daily quiet Pinda sacrifices assisting the formation of the transitional body.",
    sloka: {
      sanskrit: "उदीरतामवर उत्परास उन्मध्यमाः पितर उग्ररूपाः।\nअसुं य ईयुरवृका ऋतज्ञास्ते नोऽवन्तु पितरो हवेषु॥",
      transliteration: "udīratām avara utparāsa unmadhyamāḥ pitara ugrarūpāḥ |\nasuṁ ya īyur avṛkā ṛtajñās te no'vantu pitaro haveṣu ||",
      translationKn: "ಪ್ರೇತ ಸ್ತರದಲ್ಲಿರುವ, ಮಧ್ಯಮ ಮತ್ತು ಉತ್ತಮ ಲೋಕದ ಹಿರಿಯರೇ ಎದ್ದೇಳಿ. ನಿಮಗೆ ಅರ್ಪಿಸುವ ಜಲಾನ್ನಗಳನ್ನು ಸ್ವೀಕರಿಸಿ ನಮ್ಮನ್ನು ರಕ್ಷಿಸಿ.",
      translationEn: "May the lower, middle, and higher ancestors rise. May those who have departed in truth protect us in these invocations.",
      meaningKn: "ಪಿತೃ ಲೋಕದ ಗಡಿಗಳಲ್ಲಿ ಮೃತರ ಯಜ್ಞ ಭಾಗವನ್ನು ಭದ್ರಪಡಿಸಲು ದಿನಂಪ್ರತಿ ಬೇಡುವ ಮಂತ್ರಗಳು.",
      meaningEn: "Chanted during daily Pinda distribution, validating the food allocation for the expanding intermediate spirit."
    },
    overviewKn: "ದಿನ ೪ ರಿಂದ ೯ ರ ಅವಧಿಯನ್ನು ನವಶ್ರಾದ್ಧ ಕಾಲ ಎನ್ನಲಾಗುತ್ತದೆ. ಪ್ರತಿದಿನ ಕರ್ತೃವಿನಿಂದ ಅಪಸವ್ಯವಾಗಿ ಮಡಿಕೆಗಳಲ್ಲಿ ಜಲ ತುಂಬಿ ಶಿಲೆಯ ಮೇಲೆ ಅರ್ಪಿಸಲಾಗುತ್ತದೆ. ಪ್ರತಿ ದಿನಕ್ಕೊಂದು ಪ್ರೇತಪಿಂಡ ಕೊಡಲಾಗುತ್ತದೆ. ಶಾಸ್ತ್ರಗಳ ಪ್ರಕಾರ, ಮೊದಲನೇ ಪಿಂದದಿಂದ ತಲೆ, ಎರಡನೆಯದರಿಂದ ಕಣ್ಣುಗಳು, ಮೂರನೆಯದರಿಂದ ಹೃದಯ ಹೀಗೆ ಒಂದೊಂದು ದಿನವೂ ಒಂದೊಂದು ಅಂಗಾಂಗಗಳ ಸೂಕ್ಷ್ಮ ಸಂಸ್ಕಾರ ನಡೆದು ನವಗ್ರಹ ದೋಷ ನಿವಾರಣೆಯಾಗುತ್ತದೆ.",
    overviewEn: "From Day 4 to Day 9, the quiet period of the 'Nava-Shraddha' is observed. Each day's offering has a biological and cosmological correlation. According to spiritual anatomy, the daily rice ball strengthens specific spiritual faculties: Day 4 rebuilds motor senses (Pranas), Day 5 structures major arteries, Day 6 builds vital heat, Day 7 creates speech channels.",
    procedureKn: "೧. ಪ್ರತಿದಿನ ಪ್ರಾತಃಕಾಲದ ಕೇಶ ಮುಂಡನವಿಲ್ಲದ ಸ್ನಾನ.\n೨. ಪ್ರೇತಪಿಂಡ ಸಂಕಲ್ಪ ಮತ್ತು ಪೂಜೆ.\n೩. ಶಿಲೆಗಳಿಗೆ ವಾಸೋದಕ ಪ್ರಧಾನ.",
    procedureEn: "1. Ritual morning bath without active soap but using sesame oil tracks.\n2. Making a single compressed Pinda of raw rice flour/mashed banana.\n3. Draping wet threads of cotton cloth onto the Preta Shilas.",
    materialsKn: ["ಅಕ್ಕಿ ಹಿಟ್ಟು", "ಎಳ್ಳು", "ದರ್ಭೆ", "ದೀಪದ ಎಣ್ಣೆ"],
    materialsEn: ["Raw rice flour", "Sesame", "Kusha grass", "Single cotton wick lamps"],
    whyKn: "ಈ ಆರು ದಿನಗಳ ಶಾಸ್ತ್ರವಿಧಾನಗಳು ಜೀವರಾಶಿಗೆ ಪ್ರಕೃತಿಯ ಮೂಗು, ಕಿವಿ, ಜೀವ ರಕ್ತನಾಳಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಲು ಅಗತ್ಯ ಶಕ್ತಿ ಕೊಡುತ್ತವೆ ಎಂದು ಶ್ರುತಿ ತಿಳಿಸುತ್ತದೆ.",
    whyEn: "These days build spiritual muscles, ensuring the raw disembodied spirit is fully crystallized with an intermediate form called 'Ativahika Sharira' to endure transition.",
    sourceKn: "ಯಜ್ಞವಲ್ಕ್ಯ ಸ್ಮೃತಿ, ಕಾರಿಕಾವಳಿ",
    sourceEn: "Yajnavalkya Smriti, Pitru Karika",
    regionalVariationsKn: "ಹವ್ಯಕರು ಮತ್ತು ಶಿವಳ್ಳಿ ಬ್ರಾಹ್ಮಣರಲ್ಲಿ ನವಶ್ರಾದ್ಧಗಳನ್ನು ಒಟ್ಟಿಗೆ ೧೦ನೇ ದಿನದೊಳಗೆ ಅನುಕೂಲಕ್ಕೆ ತಕ್ಕಂತೆ ಜೋಡಿಸಿ ಆಚರಿಸುವ ಸಂಪ್ರದಾಯವೂ ಜಾರಿಯಲ್ಲಿದೆ.",
    regionalVariationsEn: "Some groups consolidate these intermediate days into minor compound sessions if priests are unavailable, though the sequential daily offering is highly lauded.",

    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ನಿತ್ಯ ಪ್ರೇತ ಕರ್ಮಗಳ ಅಪಸವ್ಯ ಸಂಕಲ್ಪ ಪಠಣ.",
      "೨. ತಿಲೋದಕ ತರ್ಪಣ ಎಳ್ಳು ಮತ್ತು ಜಾವದ ಧಾನ್ಯಗಳಿಂದ ಮಾಡಿಸುವುದು (ಪ್ರತಿದಿನ ೩ ಬೊಗಸೆ).",
      "೩. ಹೊಸ ಧೋತಿಯ ಹರಿದ ಸುಕ್ಕುಗಳಿಂದ ವಾಸೋದಕ ಲಭ್ಯತೆ ಕಲ್ಪಿಸುವುದು.",
      "೪. ಪ್ರತ್ಯೇಕ ದಿನದ ಪಿಂಡಪ್ರದಾನ (ಎಲಾ ಅಂಗಾಂಗಳ ಮರುಜನ್ಮ ಶೃಷ್ಟಿಗೆ)."
    ],
    priestStepsEn: [
      "1. Apasavya Sankalpa (shifting raw threat to left shoulder) daily.",
      "2. 3 handfuls of Tilodaka water poured precisely over the stones.",
      "3. Vasodaka offering: Squeezing clean wet cloth fibers over the stones.",
      "4. Daily Pinda offering focused on restoring spatial senses (Anganyasa)."
    ],
    priestMantras: [
      {
        titleKn: "ದೈನಂದಿನ ವಾಸೋದಕ ಅರ್ಪಣಾ ಮಂತ್ರ",
        titleEn: "Vasodaka Pradana Mantra (Cloth Essence Offering)",
        sanskrit: "ॐ वस्त्र निष्पीडनोदಕವೇತೇ ಯಾವದ್ಯಮುತ್ಪನ್ನ ತಾಂ ತಸ್ಮೈ।\nಅಮುಕಗೋತ್ರಾಯ ಪ್ರೇತಾಯ ವಾಸೋದಕಂ ಮಮ ದದಾಮಿ ಸರ್ವದಾ॥",
        transliteration: "om vastra niṣpīḍanodaka-vete yāvad yamutpanna tāṁ tasmai |\namukagotrāya pretāya vāsodakaṁ mama dadāmi sarvadā ||",
        actionKn: "ಒದ್ದೆ ವಸ್ತ್ರವನ್ನು ಹಿಂಡಿ ಕಲ್ಲಿಗೆ ಜಲಬಿಡುವಾಗ ಈ ಮಂತ್ರವನ್ನು ೩ ಬಾರಿ ಪುನರಾವರ್ತಿಸಿರಿ.",
        actionEn: "Instruct the Karta to squeeze a wet cotton scrap over the rock while praying."
      }
    ]
  },
  {
    id: "day-10",
    day: 10,
    titleKn: "ದಿನ ೧೦: ಪ್ರಭೂತಬಲಿ ಮತ್ತು ಕೇಶಮುಂಡನ ವಿಧಿ",
    titleEn: "Day 10: Prabhuta-Bali & Extreme Purification",
    category: "daywise",
    estimatedReading: 6,
    briefKn: "ಸೂತಕದ ಮುಕ್ತಾಯದ ಹಂತ, ಪ್ರಭೂತಬಲಿ ಮತ್ತು ಜ್ಞಾತಿಗಳ ಕಡಲ ಸ್ನಾನ.",
    briefEn: "The end of physical containment, extreme hair tonsure (Vapana), and large food array (Prabhuta-bali).",
    sloka: {
      sanskrit: "आपो हि ष्ठा मयोभुवस्ता न ऊर्जे दधातन।\nमहे रणाय चक्षसे॥",
      transliteration: "āpo hi ṣṭhā mayobhuvas tā na ūrje dadhātana |\nmahe raṇāya cakṣase ||",
      translationKn: "ಪವಿತ್ರ ಜಲವೇ, ನೀನು ನಮಗೆ ಶಕ್ತಿ ಮತ್ತು ಶಾಂತಿಯನ್ನು ನೀಡು. ನಮ್ಮನ್ನು ಕಾಡುವ ದುಃಖ ಮತ್ತು ಮಾಲಿನ್ಯಗಳನ್ನು ತೊಳೆಯಿರಿ.",
      translationEn: "O Gods of Water, you are the source of joy. Grant us nourishment so we may behold great beauty and divine wisdom.",
      meaningKn: "ಹತ್ತನೇ ದಿನದ ಕಠಿಣ ಮಂಡನಸ್ನಾನದ ನಂತ್ರ ಕರ್ತೃಗಳು ದೇಹಶುದ್ಧಿಗಾಗಿ ಮಾಡುವ ಪ್ರೋಕ್ಷಣೆ ಮಂತ್ರ.",
      meaningEn: "Chanted during physical self-purification and shaving, initiating the return of the family members back to clean regular activity."
    },
    overviewKn: "ಹತ್ತನೇ ದಿನ ಅತ್ಯಂತ ಮಹತ್ವದ್ದು. ಅಂದು ಸೂತಕ ಕಳಚುವ ಪ್ರಕ್ರಿಯೆ ಆರಂಭವಾಗುತ್ತದೆ. ಕರ್ತೃ ಮುಂಡನ (ತಲೆ ಬೋಳಿಸಿಕೊಳ್ಳುವುದು) ಮಾಡಿಸಿಕೊಳ್ಳುತ್ತಾನೆ. ಮೃತರ ನಿಕಟ ಸಂಬಂಧಿಗಳು (ದಾಯಾದಿಗಳು) ಸಹ ಕ್ಷೌರ ಮಾಡಿಸಿಕೊಂಡು ಗೋಮಯ ಸ್ನಾನ ಅಥವಾ ನದಿ ಸ್ನಾನ ಮಾಡುತ್ತಾರೆ. ಅಂದು ಬಲಿಪೀಠಕ್ಕೆ ಭಾರಿ ಪ್ರಮಾಣದ ಅನ್ನ ಮತ್ತು ವಿವಿಧ ತಿನಿಸುಗಳನ್ನು ಅರ್ಪಿಸಿ ಪ್ರೇತ ಹಸಿವು ನಿವಾರಣೆ ಮಾಡಲಾಗುತ್ತದೆ. ಇದಕ್ಕೆ 'ಪ್ರಭೂತಬಲಿ' ಎನ್ನಲಾಗುತ್ತದೆ.",
    overviewEn: "Day 10 mark the first major milestone of purification. All male relatives of the family line undergo head shaving (Vapana) in ancient styles for detoxification. A grand meal consists of multi-grained items (Prabhuta-bali) is deposited in a scenic natural corner to fully sate the Preta, bringing close-knit mourning to a formal halt.",
    procedureKn: "೧. ಸಮುದ್ರ ಅಥವಾ ನದಿ ತೀರದಲ್ಲಿ ಸವ್ಯ-ಅಪಸವ್ಯ ತರ್ಪಣ.\n೨. ಕರ್ತೃ ಹಾಗೂ ಸಹೋದರರಿಗೆ ಕ್ಷೌರ ಕಾರ್ಯ.\n೩. ಗೋಮಯ ಸ್ನಾನ ಮತ್ತು ನೂತನ ಯಜ್ಞೋಪವೀತ ಧಾರೆ.\n೪. ಪ್ರಭೂತಬಲಿ ವಿನ್ಯಾಸ.",
    procedureEn: "1. Moving early to a water body for intense cleansing.\n2. Complete tonsure of the head for the karta and brothers.\n3. Application of clay/cow urine soap and wearing a brand new sacred thread (Yajnopavita).\n4. Placing massive amounts of food of multiple selections on wide leaves.",
    materialsKn: ["ಪಂಚಗವ್ಯ", "ಹೊಸ ಜನಿವಾರ", "ದರ್ಬೆ ಕಟ್ಟು", "ಬಾಳೆ ಎಲೆಗಳು"],
    materialsEn: ["Saffron paint", "5-Element cow purification (Panchagavya)", "Multiple fresh wide banana leaves", "New sacred threads"],
    whyKn: "೧೦ನೇ ದಿನದೊಂದಿಗೆ ಪ್ರೇತಶರೀರ ಸಂಪೂರ್ಣ ಧೃಡಗೊಳ್ಳುತ್ತದೆ. ಕೇಶಮುಂಡನವು ಜೀವ ಸಂಬಂಧಿತ ಶೋಕವನ್ನು ತನುಮನದಿಂದ ಕಿತ್ತೊಗೆಯುವ ಆಧ್ಯಾತ್ಮಿಕ ಕ್ರಿಯೆ.",
    whyEn: "Hair accumulates mourning vibrations and heavy biological lipids. Shaving acts as a somatic and visual restart, signifying readiness for the ancestral union.",
    sourceKn: "ಮನಸ್ಮೃತಿ, ಶೌಚ ಪ್ರಶಂಸನ",
    sourceEn: "Manu Smriti, Garuda Purana Chapter 10",
    regionalVariationsKn: "ಕೆಲವರು ಹತ್ತನೇ ದಿನ ರಾತ್ರಿ ಆಂಜನೇಯ ಪೂಜೆ ಮುಗಿಸಿ ದೀಪ ಬೆಳಗುವ ಪದ್ಧತಿ ಹೊಂದಿದ್ದಾರೆ.",
    regionalVariationsEn: "Certain Smarthas perform Hanuman Pooja on Day 10 evening to pray for negative energy cleansing before entering the ancestor merge phase.",

    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ನದಿ ತೀರ ಅಥವಾ ಜಲಾಶಯದ ಸಮೀಪ ಮಹದೇವತಾ ಸಂಕಲ್ಪ ಪಠಿಸುವುದು.",
      "೨. ಕರ್ತೃವಿಗೆ ತಲೆ ಬೋಳಿಸುವ ಮತ್ತು ಶುದ್ಧೀಕರಣದ ಸ್ನಾನ ಶಾಸ್ತ್ರಕ್ರಮ (ವಪನ ಕ್ರಿಯೆ ಮಂತ್ರಗಳು).",
      "೩. ಹತ್ತು ದಿನಗಳ ಕೊನೆಯ ಬೃಹತ್ ಬೋನ ಅರ್ಪಣೆ (ಪ್ರಭೂತಬಲಿ ಪೂಜೆ).",
      "೪. ಎರಡು ಪ್ರೇತಶಿಲೆಗಳ ಪವಿತ್ರ ವಿಸರ್ಜನೆ (ಶಿಲಾ ಪ್ರಣಾಶ ಮಂತ್ರಗಳು ಮತ್ತು ಕಲ್ಲುಗಳನ್ನು ಜಲದಲ್ಲಿ ಪ್ರೋಕ್ಷಿಸುವುದು)."
    ],
    priestStepsEn: [
      "1. Aligning the family at a water bank for cosmic repentance vows.",
      "2. Guide the razor head-shave (Vapana) for absolute somatic purification.",
      "3. Establishing the grand multifold food plate (Prabhuta-bali) with specialized chants.",
      "4. Breaking of the Preta Shila stones into water streams representing formless liberation."
    ],
    priestMantras: [
      {
        titleKn: "ವಪನ (ತಲೆ ಕ್ಷೌರ) ಕಾಲದ ಪ್ರಾಯಶ್ಚಿತ್ತ ಮಂತ್ರ",
        titleEn: "Vapana Shuddhi Mantra (Hair Tonsure)",
        sanskrit: "ॐ यत्क्रूरं यद्विलीनं यद्वा घोरमिहास्तु मे।\nकेशैस्सार्धं मदीयं तद् विमुञ्चामि विशुद्ध्ये॥",
        transliteration: "om yat krūraṁ yad vilīnaṁ yadvā ghoram ihāstu me |\nkeśaiḥ sārdhaṁ madīyaṁ tad vimuñcāmi viśuddhye ||",
        actionKn: "ಕರ್ತೃವಿಗೆ ಕ್ಷೌರ ಕಾರ್ಯವನ್ನು ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಈ ದೇವ ಮಂತ್ರವನ್ನು ಹೇಳಿಸಿ ಮಂತ್ರಾಕ್ಸತೆ ಹಾಕಿರಿ.",
        actionEn: "Mutter this to cleanse all accumulated physical mourning trauma right before the razor acts."
      },
      {
        titleKn: "ಪ್ರಭೂತಬಲಿ ಲೋಕಾರ್ಪಣೆ ಮತ್ತು ತೃಪ್ತಿ ವಿಸರ್ಜನೆ",
        titleEn: "Prabhuta-Bali Offering Chants",
        sanskrit: "ॐ भूतेन्द्रियप्राणमयं महाಪಿಂಡಂ ಸಮುತ್ಸೃಜೇ।\nತೃಪ್ಯತಾಮ್ ಅಮುಕಃ ಪ್ರೇತೋ ದಿವ್ಯ ಮುಕ್ತಿಂ ಪ್ರಯಾತು ಚ॥",
        transliteration: "om bhūtendriyaprāṇamayaṁ mahāpiṇḍaṁ samutsṛje |\ntṛpyatām amukaḥ preto divya muktiṁ prayātu ca ||",
        actionKn: "ವಿವಿಧ ಆಹಾರ ಧಾನ್ಯಗಳ ಪ್ರಭೂತಬಲಿಯನ್ನು ಸಮರ್ಪಿಸಿಸುವಾಗ ಪಶ್ಚಿಮ ದಿಕ್ಕಿಗೆ ತಿರುಗಿ ಹೇಳಿಸಿರಿ.",
        actionEn: "Face West; guide the Karta to offer the large consolidated grain ball to complete the hungry Preta phase."
      }
    ]
  },
  {
    id: "day-11",
    day: 11,
    titleKn: "ದಿನ ೧೧: ಏಕೋದ್ದಿಷ್ಟ ಶ್ರಾದ್ಧ ಮತ್ತು ವೃಷಭೋತ್ಸರ್ಗ",
    titleEn: "Day 11: Ekodishta Shraddha & Vrushabhotsarga",
    category: "daywise",
    estimatedReading: 6,
    briefKn: "ಮೃತರೊಬ್ಬರನ್ನೇ ಉದ್ದೇಶಿಸಿ ಕೊಡುವ ಪವಿತ್ರ ಬಲಿ ಹಾಗೂ ದಾನಗಳು.",
    briefEn: "Special individual ancestor rites and charitable cattle release to secure high paths.",
    sloka: {
      sanskrit: "ये चेह पितरो ये च नेह याँश्च विद्म याँ उ च न प्रविद्m।\nत्वं वेत्थ यति ते जातवेदः स्वधाभिर्यज्ञं सुकृतं जुषस्व॥",
      transliteration: "ye ca iha pitaro ye ca neha yāñś ca vidma yāṅ u ca na pravidma |\ntvaṁ vettha yati te jātavedaḥ svadhābhir yajñaṁ sukṛtaṁ juṣasva ||",
      translationKn: "ಇಲ್ಲಿ ನೆಲೆಸಿರುವ, ಇಲ್ಲಿ ಇಲ್ಲದಿರುವ, ನಮಗೆ ತಿಳಿದವರಾದ ಹಾಗು ತಿಳಿಯದೆಯೂ ಹೋದ ಹಿರಿಯರನ್ನು ನೀನು ಬಲ್ಲೆ. ಅವರೆಲ್ಲರಿಗೂ ನಾವು ನೀಡುವ ಸ್ವಧಾ ಭಾಗ ಲಭಿಸಲಿ.",
      translationEn: "Thou, O Fire, knowest them all: those ancestors who are near and those who are distant, those whom we know and those we do not. Accept this sacrifice made with devotion.",
      meaningKn: "ಸೂಕ್ಷ್ಮ ಲೋಕದ ಗಡಿದಾಟಲು ದಿನ ಹನ್ನೊಂದರಂದು ರುದ್ರರೂಪೀ ಅರ್ಚನೆಗೆ ನೀಡುವ ಮಂತ್ರ.",
      meaningEn: "Dedicated invocation on Day 11 to bridge individual memory and wide elemental intelligence."
    },
    overviewKn: "೧೧ನೇ ದಿನದಂದು 'ಏಕೋದ್ದಿಷ್ಟ ಶ್ರಾದ್ಧ' ನಡೆಸಲಾಗುತ್ತದೆ. ಇದು ಕೇವಲ ಮೃತ ವ್ಯಕ್ತಿಗೆ ಮಾತ್ರ ಮೀಸಲಾದ ಶ್ರಾದ್ಧ. ಇಲ್ಲಿ ಯಾವುದೇ ವಿಶ್ವದೇವತೆಗಳ ಆವಾಹನೆ ಇರುವುದಿಲ್ಲ. ಅಂದು ಪುಣ್ಯವಾಚನ ಮಾಡಿ, ಬ್ರಾಹ್ಮಣ ಭೋಜನ ಮತ್ತು ಹದಿನಾರು ಕೊಡುಗೆಗಳನ್ನು (ದಶದಾನಗಳು - ಭೂಮಿ, ಹಸು, ಚಿನ್ನ, ಛತ್ರಿ, ವಸ್ತ್ರ ಇತ್ಯಾದಿ) ದಾನ ಮಾಡಲಾಗುತ್ತದೆ. ಕೆಲವು ಸಂಪ್ರದಾಯಗಳಲ್ಲಿ ವೃಷಭೋತ್ಸರ್ಗ (ಗೂಳಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಬಿಡುವುದು) ನಡೆಯುತ್ತದೆ.",
    overviewEn: "On Day 11, the Ekodishta Shraddha represents the exclusive individual worship of the recently departed Preta without invoking other general visual deities. Charitabilities like Dasha-Dana (10 traditional gifts: umbrellas, shoes, water urns, gold, lands, cows) are executed to comfort the spirit on its long spiritual journey.",
    procedureKn: "೧. ಏಕೋದ್ದಿಷ್ಟ ಕಲಶ ಆರಾಧನೆ.\n೨. ಅಷ್ಟವಸು ದಾನ ಮತ್ತು ಶೇಜಾದಾನ.\n೩. ಧರ್ಮ ಧೇನು ಪೂಜಾ ಮತ್ತು ವೃಷಭೋತ್ಸರ್ಗ.\n೪. ಮಾಧ್ಯಹ್ನಿಕ ಸನ್ಯಾಸ ಭೋಜನ ಅಥವಾ ಬ್ರಾಹ್ಮಣ ಭೋಜನ.",
    procedureEn: "1. Setting up of the Ekodishta brass Kalasha.\n2. Giving major traditional items (Sheja Dana) to needy scholars.\n3. Worshiping the holy cow (Dhenu) representing terrestrial crossing.\n4. Ritual lunch with salt-less recipes.",
    materialsKn: ["ದಶದಾನ ಸಾಮಗ್ರಿಗಳು", "ಧಾನ್ಯಗಳು", "ತಾಮ್ರದ ಪಾತ್ರೆಗಳು", "ಪವಿತ್ರ ಜನಿವಾರ"],
    materialsEn: ["Ten forms of gifts (umbrella, shoes, oil, sesame, iron, gold)", "Grains (Rice, Bengal gram)", "Copper coin/plates"],
    whyKn: "ಮೃತರ ಯಮಮಾರ್ಗದ ಕಷ್ಟಗಳನ್ನು ತಪ್ಪಿಸಲು ದಶದಾನಗಳ ಶರಣಾಗತಿ ಅವಶ್ಯಕವೆಂದು ಗರುಡಪುರಾಣ ಹೇಳುತ್ತದೆ.",
    whyEn: "Scriptures state each dana counters a spatial obstacle: shoes resolve burning sand roads, umbrellas resolve solar heat, gold handles negative judgments.",
    sourceKn: "ವರಾಹ ಪುರಾಣ, ಶ್ರೀಮದ್ಭಾಗವತ",
    sourceEn: "Varaha Purana, Srimad Bhagavatam",
    regionalVariationsKn: "ಇತ್ತೀಚಿನ ದಿನಗಳಲ್ಲಿ ವೃಷಭೋತ್ಸರ್ಗದ ಸಾಂಕೇತಿಕವಾಗಿ ದೇವಸ್ಥಾನಗಳ ಗೋಶಾಲೆಗಳಿಗೆ ಹಣ ಧರ್ಮ ಮಾಡುತ್ತಾರೆ.",
    regionalVariationsEn: "Due to urbanization, modern practitioners donate directly to temple gaushalas (cow sanctuaries) instead of releasing a wild bull.",

    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ಏಕೋದ್ದಿಷ್ಟ ಶ್ರಾದ್ಧದ ವಿಚಿತ್ರ ಏಕೋದ್ದಿಷ್ಟ ಸಂಕಲ್ಪ (ವಿಶ್ವೇದೇವ ರಹಿತ ಕಾರ್ಯ).",
      "೨. ರುಷಭೋತ್ಸರ್ಗ ಸಂಕಲ್ಪ ಮತ್ತು ವೃಷಭ ದೇವನಿಗೆ (ಗೂಳಿ) ಮುದ್ರೆ ಹಾಕುವ ಸಾಂಕೇತಿಕ ವಿಧಾನ.",
      "೩. ವೈತರಣೀ ಗೋದಾನ ತರ್ಪಣ ಹಾಗು ಗೋಪೂಜಾ ಕ್ರಮಗಳು.",
      "೪. ದಶದಾನಗಳ ಒಂದೊಂದರದ್ದೂ ಪ್ರತ್ಯೇಕ ಪರಿಪೂರ್ಣ ದಾನ ಮಂತ್ರಗಳು ಮತ್ತು ಬ್ರಾಹ್ಮಣ ವರಣ."
    ],
    priestStepsEn: [
      "1. Unique Ekodishta Sankalpa (Veneration without universal Vishve-deva gods).",
      "2. Vrushabhotsarga: Freeing the young calf with symbolic ear-touching mantras.",
      "3. Vaitarani Cow Donation (Go-Dana) with the iconic boundary crossing chants.",
      "4. Specialized individual mantras for the 10 core gifts (Dasha-Dana) with golden coins."
    ],
    priestMantras: [
      {
        titleKn: "ವೈತರಣಿ ಗೋದಾನ ಅತ್ಯಂತ ಪವಿತ್ರ ಮಂತ್ರ",
        titleEn: "Vaitarani Cow Donation Hymn",
        sanskrit: "ॐ यमद्वारे महाघोरे वैतरणी च या नदी।\nतां वै तर्तुं ददाम्येतां वैतरणीं गां नमोऽस्तु ते॥",
        transliteration: "om yamadvāre mahāghore vaitaraṇī ca yā nadī |\ntāṁ vai tartuṁ dadāmyetāṁ vaitaraṇīṁ gāṁ namo'stu te ||",
        actionKn: "ಗೋದಾನ ಅರ್ಪಿಸುವಾಗ ಹಸುವಿನ ಬಾಲವನ್ನು ಕರ್ತೃವಿನ ಕೈಲಿದ್ದ ತಾಮ್ರ ಪಾತ್ರೆಯ ನೀರಿನಲ್ಲಿ ತೇವಗೊಳಿಸಿ ಪಠಿಸಿರಿ.",
        actionEn: "Guide the Karta to hold flowers/tail while praying to cross the gruesome Vaitarani river borders."
      }
    ]
  },
  {
    id: "day-12",
    day: 12,
    titleKn: "ದಿನ ೧೨: ಸಪಿಂಡೀಕರಣ (ಪಿತೃಲೋಕ ಸಂಯೋಜನೆ)",
    titleEn: "Day 12: Sapindikarana (Union with Ancestors)",
    category: "daywise",
    estimatedReading: 8,
    briefKn: "ಪ್ರೇತತ್ವ ಮುಕ್ತಿ ಮತ್ತು ಮೂರು ತಲೆಮಾರುಗಳ ಚೇತನದಲ್ಲಿ ವಿಲೀನ ಕಲ್ಪನೆ.",
    briefEn: "The mystical process of merging the personal Preta-Pinda with the three grand Pitru-Pindas.",
    sloka: {
      sanskrit: "ये समानाः समनसो जीवा जीवेषु मामकाः।\nतेषां श्रीर्मयि कल्पतामस्मिंल्लोके शत समाः॥",
      transliteration: "ye samānāḥ samanaso jīvā jīveṣu māmakāḥ |\nteṣāṁ śrīr mayi kalpatām asmin loke śataṁ samāḥ ||",
      translationKn: "ನನ್ನ ವಂಶದ ಕಣ್ಣುಗಳೇ, ಮೃತರೇ ನಿಮ್ಮ ಮನಸ್ಸುಗಳು ಒಂದಾಗಲಿ. ಅವರ ಆಶೀರ್ವಾದ ನಮಗೆ ಇಲ್ಲ ನೂರು ವರ್ಷಗಳ ಕಾಲ ಸಂಪತ್ತು ಮತ್ತು ಶಾಂತಿ ತರಲಿ.",
      translationEn: "May those who are alike and of one mind, our ancestral  merge as one in harmony. May their lineage thrive in this world for a hundred Autumns.",
      meaningKn: "ಪ್ರೇತ ಪಿಂಡವನ್ನು ಪೃಥ್ವಿ ತತ್ವಗಳ ಮೂಲಕ ಮುರಿದು ಮೂರು ಪಿತೃ ಪಿಂಡಗಳಲ್ಲಿ ಜೋಡಿಸುವ ಪವಿತ್ರ ಘಟ್ಟದ ಮಂತ್ರ.",
      meaningEn: "Chanted during the physical division of the Preta-Pinda with a gold wire/dharba grass, joining it to the divine lineage."
    },
    overviewKn: "ಸಪಿಂಡೀಕರಣ ಅಥವಾ ಸಪಿಂಡಿ ಎಂದರೆ ಇಡೀ ೧೩ ದಿನಗಳ ಅತ್ಯುನ್ನತ ಮತ್ತು ಪವಿತ್ರವಾದ ವಿಧಿ. ಈ ದಿನ ಒಂದು ಕಡೆ ಪ್ರೇತಪಿಂಡವನ್ನೂ ಮತ್ತು ಇನ್ನೊಂದೆಡೆ ತಂದೆ, ಅಜ್ಜ ಹಾಗೂ ಮುತ್ತಜ್ಜರನ್ನು ಪ್ರತಿನಿಧಿಸುವ ಮೂರು ಪಿತೃ ಪಿಂಡಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತದೆ. ನಂತರ ಚಿನ್ನದ ತಂತಿ ಅಥವಾ ಕಳಶದ ನೀರಿನ ಸಹಾಯದಿಂದ ಪ್ರೇತಪಿಂಡವನ್ನು ಕತ್ತರಿಸಿ, ಮೂರು ಪಿತೃ ಪಿಂಡಗಳೊಂದಿಗೆ ಅದ್ಭುತವಾಗಿ ಐಕ್ಯಗೊಳಿಸಲಾಗುತ್ತದೆ. ಇದರಿಂದ ಜೀವಾತ್ಮನು ಪ್ರೇತಭಾವದಿಂದ ಬಿಡುಗಡೆ ಹೊಂದಿ ಅಧಿಕೃತವಾಗಿ 'ಪಿತೃ' ಸ್ಥಾನಕ್ಕೇರುತ್ತಾನೆ.",
    overviewEn: "Sapindikarana is the metaphysical high point of the 13-day process. Under this ritual directorship, four Pindas are formed: one representing the recently deceased (Preta) and three representing Father, Grandfather, and Great-grandfather (Pitrus). Using a leaf of Dharba grass or gold filament, the Preta-Pinda is manually cut into three portions and integrated into the three ancestral Pindas. The disembodied spirit is transfigured into an ancestor.",
    procedureKn: "೧. ಪಿತೃತೋಯ ಮತ್ತು ಪ್ರೇತತೋಯ ವಿಳಿಪೂಜೆ.\n೨. ನಾಲ್ಕು ಪ್ರತ್ಯೇಕ ಪಿಂಡಗಳ ನಿರ್ಮಾಣ.\n೩. ದೇವ ಅರ್ಚನೆ ಮತ್ತು ಪಿಂಡ ಸೃಜನೆ.\n೪. ಚಿನ್ನ ಅಥವಾ ದರ್ಬೆಯಿಂದ ಪ್ರೇತಪಿಂಡದ भाग ಮಾಡಿ ಪಿತೃಪಿಂಡಗಳಲ್ಲಿ ಮಿಶ್ರಣ.\n೫. ಗೃಹಶುದ್ಧಿ ಮತ್ತು ರಂಗವಲ್ಲಿ ಪೂಜೆ.",
    procedureEn: "1. Preparation of clean Pitru and Preta holy vessels.\n2. Arranging the four unique circular rice mounds.\n3. Prayers to Lord Vishnu as the controller of the nether boundaries.\n4. Merging the sections with meticulous Vedic citations.\n5. Sanctification of the entire residential structure.",
    materialsKn: ["ಅಷ್ಟ ಗಂಧ", "ಪವಿತ್ರ ಚಿನ್ನದ ಮುಳ್ಳು / ದರ್ಬೆ", "ಜೇನುತುಪ್ಪ", "ಕಳಶೋದಕ"],
    materialsEn: ["Scented oil", "Gold wire or split Kusha grass blade", "Pure Honey", "Unpolished whole rice"],
    whyKn: "ಪ್ರೇತತ್ವವು ಅಲೆದಾಡುವ ಮತ್ತು ಹಸಿವಿನ ನಿರಾಶ್ರಿತ ಸ್ಥಿತಿ. ಇದನ್ನು ದಾಟಲು ಮೂರು ತಲೆಮಾರುಗಳ ಸಾಲಿನಲ್ಲಿ ಸೇರಿಸುವುದು ಅನಿವಾರ್ಯ.",
    whyEn: "Without this ritual union, the soul is locked in a liminal orphan state (Pretatva) unable to access standard cosmic nourishment or bless the descendants.",
    sourceKn: "ಯಜುರ್ ಶಾಖೆ, ಶಾಂಡಿಲ್ಯ ಗೃಹ್ಯಾ ಸೂತ್ರ",
    sourceEn: "Yajur Shakha, Shandilya Grihya Sutras",
    regionalVariationsKn: "ಮಾಧ್ವ ಸಿದ್ಧಾಂತದಲ್ಲಿ ಬ್ರಾಹ್ಮಣನಿಗೆ ಸಾಲಗ್ರಾಮ ಸಾಕ್ಷಿಯಾಗಿ ಪೂಜೆ ಮುಳುಗಿಸಿ ತರ್ಪಣ ಕೊಡುವ ವಿಶಿಷ್ಟ ವೈಕುಂಠ ಸಂಕಲ್ಪವಿರುತ್ತದೆ.",
    regionalVariationsEn: "Madhwas enforce the presence of a sacred Saligrama stone as supreme witness to validate the transfigured lineage status of the newly deceased.",

    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ಷೋಡಶ ಶ್ರಾದ್ಧಗಳ ಸಂಕಲ್ಪ ಮತ್ತು ಅನುಕ್ರಮ ಪೂಜೆ.",
      "೨. ನಾಲ್ಕು ಮಹಾಪಿಂಡಗಳ ವಿನ್ಯಾಸ (೩ ಪಿತೃಗಳು + ೧ ಪ್ರೇತ).",
      "೩. ಸಪಿಂಡೀಕರಣದ ಅತ್ಯಂತ ಮುಖ್ಯ ಧರ್ಮ ಭಾಗವಿಧಾನ - ಗಂಧಪುಷ್ಪ ಸೇಚನೆ.",
      "೪. ದರ್ಬೆ ಕತ್ತರಿಯಿಂದ ಮೃತರ ಪಿಂಡವನ್ನು ಕತ್ತರಿಸಿ, ಪಿತೃಪಿಂಡಗಳಲ್ಲಿ ಲೀನಗೊಳಿಸುವುದು (ಪಿಂಡ ಸಂಯೋಜನೆ ಮಂತ್ರ)."
    ],
    priestStepsEn: [
      "1. Preparing the 16 standard intermediate Shradhhas (Sodasa Shraddhatmaka Sankalpa).",
      "2. Shaping four robust raw rice spheres (three ancestral Pitrus + one Preta).",
      "3. Directing the fragrant sandal paste spray over the boundaries.",
      "4. The climax: Using a gold blade or sharp Kusha leaf to slice the Preta ball into three equal shares and kneading them into the Pitru mounds."
    ],
    priestMantras: [
      {
        titleKn: "ಪಿಂಡ ಸಂಯೋಜನಾ ಮಹಾ ಮಂತ್ರ (ಸಮಾನಸಃ)",
        titleEn: "Sapindana Ekikarana Hymn (Merging)",
        sanskrit: "ॐ सङ्घच्छध्वं संवदध्वं सं वो मनांसि जानताम्।\nसमाना मन्त्राः समितिः समानी सह चित्तमेषामभिसंविशन्तु॥",
        transliteration: "om saṅgacchadhvaṁ saṁvadadhvaṁ saṁ vo manāṁsi jānatām |\nsamānā mantrāḥ samitiḥ samānī saha cittameṣām abhisaṁviśantu ||",
        actionKn: "ಕತ್ತರಿಸಿದ ಪ್ರೇತಪಿಂಡದ ಭಾಗಗಳನ್ನು ಪಿತೃ ಪಿಂಡಗಳಲ್ಲಿ ಕಲೆಸುವ ಪವಿತ್ರ ಕ್ಷಣದಲ್ಲಿ ಪಠಿಸಿರಿ.",
        actionEn: "Chant this Rigvedic unison hymn as the Karta kneads and welds the slices together."
      }
    ]
  },
  {
    id: "day-13",
    day: 13,
    titleKn: "ದಿನ ೧೩: ವೈಕುಂಠ ಸಮಾರಾಧನೆ ಮತ್ತು ಶುಭಸ್ವೀಕಾರ",
    titleEn: "Day 13: Vaikuntha Samaradhana / Subhasvechane",
    category: "daywise",
    estimatedReading: 5,
    briefKn: "ಶೋಕದ ಅಂತ್ಯ, ಮಂಗಲ ಪೂಜೆ ಮತ್ತು ಶುಭ ಭೋಜನ.",
    briefEn: "The close of mourning, auspicious peace prayers (Shanti), and resumption of daily life.",
    sloka: {
      sanskrit: "ॐ भद्रं कर्णेभिः शृणुयाम देवा भद्रं पश्येमाक्षभिर्यजत्राः।\nस्थिरैरङ्गैस्तुष्टुवांसस्तनूभिर्व्यशेम देवहितं यदायुः॥",
      transliteration: "oṁ bhadraṁ karṇebhiḥ śṛṇuyāma devā bhadraṁ paśyemākṣabhir yajatrāḥ |\nsthirair aṅgais tuṣṭuvāṁsas tanūbhir vyaśema devahitaṁ yad āyuḥ ||",
      translationKn: "ದೇವತೆಗಳೇ, ಕಿವಿಯಿಂದ ಮಂಗಳಕರವಾದುದನ್ನೇ ಕೇಳುವಂತಾಗಲಿ. ಕಣ್ಣುಗಳಿಂದ ಒಳ್ಳೆಯದನ್ನೇ ಕಾಣುವಂತಾಗಲಿ. ಆರೋಗ್ಯವಾದ ಅಂಗಾಂಗಗಳಿಂದ ಭಗವಂತನ ಆಯುಷ್ಯವನ್ನು ಅನುಭವಿಸೋಣ.",
      translationEn: "O Gods, may we hear with our ears what is auspicious; may we see with our eyes what is holy. With strong, stable limbs and bodies, may we live the life allotted by the divine.",
      meaningKn: "ದುಃಖದ ಚಕ್ರದಿಂದ ಹೊರಬಂದು ಮನೆಯಲ್ಲಿ ಮತ್ತೆ ಶುಭಕಾರಕ ಶಬ್ದಗಳು ಮತ್ತು ಮಂತ್ರಗಳನ್ನು ಮೊಳಗಿಸುವ ಮಹಾ ಮಂತ್ರ.",
      meaningEn: "This final Shanti Upanishadic peace chant marks the return of the home and its dwellers to health, joy, and routine actions."
    },
    overviewKn: "೧೩ನೇ ದಿನ ಶುಭಸ್ವೀಕಾರ ಅಥವಾ ವೈಕುಂಠ ಸಮಾರಾಧನೆ ಜರುಗುತ್ತದೆ. ಅಂದಿನಿಂದ ಎಲ್ಲಾ ರೀತಿಯ ಸೂತಕ ಮತ್ತು ಮರಣ ದುಃಖದ ವಿಧಿಗಳು ಕೊನೆಗೊಳ್ಳುತ್ತವೆ. ಸತ್ಯನಾರಾಯಣ ಪೂಜೆ ಅಥವಾ ನವಗ್ರಹ ದೇವತೆ ಆವಾಹನೆ ಮಾಡಿ ತೀರ್ಥಪ್ರಸಾದ ಸ್ವೀಕರಿಸಲಾಗುತ್ತದೆ. ಸಂಬಂಧಿಗಳಿಗೆ, ಬಂಧು ಮಿತ್ರರಿಗೆ ಮಧುರವಾದ ಶುಭ ಭೋಜನ ಬಡಿಸಿ ತೃಪ್ತಿಪಡಿಸಲಾಗುತ್ತದೆ. ಇದರಿಂದ ವಂಶಧರರು ಸಹಜ ಜೀವನಕ್ಕೆ ಮರಳುತ್ತಾರೆ.",
    overviewEn: "Day 13 represents the victory of life over grief. Celebrated as Vaikuntha Samaradhana or Subhasvechane, the home is completely swept, whitewashed, and purified. Auspicious home-fires (Navagraha Shanti or Satyanarayana Pooja) are lit. Relatives eat a sweet feast including sweet payasam, formally releasing the house from tears and signaling hope.",
    procedureKn: "೧. ನವಗ್ರಹ ಹೋಮ ಮತ್ತು ಕಲಶ ಪೂಜೆ.\n೨. ಗೃಹ ಶುದ್ಧೀಕರಣ ಹಾಗೂ ಪುಣ್ಯಹವಾಚನ.\n೩. ಸೋದರರಿಂದ ಕರ್ತೃವಿಗೆ ಹೊಸ ವಸ್ತ್ರ ಧಾರಣೆ (ಪಾಪ್ಲಿಂಗ್).\n೪. ವೈಕುಂಠ ವಿಜಯ ಪೂಜೆ ಮತ್ತು ಮಹಾಪ್ರಸಾದ ಸೇವೆ.",
    procedureEn: "1. Navagraha Homa (Cosmic planetary balance) and Kalasha worship.\n2. Punyahavachana (sprinkling of highly potent consecrated waters).\n3. Relatives present new colorful garments (Turbans/Dhotis) to the new family head.\n4. Large sweet feast with ghee payasam, celebrating memory with joy.",
    materialsKn: ["ತಿಳಿ ಹಣ್ಣುಗಳು", "ಹೋಮ ಸಾಮಗ್ರಿಗಳು", "ಶ್ರೀಗಂಧ", "ಹಾಲುಪಾಯಸ ಪದಾರ್ಥಗಳು"],
    materialsEn: ["Homam wood and herbs", "Turmeric, kumkum powders", "New clothes", "Milk and sweet rice porridge ingredients"],
    whyKn: "ದುಃಖವನ್ನು ಅತಿಯಾಗಿ ಎಳೆಯಬಾರದು. ೧೨ ದಿನಗಳ ಕಠಿಣ ಕರ್ಮದ ನಂತರ ೧೩ ನೇ ದಿನದ ಮಂಗಲ ವಿಧಿಯು ಜೀವನದ ನಿರಂತರತೆಗೆ ನಿದರ್ಶನವಾಗಿದೆ.",
    whyEn: "Sanatana Dharma emphasizes that continuous grief stalls spiritual flow. The 13th-day auspicious feast brings absolute Closure and resets the cosmic circle for the descendants.",
    sourceKn: "ಯಾಜ್ಞವಲ್ಕ್ಯ ಸ್ಮೃತಿ, ಶುದ್ಧಿ ಚಂದ್ರಿಕಾ",
    sourceEn: "Yajur Vyasa, Shuddhi Chandrika",

    // PRIEST POV SEQUENTIAL LITURGY
    priestStepsKn: [
      "೧. ಕಲಶ ಸ್ಥಾಪನೆ ಮತ್ತು ಪುಣ್ಯಹವಾಚನ ಪಾತ್ರೆ ಸೃಜನೆ.",
      "೨. ನವಗ್ರಹ ಹೋಮ ಅಥವಾ ಧರ್ಮರಾಜ ಪೂಜಾ ಮತ್ತು ಗೃಹಶಾಂತಿ ವಿಧಾನ.",
      "೩. ಇಡೀ ಮನೆಯ ಮೂಲೆ ಮೂಲೆಗಳಿಗೆ ಪವಿತ್ರ ಕಲಶೋದಕ ಪ್ರೋಕ್ಷಣೆ ಮಾಡಿಸುವುದು.",
      "೪. ಮಂಗಲ ಧ್ವನಿಗಳೊಂದಿಗೆ ಹೊಸ ಬಟ್ಟೆ ಧಾರಣೆ ಮತ್ತು ಮಂಗಲ ಪ್ರಾರ್ಥನೆಗಳು."
    ],
    priestStepsEn: [
      "1. Consecrating Kalashas and assembling Punyahavachana elements.",
      "2. Carrying out Navagraha Homa or Satyanarayana Poojar routines.",
      "3. Purifying every corner of the house with dynamic droplets of consecrated holy waters.",
      "4. Adorning the Karta with fresh colored garments and chanting universal welfare hymns."
    ],
    priestMantras: [
      {
        titleKn: "ಪುಣ್ಯಹವಾಚನ ಗೃಹ ಶುದ್ಧೀಕರಣ ಮಂತ್ರ",
        titleEn: "Punyahavachana Purification Spray Mantra",
        sanskrit: "ॐ आपो हि ष्ठा मयोभुवस्ता न ऊर्जे दधातन।\nमहे रणाय चक्षसे। शिखिशुद्धं गृहं कुरु॥",
        transliteration: "om āpo hi ṣṭhā mayobhuvas tā na ūrje dadhātana |\nmahe raṇāya cakṣase | śikhi-śuddhaṁ gṛhaṁ kuru ||",
        actionKn: "ಮನೆಯ ಎಲ್ಲಾ ಮೂಲೆಗಳಿಗೆ ಹಾಗು ಕುಟುಂಬಸ್ಥರ ಮೇಲೆ ಪವಿತ್ರ ನೀರನ್ನು ಕಳಶದಿಂದ ಪ್ರೋಕ್ಷಿಸುವಾಗ ಪಠಿಸಿರಿ.",
        actionEn: "Dip mango leaves in Kalasha water and splash it across space while chanting loudly."
      }
    ]
  },

  // --- YEARLY PROCESS ---
  {
    id: "yearly-shraddha",
    titleKn: "ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧ ಮಹತ್ವ",
    titleEn: "Annual Shraddha Significance",
    category: "yearly",
    estimatedReading: 5,
    briefKn: "ಪ್ರತಿ ವರ್ಷ ಮೃತತಿಥಿಯಂದು ಆಚರಿಸುವ ಶ್ರಾದ್ಧ ವಿಧಿ ವಿಧಾನ.",
    briefEn: "The yearly offering performed on the exact Hindu lunar calendar tithi.",
    sloka: {
      sanskrit: "श्रद्धया दीयते यस्मात् तस्मात् श्राद्धं निगद्यते।\nपितृन् उद्दिश्य विप्रेभ्यो दानं श्राद्धं प्रकीर्तितम्॥",
      transliteration: "śraddhayā dīyate yasmāt tasmāt śrāddhaṁ nigadyate |\npitṛn uddiśya viprebhyo dānaṁ śrāddhaṁ prakīrtitam ||",
      translationKn: "ಶ್ರದ್ಧೆಯಿಂದ ಯಾವುದನ್ನು ಸಮರ್ಪಿಸಲಾಗುತ್ತದೆಯೋ ಅದಕ್ಕೆ ಶ್ರಾದ್ಧ ಎನ್ನಲಾಗುತ್ತದೆ. ಪಿತೃಗಳನ್ನು ಉದ್ದೇಶಿಸಿ ವಿದ್ವಾಂಸರಿಗೆ ಶ್ರದ್ಧೆಯಿಂದ ಕೊಡುವ ದಾನಕ್ಕೆ ಶ್ರಾದ್ಧವೆಂದು ಹೆಸರು.",
      translationEn: "That which is offered with complete faith and devotion is called Shraddha. The act of giving in honor of ancestors is praised as Shraddha.",
      meaningKn: "ಶ್ರಾದ್ಧ ಪದದ ಅರ್ಥ ಹಾಗೂ ಅದರ ಆಂತರಿಕ ಶ್ರದ್ಧಾ ಭಾವವನ್ನು ತಿಳಿಸುವ ಶ್ಲೋಕ.",
      meaningEn: "Explains the etymology of 'Shraddha', affirming that faith is the currency through which love is transferred to subtle realms."
    },
    overviewKn: "ತಂದೆ-ತಾಯಿ ಅಥವಾ ಪೂರ್ವಜರು ದೈವಾದೀನರಾದ ಅದೇ ತಿಥಿಯಂದು (ಚಾಂದ್ರಮಾನ ತಿಥಿ) ಪ್ರತಿವರ್ಷ ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧವನ್ನು ಆಚರಿಸಬೇಕು. ಇದರಲ್ಲಿ ಪಾರ್ವಣ ವಿಧಿ ಅನ್ವಯ ವಿಶ್ವದೇವ ಮತ್ತು ಪಿತೃಗಳಿಗೆ ಆವಾಹನೆ ಇರುತ್ತದೆ. ಐದೂ ತಲೆಮಾರುಗಳ ಕೃಪೆಗೆ ಇದು ದಾರಿಯಾಗುತ್ತದೆ.",
    overviewEn: "Annual Shraddha is performed on the exact lunar Tithi of departure every year. It involves invoking the Visvadevas (protecting deities of ancestors) and the three ancestral generations.",
    whyKn: "ಪೃಥ್ವಿ ಲೋಕದಲ್ಲಿರುವ ಮಕ್ಕಳು ನೀಡುವ ತಿಲತರ್ಪಣ ಶ್ರಾದ್ಧಾನ್ನವು ಪಿತೃಲೋಕದಲ್ಲಿರುವ ಪೂರ್ವಜರಿಗೆ ಅತ್ಯಗತ್ಯ ಹಸಿವು ನೀಗಿಸುವುದು.",
    whyEn: "Just as we pay global taxes, the yearly Shraddha is the celestial tax of gratitude we pay on our biological ancestry for the gift of our physical DNA.",
    sourceKn: "ಯಮ ಧರ್ಮ ಶಾಸ್ತ್ರ, ಮನುಸ್ಮೃತಿ",
    sourceEn: "Yama Smriti, Garuda Purana"
  },
  {
    id: "yearly-pitru-paksha",
    titleKn: "ಪಿತೃಪಕ್ಷ ಮತ್ತು ಮಹಾಲಯ ಶ್ರಾದ್ಧ",
    titleEn: "Pitru Paksha & Mahalaya",
    category: "yearly",
    estimatedReading: 5,
    briefKn: "ಭಾದ್ರಪದ ಮಾಸದ ಕೃಷ್ಣ ಪಕ್ಷದಲ್ಲಿ ಸಮಸ್ತ ಪಿತೃಗಳ ಸ್ಮರಣೆ.",
    briefEn: "The highly auspicious 15-day dark fortnight in Bhadrapada month for universal remembrance.",
    sloka: {
      sanskrit: "आयुः पुत्रान् यशः स्वर्गं कीर्तिं पुष्टिं बलं श्रियम्।\nश्रियम्।\nपशून् सौख्यं धनं धान्यं प्राप्नुयुः पितृपूजनात्॥",
      transliteration: "āyuḥ putrān yaśaḥ svargaṁ kīrtiṁ puṣṭiṁ balaṁ śriyam |\npaśūn saukhyaṁ dhanaṁ dhānyaṁ prāpnuyuḥ pitṛpūjanāt ||",
      translationKn: "ಪಿತೃಪೂಜೆಯಿಂದ ಮನುಷ್ಯರು ದೀರ್ಘಾಯುಷ್ಯ, ಪುತ್ರರು, ಯಶಸ್ಸು, ಕೀರ್ತಿ, ಪುಷ್ಟಿ, ಬಲ, ದೈವಿಕ ಐಶ್ವರ್ಯ, ಗೋಧನ ಮತ್ತು ಸುಖ ಶಾಂತಿ ಧಾನ್ಯಗಳನ್ನು ಪಡೆಯುತ್ತಾರೆ.",
      translationEn: "Long life, excellent descendants, fame, heaven, health, bodily strength, continuous prosperity, livestock, and raw grains are attained by those who perform Pitru worship.",
      meaningKn: "ಪಿತೃ ಆರಾಧನೆಯಿಂದ ವಂಶಸ್ಥರಿಗೆ ದೊರಕುವ ಪ್ರತ್ಯಕ್ಷ ಸಂಪತ್ತನ್ನು ವರ್ಣಿಸುವ ಸ್ಮೃತಿ ಶ್ಲೋಕ.",
      meaningEn: "Mentions how the blessings of highly pleased ancestors create deep environmental protection and familial growth."
    },
    overviewKn: "ಪ್ರತಿವರ್ಷ ಭಾದ್ರಪದ ಮಾಸದ ಭಾದ್ರಪದ ಕೃಷ್ಣಪಕ್ಷವನ್ನು 'ಮಹಾಲಯ ಪಕ್ಷ' ಅಥವಾ ಪಿತೃಪಕ್ಷ ಎಂದು ಕರೆಯಲಾಗುತ್ತದೆ. ಈ ಸಮಯದಲ್ಲಿ ಯಮ ಧರ್ಮರಾಜನು ಜಗತ್ತಿನ ಎಲ್ಲಾ ಜೀವಾತ್ಮರಿಗೆ ತಮ್ಮ ವಂಶಸ್ಥರ ಬಳಿ ಹೋಗಿ ತರ್ಪಣ ಸ್ವೀಕರಿಸಲು ಅನುಮತಿ ನೀಡುತ್ತಾನೆ ಎಂಬ ನಂಬಿಕೆಯಿದೆ.",
    overviewEn: "Pitru Paksha is a sacred 15-day fortnight during the Bhadrapada month when the Sun enters Virgo. Cosmological systems suggest that during this time, the portals of Pitruloka are opened.",
    whyKn: "ವಂಶದ ಸಕಲ ಪೂರ್ವಜರು ಈ ದಿನ ನಮ್ಮ ಯತ್ನ ನಿರೀಕ್ಷಿಸುತ್ತಾರೆ. ಅಲ್ಪ ಜಲ ಎಳ್ಳು ಕೊಟ್ಟರೂ ಅವರು ಅಪಾರವಾಗಿ ಸಂತುಷ್ಟರಾಗುತ್ತಾರೆ.",
    whyEn: "Even if one cannot perform complex annual Shraddha, offering black sesame seeds and pure river water in Mahalaya satisfies the entirety of deceased lineages.",
    sourceKn: "ಆದಿತ್ಯ ಪುರಾಣ, ನಾರದೀಯ ಸಂಹಿತೆ",
    sourceEn: "Aditya Purana, Narada Samhita"
  },

  // --- KNOWLEDGE / WHY IS THIS DONE? ---
  {
    id: "why-rice-balls",
    titleKn: "ಅಕ್ಕಿ ಪಿಂಡವನ್ನೇ ಏಕೆ ಅರ್ಪಿಸಬೇಕು?",
    titleEn: "Why are Rice-Balls (Pindas) Offered?",
    category: "why",
    estimatedReading: 3,
    briefKn: "ಪಿಂಡಪ್ರದಾನದಲ್ಲಿ ಅಕ್ಕಿ ಮತ್ತು ಎಳ್ಳಿನ ವೈಜ್ಞಾನಿಕ ಹಾಗು ಆಧ್ಯಾತ್ಮಿಕ ಹಿನ್ನೆಲೆ.",
    briefEn: "The spiritual and material reasons behind using cooked rice and sesame for ancestor offerings.",
    sloka: {
      sanskrit: "पिण्डं दद्यात् प्रयत्नेन गयाश्राद्धे च भक्तिमान्।\nअन्नेनैव शरीरस्य निर्माणं जायते यतः॥",
      transliteration: "piṇḍaṁ dadyāt prayatnena gayāśrāddhe ca bhaktimān |\nannenaiva śarīrasya nirmāṇaṁ jāyate yataḥ ||",
      translationKn: "ಮನುಷ್ಯನ ಶರೀರವು ಅನ್ನದ ಮೂಲಕವೇ ಹರಳುಗಟ್ಟಿದೆ ಮತ್ತು ಜೀವ ಪಡೆಯುತ್ತದೆ, ಹಾಗಾಗಿ ಅನ್ನ ಪಿಂಡವೇ ಸೂಕ್ತ ಮಾಧ್ಯಮ.",
      translationEn: "Because the physical form is constructed and nourished strictly from food grain, food is the true universal transmitter to convey devotion.",
      meaningKn: "ಅನ್ನವು ಸಕಲ ಜೀವಿಗಳ ಸ್ಥೂಲ ಮತ್ತು ಸೂಕ್ಷ್ಮ ಶಕ್ತಿಗಳಿಗೆ ಮೂಲಕಾರಣ ಎಂಬುದನ್ನು ಪ್ರತಿಪಾದಿಸುವ ಶ್ಲೋಕ.",
      meaningEn: "Explains that since human ancestors nurtured descendants with physical grain, offering grain bridges biological memory."
    },
    overviewKn: "ಮನುಷ್ಯನ ದೇಹವು ಅನ್ನ ಮತ್ತು ಜಲದಿಂದ ರೂಪುಗೊಂಡಿರುತ್ತದೆ (ಅನ್ನಮಯ ಕೋಶ). ಆಹಾರದಲ್ಲಿನ ಸತ್ವವೇ ಮುಂದಿನ ಪೀಳಿಗೆಯ ಸೃಷ್ಟಿಗೆ ಕಾರಣವಾಗುತ್ತದೆ. ಹಾಗಾಗಿ, ಚೇತನಕ್ಕೆ ಶಕ್ತಿ ನೀಡಲು ಅನ್ನದ ಉಂಡೆಯನ್ನು (ಪಿಂಡ) ಮಾಡಿಕೊಡಲಾಗುತ್ತದೆ.",
    overviewEn: "Our biological bodies are built entirely from grain (Annamaya Kosha). Deceased lineage chains feel the subtle vibrations of memory through the same DNA medium. Mashed cooked rice consolidated with black sesame acts as a physical-metaphysical conductor.",
    whyKn: "ಅನ್ನಪಿಂಡಕ್ಕೆ ತುಪ್ಪ ಮತ್ತು ಕಪ್ಪು ಎಳ್ಳನ್ನು ಬೆರೆಸುವುದರಿಂದ ಅದು ದೀರ್ಘಕಾಲದವರೆಗೆ ಚೇತನಕ್ಕೆ ಅಗತ್ಯ ಶಕ್ತಿಯನ್ನು ತಲುಪುಸುವ ಸೂಕ್ಷ್ಮ ಕಂಪನಗಳನ್ನು ಹೊರಸೂಸುತ್ತದೆ ಎಂದು ಶಾಸ್ತ್ರಗಳು ಹೇಳುತ್ತವೆ.",
    whyEn: "Clarified butter and black sesame create an electromagnetic coherence in the offering, helping it scale non-physical dimensions cleanly.",
    sourceKn: "ತೈತ್ತಿರೀಯ ಉಪನಿಷತ್ - ಅನ್ನ ರಸಾನುಪ್ರವಿಷ್ಟ",
    sourceEn: "Taittiriya Upanishat (Annamaya discussion), Garuda Purana"
  }
];

export const SCRIPTURAL_LIBRARY = [
  {
    category: "Vedas",
    titleKn: "ಋಗ್ವೇದ ೧೦ನೇ ಮಂಡಲ - ಪಿತೃ ಸೂಕ್ತ",
    titleEn: "Rigveda Mandala 10 - Pitru Sukta",
    briefKn: "ಪೂರ್ವಜರ ಆವಾಹನೆ ಮತ್ತು ಅವರಿಗೆ ಜ್ಞಾನದ ಜಲವನ್ನು ಅರ್ಪಿಸುವ ಪುರಾತನ ಮಂತ್ರಗಳು.",
    briefEn: "The oldest layer of Sanskrit prayers calling upon the friendly ancestral spirits to accept soma.",
    reference: "Rigveda 10.15.1 - 14"
  },
  {
    category: "Smritis",
    titleKn: "ಮನುಸ್ಮೃತಿ - ಪಿತೃ ಕಾರ್ಯ ಅಧ್ಯಾಯ",
    titleEn: "Manu Smriti - Chapter on Ancestral Duties",
    briefKn: "ಆಶೌಚದ ನಿಯಮಗಳು, ಧರ್ಮ ಮತ್ತು ಸತ್ಕರ್ಮದ ಹಂಚಿಕೆಯನ್ನು ವಿವರಿಸುವ ಸ್ಮೃತಿ ಗ್ರಂಥ.",
    briefEn: "Legal and spiritual guidelines on daily purity, mourning, and the order of inheritance.",
    reference: "Manu Smriti Chapter 3"
  },
  {
    category: "Grihya Sutras",
    titleKn: "ಆಶ್ವಲಾಯನ ಗೃಹ್ಯಸೂತ್ರ",
    titleEn: "Ashvalayana Grihya Sutras",
    briefKn: "ಗೃಹಸ್ಥರಿಗಾಗಿ ಅಂತ್ಯೇಷ್ಟಿ ಮತ್ತು ಶ್ರಾದ್ಧಕರ್ಮದ ಅಚ್ಚುಕಟ್ಟಾದ ಗೃಹ್ಯವಿಧಾನಗಳು.",
    briefEn: "Meticulous manuals detailing householders' daily rites, cremation coordinates, and Pinda measurements.",
    reference: "Asvalayana Grihya Sutra Chapter 4"
  },
  {
    category: "Purana references",
    titleKn: "ಗರುಡ ಪುರಾಣ - ಪ್ರೇತಕಾಂಡ",
    titleEn: "Garuda Purana - Preta Khanda",
    briefKn: "ಜೀವದ ಮರಣೋತ್ತರ ಪಯಣ, ಸೂಕ್ಷ್ಮ ಶರೀರದ ಪರಿವರ್ತನೆ ಮತ್ತು ಧರ್ಮದ ವಿಶ್ಲೇಷಣೆ.",
    briefEn: "The premier dialogue between Lord Hari and Garuda detailing the post-life transit and consequences of actions.",
    reference: "Garuda Purana Parts 1-45"
  }
];

// ADVANCED PUJARI POV SHLOKA REPOSITORY (STOTRAMALA)
export const STOTRAMALA_REPOSITORY = [
  {
    id: "stotra-yama-sukta",
    titleKn: "ಯಮ ಸೂಕ್ತಂ (ಋಗ್ವೇದ ೧೦.೧೪)",
    titleEn: "Yama Suktam (Rigveda 10.14)",
    categoryKn: "ವೈದಿಕ ಸೂಕ್ತಗಳು",
    categoryEn: "Vedic Suktas",
    sanskrit: "परेयिवांसं प्रवतो महीरनु बहुभ्यः पन्थामनुपस्पशानम्।\nवैवस्वतं संगमनं जनानां यमं राजानं हविषा दुवस्य॥\nयमराजं पितृराजं च धर्मराजं च पूजयामि॥",
    transliteration: "pareyivāṁsaṁ pravato mahīranu bahubhyaḥ panthāmanupaspasānām |\nvaivasvataṁ saṅgamanaṁ janānāṁ yamaṁ rājānaṁ haviṣā duvasya ||\nyamarājaṁ pitṛrājaṁ ca dharmarājaṁ ca pūjayāmi ||",
    meaningKn: "ಮಹತ್ತಾದ ಪ್ರವಾಹಗಳ ಮಾರ್ಗವಾಗಿ ತೆರಳಿದವನೂ, ಅನೇಕ ಜನರಿಗೆ ಯಮಮಾರ್ಗವನ್ನು ನಿರ್ಮಿಸಿದವನೂ, ಮೃತರ ಸಮರಸಕರ್ತನೂ ಆದ ವೈವಸ್ವತ ಸುತ ಯಮರಾಜನಿಗೆ ನಮ್ಮ ಆಹುತಿ ಮತ್ತು ನಮಸ್ಕಾರಗಳು.",
    meaningEn: "Honor the King Yama, son of Vivasvan, the assembler of men, who departed along the mighty heights and mapped paths for many.",
    priestNoteKn: "ಉಪಯೋಗ: ದಹನ ಕಾಲದಲ್ಲಿ ಅಥವಾ ಹನ್ನೊಂದನೇ ದಿನದ ಷೋಡಶ ಮಂತ್ರ ಹೋಮದಲ್ಲಿ ಯಮನ ಆವಾಹನೆಗೆ ಈ ಮಂತ್ರವನ್ನು ಪಠಿಸಿರಿ.",
    priestNoteEn: "Priest Application: Recite during cremation transitions, and on the 11th-day Yamadharma rituals to sate the cosmic judge of actions."
  },
  {
    id: "stotra-pitru-sukta",
    titleKn: "ಪಿತೃ ಸೂಕ್ತಂ (ಋಗ್ವೇದ ೧೦.೧೫)",
    titleEn: "Pitru Suktam (Rigveda 10.15)",
    categoryKn: "ಪಿತೃ ಕಾರ್ಯಗಳು",
    categoryEn: "Pitru Karma Rites",
    sanskrit: "उदीरतामवर उत्परास उन्मध्यमाः पितर उग्ररूपाः।\nअसुं य ईयुरवृका ऋतज्ञास्ते नोऽवन्तु पितरो हवेषु॥\nॐ पितृभ्यः स्वधायिभ्यः स्वधानमः॥",
    transliteration: "udīratāmavara utparāsa unmadhyamāḥ pitara ugrarūpāḥ |\nasuṁ ya īyuravṛkā ṛtajñāste no'vantu pitaro haveṣu ||\nom pitṛbhyaḥ svadhāyibhyaḥ svadhānamaḥ ||",
    meaningKn: "ಕೆಳಗಿನ, ಮಧ್ಯಮ ಮತ್ತು ಮೇಲಿನ ಲೋಕದ ಉಗ್ರರೂಪದ ಅತ್ಯುನ್ನತ ಪಿತೃಗಳು ಏಳಲಿ. ಯಜ್ಞ ಭಾಗವನ್ನು ಸ್ವೀಕರಿಸಿ ಸಮಸ್ತ ವಂಶಸ್ಥರಿಗೆ ಮಂಗಲವನು ಬಕ್ಷಿಸಲಿ.",
    meaningEn: "Let the lower, middle, and higher ancestors arise! May they, who are righteous and truthful, protect us in our prayers and guide us.",
    priestNoteKn: "ಉಪಯೋಗ: ಪಿತೃಪಕ್ಷ ಅಮಾವಾಸ್ಯೆ ತರ್ಪಣ ಹಾಗು ವಾರ್ಷಿಕ ಶ್ರಾದ್ಧದಲ್ಲಿ ಮುಖ್ಯ ಗೋದಾನ ಹಾಗು ತಪ್ತ ಪಿಂಡಪ್ರದಾನ ಕಾಲದಲ್ಲಿ ಜಪಿಸಿರಿ.",
    priestNoteEn: "Priest Application: Essential for Tarpana and active Yearly Shraddhas to establish mental links with ancestors."
  },
  {
    id: "stotra-vaitarani-prarthana",
    titleKn: "ವೈತರಣೀ ಗೋದಾನ ಪ್ರಾರ್ಥನೆ ಶ್ಲೋಕ",
    titleEn: "Vaitarani Cow Donation Prarthana",
    categoryKn: "ದಕ್ಷಿಣೆ ಮತ್ತು ದಾನಗಳು",
    categoryEn: "Dana & Gifts",
    sanskrit: "धेनुके वैतरणि त्वं हि सर्वसौख्यप्रदायिनी।\nयमद्वारे महाघोरे तर्तुं देहि नमोऽस्तु ते॥\nसवैतरण्या मुच्येत प्रेतो दुःखार्णवाद्वै॥",
    transliteration: "dhenuke vaitaraṇi tvaṁ hi sarvasaukhyapradāyinī |\nyamadvāre mahāghore tartuṁ dehi namo'stu te ||\nsavaitaraṇyā mucyeta preto duḥkhārṇvād-vai ||",
    meaningKn: "ಓ ಕಪಿಲ ಧೇನುವೇ (ಹಸುವೇ), ನೀನು ಎಲ್ಲಾ ಭೌತಿಕ ಸುಖ ಶಾಂತಿಯನ್ನು ಕೊಡುವವಳು. ಅತ್ಯಂತ ಭಯಾನಕವಾದ ಯಮದ್ವಾರದ ವೈತರಣಿ ನದಿಯನ್ನು ದಾಟಲು ನನಗೆ ಧೈರ್ಯ ಹಾಗೂ ಆಧಾರವಾಗು.",
    meaningEn: "O Cow Vaitarani, granter of all comforts! Help the soul cross the terrifying Vaitarani river at the gateway of Death; my salutations to you.",
    priestNoteKn: "ಉಪಯೋಗ: ೧೧ನೇ ದಿನದ ಮಹತ್ವದ ವೈತರಣಿ ಗೋದಾನದ ಸಮಯದಲ್ಲಿ ಕಪಿಲ ಗೋವಿನ ಹಣೆ ಸವರಿ ಕಿವಿಯಲ್ಲಿ ಹೇಳುವ ದಾನಾರ್ಥ ಸಂಕಲ್ಪ ಶ್ಲೋಕ.",
    priestNoteEn: "Priest Application: Recite precisely as the Karta grips the cow's tail or drops yellow wheat grains on her feet during Vaitarani Dana."
  },
  {
    id: "stotra-sapindikarana-unison",
    titleKn: "ಸಪಿಂಡನ ಪಿಂಡ ಸಂಯೋಜನ ಮಂತ್ರಮ್",
    titleEn: "Sapindikarana Integration Mantra",
    categoryKn: "ಸಂಸ್ಕಾರ ಮಂತ್ರಗಳು",
    categoryEn: "Samskara Liturgies",
    sanskrit: "समाना व आकूती समाना हृदयानि वः।\nसमानमस्तु वो मनो यथा वः सुसहासति॥\nॐ अमुकप्रेतः पितृरूपी भूत्वा सदा मोदताम्॥",
    transliteration: "samānā va ākūtī samānā hṛdayāni vaḥ |\nsamānamastu vo mano yathā vaḥ susahāsati ||\nom amuka-pretaḥ pitṛrūpī bhūtvā sadā modatām ||",
    meaningKn: "ನಿಮ್ಮ ಸಂಕಲ್ಪಗಳು ಒಂದಾಗಲಿ, ನಿಮ್ಮ ಹೃದಯಗಳು ಜೊತೆಯಾಗಲಿ. ನಿಮ್ಮ ಮನವು ಒಂದಾಗಿ ಪಿತೃಲೋಕದ ನಿರಂತರ ಆನಂದ ಶಾಂತಿಯಲ್ಲಿ ಸಮ್ಮಿಲನಗೊಳ್ಳಲಿ.",
    meaningEn: "May your aims be common, your hearts in unison, and your minds as one, so that you remain in perfect divine union with the ancestors."
    ,
    priestNoteKn: "ಉಪಯೋಗ: ೧೨ನೇ ದಿನ ಪ್ರೇತ ಪಿಂಡವನ್ನು ಒಡೆದು ಪಿತೃಗಳ ಮೂರು ಪಿಂಡಗಳಿಗೆ ಲೀನಗೊಳಿಸುವ ಅಂತಿಮ ಸಂಯೋಜನ ಕ್ಷಣದಲ್ಲಿ ಪಟ್ಟುಹಿಡಿದು ಹೇಳುವ ಶಿಖರ ಮಂತ್ರ.",
    priestNoteEn: "Priest Application: The pinnacle transition chant recited on Day 12 when joining the slices to symbolize formal release from ghost state."
  },
  {
    id: "stotra-mrityunjaya",
    titleKn: "ಮಹಾ ಮೃತ್ಯುಂಜಯ ಮಂತ್ರ",
    titleEn: "Maha Mrityunjaya Mantra",
    categoryKn: "ಪ್ರಾರ್ಥನೆ ಮತ್ತು ಶಾಂತಿ",
    categoryEn: "Prayers & Peace Rites",
    sanskrit: "त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय माऽमृतात्॥",
    transliteration: "tryambakaṁ yajāmahe sugandhiṁ puṣṭivardhanam |\nurvārukamiva bandhanān mṛtyor mukṣīya mā'mṛtāt ||",
    meaningKn: "ಮೂರು ಕಣ್ಣಿನ ಸುಗಂಧಮಯ ಶಕ್ತಿದಾಯಕ ಮಹಾದೇವನನ್ನು ಆರಾಧಿಸುತ್ತೇವೆ. ಕಳಿತ ಕಲ್ಲಂಗಡಿ ಹಣ್ಣು ಬಳ್ಳಿಯಿಂದ ತಂತಾನೇ ಕಳಚುವಂತೆ ಸಾವು ಮತ್ತು ಸಂಕೋಲೆಯಿಂದ ನಮ್ಮನ್ನು ಅಮರತ್ವದೆಡೆಗೆ ಹರಿಸಿ.",
    meaningEn: "We worship the three-eyed Lord Shiva, who is fragrant and nourishes all. Just as a ripe melon is effortlessly separated from the vine, may we be liberated from death, but not from immortality.",
    priestNoteKn: "ಉಪಯೋಗ: ಸಾಂತ್ವನ ಸಂದರ್ಭದಲ್ಲಿ, ಅಶುದ್ಧಿ ಕಾಲದ ತೀವ್ರ ನಕಾರಾತ್ಮಕ ಶಕ್ತಿ ಕಳಚಲು ಮತ್ತು ಆಶೌಚ ಮುಕ್ತಾಯಕ್ಕೆ ಜಪ ನಡೆಸಲು ಅತ್ಯುತ್ತಮ.",
    priestNoteEn: "Priest Application: Ideal chant for purifying spaces, comforting the grieving household, and offering planetary stability."
  },
  {
    id: "stotra-kalasha-kumbha",
    titleKn: "ಕಲಶ ಪೂಜಾ ಸ್ಥಾಪನಾ ಮಂತ್ರ",
    titleEn: "Kalasha Consecration Mantra",
    categoryKn: "ಸಂಸ್ಕಾರ ಮಂತ್ರಗಳು",
    categoryEn: "Samskara Liturgies",
    sanskrit: "कलशस्य मुखे विष्णुः कण्ठे रुद्रः समाश्रितः।\nमूले त्वस्य स्थितो ब्रह्मा मध्ये मातृगणाः स्मृताः॥\nऋग्वेद्योऽथ यजुर्वेदः सामवेदोऽप्यथर्वणः॥",
    transliteration: "kalaśasya mukhe viṣṇuḥ kaṇṭhe rudraḥ samāśritaḥ |\nmūle tvasya sthito brahmā madhye mātṛgaṇāḥ smṛtāḥ ||\nṛgvedyo'tha yajurvedaḥ sāmavedo'pyatharvaṇaḥ ||",
    meaningKn: "ಕಲಶದ ಮುಖದಲ್ಲಿ ವಿಷ್ಣು, ಕಂಠದಲ್ಲಿ ರುದ್ರ, ಮೂಲದಲ್ಲಿ ಬ್ರಹ್ಮ ವಾಸವಿದ್ದಾರೆ. ಮಧ್ಯಭಾಗದಲ್ಲಿ ಮಾತೃಕೆಗಳು ನೆಲಸಿದ್ದಾರೆ. ಇದರೊಳಗೆ ನಾಲ್ಕೂ ವೇದಗಳು ಪ್ರವಹಿಸುತ್ತವೆ.",
    meaningEn: "In the mouth of the Kalasha resides Lord Vishnu, in its neck is Lord Shiva, at its base is Lord Brahma. The mother goddesses are in the middle, and all four Vedas reside inside."
    ,
    priestNoteKn: "ಉಪಯೋಗ: ದಿನ ೧೦ ಮತ್ತು ದಿನ ೧೩ ರ ಪುಣ್ಯಹವಾಚನ ಕಲಶಗಳಿಗೆ ನೀರು ತುಂಬಿ ಹೂವಿನಿಂದ ಅಲಂಕರಿಸುವಾಗ ಪಠಿಸಿರಿ.",
    priestNoteEn: "Priest Application: Recite while establishing holy water jars for purification, invoking physical-metaphysical rivers."
  }
];

export const FAQS = [
  {
    qKn: "ಯಾರು ಅಂತ್ಯಕ್ರಿಯೆ ಮತ್ತು ಶ್ರಾದ್ಧ ಮಾಡಲು ಅರ್ಹರು?",
    qEn: "Who is qualified to perform the daily and annual rites?",
    aKn: "ಶಾಸ್ತ್ರಗಳ ಪದ್ಧತಿಗಳಂತೆ ಮಗನಿಗೆ ಪ್ರಥಮ ಆದ್ಯತೆ ಇದೆ. ಮಗನಿಲ್ಲದಿದ್ದರೆ ಜ್ಞಾತಿಗಳು (ಸೋದರರು), ಮೊಮ್ಮಗ, ದತ್ತುಪುತ್ರ ಅಥವಾ ಧರ್ಮಪತ್ನಿ ಸಹ ಸೂಕ್ತ ಪುರೋಹಿತರ ಸಮ್ಮುಖದಲ್ಲಿ ಕರ್ತೃತ್ವ ವಹಿಸಬಹುದು.",
    aEn: "According to scriptures, the eldest son has first priority. In his absence, younger brothers, grandsons, adopted sons, or the spouse can take up the mantle under scholars' support.",
    topic: "ritual"
  },
  {
    qKn: "ತಿಥಿಯು ಆಚರಣೆಯ ಮರುದಿನವೇ ಓವರ್‌ಲ್ಯಾಪ್ ಆದರೆ ಯಾವ ನಿಯಮ ಪಾಲಿಸಬೇಕು?",
    qEn: "What if there is a Tithi overlap during calculations?",
    aKn: "ಸೂರ್ಯೋದಯ ವ್ಯಾಪ್ತಿ ಹೊಂದಿದ ತಿಥಿಯೇ ಮುಖ್ಯ. ಒಂದು ವೇಳೆ ಕರ್ತೃ ಸಿದ್ಧನಿಲ್ಲದಿದ್ದರೆ ಅಥವಾ ಗ್ರಸ್ತ ಕಾಲ ಬಂದಾಗ ಸ್ಥಳೀಯ ಪಂಚಾಂಗ ಜ್ಯೋತಿಷ್ಯ ಅಥವಾ ಪುರೋಹಿತವರ್ಗದ ವಿಶೇಷ 'ಕುತಪ ಕಾಲ' (ಮಧ್ಯಾಹ್ನದ ೧೧:೩೬ ದಿಂದ ೧೨:೨೪) ನಿಯಮವನ್ನು ಅನ್ವಯಿಸಬೇಕು.",
    aEn: "Priests must calculate sunrise-based Tithi boundaries. In case of dual tithi days, refer to 'Kutapa Kala' (11:36 AM to 12:24 PM) since ancestors accept offerings strictly during mid-solstice.",
    topic: "astronomy"
  },
  {
    qKn: "ಅನಿವಾರ್ಯವಾಗಿ ಸೂತಕ ಕಾಲದಲ್ಲಿ ಬೇರೆ ಊರಿನಲ್ಲಿ ಪಿಂಡ ಇಡಲು ಉಪಾಯವಿದೆಯೇ?",
    qEn: "Can intermediate pinda rites be performed remotely in emergencies?",
    aKn: "ಹೌದು. ಸಾಧ್ಯವಾಗದಿದ್ದಲ್ಲಿ ಸಮೀಪದ ಪವಿತ್ರ ದೇವಸ್ಥಾನದ ಧರ್ಮಶಾಲೆಯಲ್ಲಿ ಅಥವಾ ಜಲತೀರದಲ್ಲಿ 'ಪ್ರತ್ಯಕ್ಷ ಕೃತ ಪ್ರೇತ ಕಶೋಧನೆ' ನಡೆಸಿ ಶಿಲಾ ಸ್ಥಾಪನೆಯನ್ನು ಪಕ್ಕದ ನದಿಯಲ್ಲೇ ವಿಸರ್ಜಿಸಬಹುದು.",
    aEn: "Yes. If emergency travel occurs, the Karta can undergo localized purification. Under a purohit's remote guidance, Preta-Shilas are established near any clean running water pool.",
    topic: "ritual"
  }
];
