export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const questions: Question[] = [
  {
    id: 1,
    question: "What is the definition of Medical Terminology?",
    options: [
      "A casual language used by patients to describe symptoms and lifestyle habits",
      "A specialized language used by healthcare professionals to describe the human body, conditions, procedures, and treatments in a precise and standardized way",
      "An ancient language restricted strictly to historical academic books and medical history",
      "A secret code used to hide diagnosis details from public patients"
    ],
    correctAnswer: 1,
    explanation: "According to page 1 of the document, Medical Terminology is a specialized language used by healthcare professionals to describe the human body, conditions, procedures, and treatments in a precise and standardized way."
  },
  {
    id: 2,
    question: "Which part of a medical word indicates the core meaning, usually representing a body part or system?",
    options: [
      "Suffix",
      "Prefix",
      "Combining Vowel",
      "Root"
    ],
    correctAnswer: 3,
    explanation: "The 'Root' represents the core meaning of the word, usually indicating a body part or system. Examples include 'cardi' for heart and 'gastr' for stomach."
  },
  {
    id: 3,
    question: "What does the root 'cardi' indicate in medical terminology?",
    options: [
      "Stomach",
      "Brain",
      "Heart",
      "Kidney"
    ],
    correctAnswer: 2,
    explanation: "Page 1 lists 'cardi' as an example of a root meaning 'heart'."
  },
  {
    id: 4,
    question: "What does the root 'gastr' indicate in medical terminology?",
    options: [
      "Intestines",
      "Stomach",
      "Lungs",
      "Blood"
    ],
    correctAnswer: 1,
    explanation: "Page 1 lists 'gastr' as an example of a root meaning 'stomach'."
  },
  {
    id: 5,
    question: "Where does a 'Prefix' appear in a medical word and what does it do?",
    options: [
      "Appears at the end of a word and indicates a disease",
      "Appears in the middle of a word to connect two root words",
      "Appears at the beginning of a word and modifies the meaning (location, number, time, etc.)",
      "Appears only when describing medications"
    ],
    correctAnswer: 2,
    explanation: "A prefix appears at the beginning of a word and modifies its meaning, such as indicating location, number, time, etc. Examples include hyper- and brady-."
  },
  {
    id: 6,
    question: "Which of the following describes the meaning of the prefix 'hyper-'?",
    options: [
      "Slow",
      "Below",
      "Excessive",
      "Within"
    ],
    correctAnswer: 2,
    explanation: "Page 1 and page 2 identify the prefix 'hyper-' as meaning 'excessive'."
  },
  {
    id: 7,
    question: "Which of the following describes the meaning of the prefix 'brady-'?",
    options: [
      "Fast",
      "Slow",
      "Double",
      "Against"
    ],
    correctAnswer: 1,
    explanation: "Page 1 and page 2 identify the prefix 'brady-' as meaning 'slow'."
  },
  {
    id: 8,
    question: "Where does a 'Suffix' appear and what does it often indicate?",
    options: [
      "Appears at the end of a word, often indicating a procedure, condition, or disease",
      "Appears at the beginning of a word, indicating a body part",
      "Appears between two roots to make them easy to pronounce",
      "Appears only in pharmacological terms"
    ],
    correctAnswer: 0,
    explanation: "A Suffix appears at the end of a word, often indicating a procedure, condition, or disease. Examples include -itis (inflammation) and -ectomy (surgical removal)."
  },
  {
    id: 9,
    question: "What does the suffix '-itis' indicate?",
    options: [
      "Surgical removal",
      "Inflammation",
      "Pain",
      "Study of"
    ],
    correctAnswer: 1,
    explanation: "Page 1 lists '-itis = inflammation' as a key medical suffix example."
  },
  {
    id: 10,
    question: "What does the suffix '-ectomy' indicate?",
    options: [
      "Surgical removal",
      "Inflammation",
      "Disease",
      "Specialist"
    ],
    correctAnswer: 0,
    explanation: "Page 1 lists '-ectomy = surgical removal' as a key medical suffix example."
  },
  {
    id: 11,
    question: "Which type of medical term describes body parts, such as femur, liver, and nephron?",
    options: [
      "Pathological Terms",
      "Pharmacological Terms",
      "Procedural Terms",
      "Anatomical Terms"
    ],
    correctAnswer: 3,
    explanation: "Anatomical Terms describe parts of the body (e.g., femur, liver, nephron) as stated on page 1."
  },
  {
    id: 12,
    question: "Terms such as 'diabetes' and 'arthritis' describe diseases and conditions. These are classified as:",
    options: [
      "Anatomical Terms",
      "Procedural Terms",
      "Pathological Terms",
      "Pharmacological Terms"
    ],
    correctAnswer: 2,
    explanation: "Pathological Terms describe diseases and conditions (e.g., diabetes, arthritis)."
  },
  {
    id: 13,
    question: "Which of the following is an example of a 'Procedural Term' used to describe treatments or interventions?",
    options: [
      "Appendectomy",
      "Diabetes",
      "Femur",
      "Analgesic"
    ],
    correctAnswer: 0,
    explanation: "Page 1 states that Procedural Terms describe treatments or interventions, giving 'appendectomy' and 'MRI' as examples."
  },
  {
    id: 14,
    question: "Which terms are related to drugs and medications, such as 'analgesic' and 'antihypertensive'?",
    options: [
      "Anatomical Terms",
      "Pharmacological Terms",
      "Pathological Terms",
      "Procedural Terms"
    ],
    correctAnswer: 1,
    explanation: "Pharmacological Terms are related to drugs and medications (e.g., analgesic, antihypertensive)."
  },
  {
    id: 15,
    question: "According to the document, which of the following is NOT listed as a point of importance for Medical Terminology?",
    options: [
      "Ensures accurate communication among healthcare providers",
      "Reduces errors in diagnosis and treatment",
      "Allows efficient documentation in medical records",
      "Provides patients with a way to self-prescribe medications"
    ],
    correctAnswer: 3,
    explanation: "The three points of importance on page 2 are: 1. Accurate communication, 2. Reduced errors, and 3. Efficient documentation. Self-prescribing is not one of them."
  },
  {
    id: 16,
    question: "Directional and positional terms describe which of the following in the body?",
    options: [
      "The chemical structure of pharmaceutical compounds",
      "The location or orientation in the body",
      "The severity of disease symptoms",
      "The chronological steps of a surgical treatment"
    ],
    correctAnswer: 1,
    explanation: "Directional and Positional Terms describe location or orientation in the body, as stated on page 2."
  },
  {
    id: 17,
    question: "What is the meaning of the directional term 'Anterior (ventral)'?",
    options: [
      "Back",
      "Above",
      "Front",
      "Below"
    ],
    correctAnswer: 2,
    explanation: "Anterior (ventral) means 'Front' as defined on page 2."
  },
  {
    id: 18,
    question: "What is the meaning of the directional term 'Posterior (dorsal)'?",
    options: [
      "Front",
      "Back",
      "Toward the midline",
      "Away from the midline"
    ],
    correctAnswer: 1,
    explanation: "Posterior (dorsal) means 'Back' as defined on page 2."
  },
  {
    id: 19,
    question: "What is the meaning of the directional term 'Superior'?",
    options: [
      "Above",
      "Below",
      "Front",
      "Toward the midline"
    ],
    correctAnswer: 0,
    explanation: "Superior means 'Above' as defined on page 2."
  },
  {
    id: 20,
    question: "What is the meaning of the directional term 'Inferior'?",
    options: [
      "Above",
      "Below",
      "Toward the midline",
      "Away from the midline"
    ],
    correctAnswer: 1,
    explanation: "Inferior means 'Below' as defined on page 2."
  },
  {
    id: 21,
    question: "What is the meaning of the directional term 'Medial'?",
    options: [
      "Away from the midline",
      "Toward the midline",
      "Above",
      "Back"
    ],
    correctAnswer: 1,
    explanation: "Medial means 'Toward the midline' as defined on page 2."
  },
  {
    id: 22,
    question: "What is the meaning of the directional term 'Lateral'?",
    options: [
      "Toward the midline",
      "Above",
      "Away from the midline",
      "Below"
    ],
    correctAnswer: 2,
    explanation: "Lateral means 'Away from the midline' (or 'Side') as defined on page 2 and page 8."
  },
  {
    id: 23,
    question: "Which of the following is the prefix for 'below' or 'under'?",
    options: [
      "Hyper-",
      "Hypo-",
      "Tachy-",
      "Pre-"
    ],
    correctAnswer: 1,
    explanation: "The prefix 'Hypo-' means 'below' or 'under' (example: Hypoglycemia)."
  },
  {
    id: 24,
    question: "Which prefix indicates 'fast' in medical terms like 'Tachycardia'?",
    options: [
      "Brady-",
      "Pre-",
      "Intra-",
      "Tachy-"
    ],
    correctAnswer: 3,
    explanation: "The prefix 'Tachy-' means 'fast' (example: Tachycardia)."
  },
  {
    id: 25,
    question: "What is a 'Combining Form' and what is its purpose?",
    options: [
      "A combination of three suffixes to create a disease name",
      "A root word combined with a vowel (usually o) to make words easier to pronounce",
      "A mixture of Latin and English prefixes to shorten words",
      "A method of combining drugs for patient treatments"
    ],
    correctAnswer: 1,
    explanation: "A combining form is a root word combined with a vowel (usually o). Its purpose is to make words easier to pronounce, such as cardi/o + logy = cardiology."
  },
  {
    id: 26,
    question: "According to the rules on how to define medical words, which part should be defined FIRST?",
    options: [
      "The prefix first",
      "The root first",
      "The suffix first",
      "The combining vowel first"
    ],
    correctAnswer: 2,
    explanation: "As stated on page 3: '1-Define the suffix first, 2-Then define the first part of the word, 3-Then the second part (if there is one)'."
  },
  {
    id: 27,
    question: "Which of the following statements is true about Neurologists?",
    options: [
      "They primarily treat people who are emotionally nervous",
      "They treat people who have something wrong with their nervous system including the brain, spinal cord, and nerves",
      "They only perform surgeries on bones and muscles",
      "They are specialists who prescribe glasses for eye measurements"
    ],
    correctAnswer: 1,
    explanation: "Page 3 notes: 'Neurologists do not work with people who are \"nervous.\" They treat people who have something wrong with their nervous system including the brain, the spinal cord and the nerves.'"
  },
  {
    id: 28,
    question: "What is defined as a 'pathological condition; lack of ease'?",
    options: [
      "Root",
      "Prefix",
      "Suffix",
      "Disease"
    ],
    correctAnswer: 3,
    explanation: "Page 3 defines 'Disease' as a 'pathological condition; lack of ease'."
  },
  {
    id: 29,
    question: "What does the medical term suffix '-plegia' indicate?",
    options: [
      "Inflammation",
      "Surgical removal",
      "Paralysis (not being able to move or not functioning)",
      "Disease of skin"
    ],
    correctAnswer: 2,
    explanation: "Page 3 states: '-Plegia is the medical term for paralysis (not being able to move or not functioning)'."
  },
  {
    id: 30,
    question: "What is 'Quadriplegia'?",
    options: [
      "Paralysis of one half of the body",
      "Paralysis of all four limbs (both arms and both legs)",
      "Paralysis of only the facial muscles",
      "Paralysis of more than one internal organ"
    ],
    correctAnswer: 1,
    explanation: "Page 3 states: 'Quadriplegia is paralysis of all four limbs both arms and both legs'."
  },
  {
    id: 31,
    question: "Match the suffix '-logy' with its correct meaning:",
    options: [
      "Specialist",
      "Study of",
      "Surgical removal",
      "Practitioner or doctor"
    ],
    correctAnswer: 1,
    explanation: "Page 4 defines the suffix '-logy' as 'Study of' (example: Biology/Neurology)."
  },
  {
    id: 32,
    question: "Which suffix means 'Specialist'?",
    options: [
      "'-logist'",
      "'-pathy'",
      "'-algia'",
      "'-ist'"
    ],
    correctAnswer: 0,
    explanation: "Page 4 defines '-logist' as 'Specialist' (example: Oncologist)."
  },
  {
    id: 33,
    question: "Which suffix means 'Disease' as in 'Neuropathy'?",
    options: [
      "'-itis'",
      "'-pathy'",
      "'-algia'",
      "'-ectomy'"
    ],
    correctAnswer: 1,
    explanation: "Page 4 defines '-pathy' as 'Disease' (example: Neuropathy)."
  },
  {
    id: 34,
    question: "Which suffix means 'Pain' as in 'Neuralgia'?",
    options: [
      "'-itis'",
      "'-ectomy'",
      "'-algia'",
      "'-ist'"
    ],
    correctAnswer: 2,
    explanation: "Page 4 defines '-algia' as 'Pain' (example: Neuralgia)."
  },
  {
    id: 35,
    question: "Which suffix means 'Practitioner or doctor' as in 'Dentist'?",
    options: [
      "'-ist'",
      "'-logist'",
      "'-pathy'",
      "'-itis'"
    ],
    correctAnswer: 0,
    explanation: "Page 4 defines '-ist' as 'Practitioner or doctor' (example: Dentist)."
  },
  {
    id: 36,
    question: "What does the root 'Nephr/o' relate to?",
    options: [
      "Stomach",
      "Kidney-related",
      "Nerves",
      "Skin"
    ],
    correctAnswer: 1,
    explanation: "Page 5 defines 'Nephr/o' as 'Kidney-related' (example: Nephrology)."
  },
  {
    id: 37,
    question: "Which root relates to 'Woman' as in 'Gynecopathy'?",
    options: [
      "Andr/o",
      "Onc/o",
      "Gynec/o",
      "Psych/o"
    ],
    correctAnswer: 2,
    explanation: "Page 5 defines 'Gynec/o' as 'Woman' (example: Gynecopathy)."
  },
  {
    id: 38,
    question: "Which root relates to 'Man' as in 'Andropathy'?",
    options: [
      "Andr/o",
      "Gynec/o",
      "Onc/o",
      "Ped/o"
    ],
    correctAnswer: 0,
    explanation: "Page 5 defines 'Andr/o' as 'Man' (example: Andropathy)."
  },
  {
    id: 39,
    question: "What is the meaning of the root 'Onc/o'?",
    options: [
      "Nerves",
      "Tonsils",
      "Tumor / cancer",
      "Blood"
    ],
    correctAnswer: 2,
    explanation: "Page 5 defines 'Onc/o' as 'Tumor / cancer' (example: Oncologist)."
  },
  {
    id: 40,
    question: "What does the root 'Enter/o' represent?",
    options: [
      "Intestines",
      "Heart",
      "Kidneys",
      "Teeth"
    ],
    correctAnswer: 0,
    explanation: "Page 5 defines 'Enter/o' as 'Intestines' (example: Enteritis)."
  },
  {
    id: 41,
    question: "Which prefix indicates 'Within' as in 'Intramuscular' or 'Intravenous'?",
    options: [
      "Inter-",
      "Intra-",
      "Sub-",
      "Anti-"
    ],
    correctAnswer: 1,
    explanation: "Page 6 defines 'Intra-' as 'Within' (examples: Intramuscular, Intravenous)."
  },
  {
    id: 42,
    question: "Which prefix indicates 'Between' as in 'Intervertebral disks'?",
    options: [
      "Intra-",
      "Inter-",
      "Sub-",
      "Pre-"
    ],
    correctAnswer: 1,
    explanation: "Page 6 defines 'Inter-' as 'Between' (example: Intervertebral disks)."
  },
  {
    id: 43,
    question: "Which prefix indicates 'Against' as in 'Antibacterial' or 'Anti-inflammatory'?",
    options: [
      "Sub-",
      "Bi-",
      "Anti- (or Inti-)",
      "Dis-"
    ],
    correctAnswer: 2,
    explanation: "Page 6 defines 'Anti-' (spelled Inti- in some slide headers) as 'Against' (examples: Antibacterial, Anti-inflammatory)."
  },
  {
    id: 44,
    question: "What are the prefixes used for 'Half' as in 'Hemiplegia' or 'Semicircular'?",
    options: [
      "Uni- / Bi-",
      "Tri- / Quadri-",
      "Poly- / Multi-",
      "Hemi- / Semi-"
    ],
    correctAnswer: 3,
    explanation: "Page 7 defines 'Hemi-' and 'Semi-' as 'Half' (examples: Hemisphere, Hemiplegia, Hemicardia, Semicircular)."
  },
  {
    id: 45,
    question: "Which medical term is built from 'eye + measurement' to represent an instrument to measure different parts of the eye?",
    options: [
      "Ophthalmometer",
      "Ophthalmoscope",
      "Optician",
      "Audiometer"
    ],
    correctAnswer: 0,
    explanation: "Page 11 shows: 'Ophthalmometer (eye + measurement) = Instrument to measure different parts of the eye'."
  },
  {
    id: 46,
    question: "What is the medical combination for 'heart + kidney' having to do with both organs?",
    options: [
      "Gastrocardiac",
      "Cardionephric",
      "Cardioneural",
      "Neurocardiac"
    ],
    correctAnswer: 1,
    explanation: "Page 10 defines 'Cardionephric' as (heart + kidney), meaning 'having to do with the heart and the kidney'."
  },
  {
    id: 47,
    question: "What is 'Thermoplegia'?",
    options: [
      "Inflammation of joint due to cold",
      "Paralysis of the heart",
      "Heatstroke (heat + paralysis)",
      "Surgical removal of half of the stomach"
    ],
    correctAnswer: 2,
    explanation: "Page 11 defines 'Thermoplegia' as (heat + paralysis), meaning 'heatstroke'."
  },
  {
    id: 48,
    question: "What is the medical combination for 'stomach + paralysis'?",
    options: [
      "Gastroplegia",
      "Cardioplegia",
      "Thermoplegia",
      "Polyplegia"
    ],
    correctAnswer: 0,
    explanation: "Page 11 lists 'Gastroplegia (stomach + paralysis) = paralysis of the stomach'."
  },
  {
    id: 49,
    question: "Which term is built from 'after + birth' and refers to occurring after childbirth (relating to the mother)?",
    options: [
      "Prevertebral",
      "Subfebrile",
      "Postpartum",
      "Postfebrile"
    ],
    correctAnswer: 2,
    explanation: "Page 11 defines 'Postpartum' as (after + birth), which means 'occurring after childbirth (refers to the mother)'."
  },
  {
    id: 50,
    question: "What is the medical terminology combination for 'disk + surgical removal'?",
    options: [
      "Discectomy",
      "Vertebrectomy",
      "Heminephrectomy",
      "Hemigastrectomy"
    ],
    correctAnswer: 0,
    explanation: "Page 10 defines 'Discectomy' as (disk + surgical removal), meaning 'Surgical removal of an intervertebral disk'."
  }
];
