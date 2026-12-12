import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { OFFICIAL_LINKS } from '../data/atmasaadhaanData';
import { useExchangeRate } from '../context/ExchangeRateContext';
import { CourseItem, PagePath } from '../types';
import { formatInr, formatUsd } from '../utils/pricing';
import {
  getCourseVisualVariant,
  MasterPracticeVisual,
} from './MasterPracticeVisual';
import { AppLink } from './AppLink';
import { Breadcrumbs } from './Breadcrumbs';
import { MedicalDisclaimer } from './MedicalDisclaimer';

interface CourseDetailPageProps {
  course: CourseItem;
  onNavigate: (path: PagePath, preselectId?: string) => void;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({
  course,
  onNavigate,
}) => {
  const { rate } = useExchangeRate();
  const [selectedTierId, setSelectedTierId] = useState<string>(
    course.tiers[0].id
  );

  useEffect(() => {
    setSelectedTierId(course.tiers[0].id);
  }, [course.id]);

  const activeTier =
    course.tiers.find((t) => t.id === selectedTierId) || course.tiers[0];

  const tierIndex = Math.max(0, course.tiers.findIndex(t => t.id === activeTier.id));
  const levelBased = course.kicker === 'Level 1–4';
  const ajapa = activeTier.id === 'ajapa-japa';
  const ajapaModules = [
    {moduleNumber:'1',title:'Ajapa Japa foundations',topics:['Natural breath observation','Soham mantra awareness','Comfortable meditation posture']},
    {moduleNumber:'2',title:'Guided practice',topics:['Gentle breath-mantra coordination','Traditional inner awareness','Daily practice journal']},
    {moduleNumber:'3',title:'Teaching and integration',topics:['Guided meditation sequencing','Consent and adaptations','Practice demonstration and assessment']}
  ];
  const manualModules: Record<string, typeof course.curriculumModules> = {"pranayama/200hr":[{"moduleNumber":"1","title":"Classical Pranayama Texts and History · 15 Hours","topics":["Pranayama in the Yoga Sutras, Hatha Yoga Pradipika, Gheranda Samhita and selected Upanishadic sources; textual context and terminology."]},{"moduleNumber":"2","title":"Advanced Respiratory Anatomy and Physiology · 20 Hours","topics":["Respiratory mechanics, ventilation and gas exchange, respiratory control, CO₂ and O₂ concepts, autonomic regulation and limitations of physiological interpretations."]},{"moduleNumber":"3","title":"Breath Assessment and Preparation · 15 Hours","topics":["Observing breathing patterns, posture, mobility, diaphragmatic function, relaxation and preparatory practices."]},{"moduleNumber":"4","title":"Foundational Technique Mastery · 25 Hours","topics":["Detailed practice and teaching of Dirgha, sectional breathing, Sama Vritti, Ujjayi, Bhramari, Sheetali, Sheetkari and Nadi Shodhana."]},{"moduleNumber":"5","title":"Intermediate and Traditional Techniques · 30 Hours","topics":["Surya Bhedana, Chandra Bhedana, Viloma, introductory Bhastrika, Kapalabhati and other traditional variations, with suitable precautions."]},{"moduleNumber":"6","title":"Kumbhaka and Breath Ratios · 20 Hours","topics":["Antara and Bahya Kumbhaka concepts; ratio theory; preparatory work; contraindications; supervised, non-competitive progression."]},{"moduleNumber":"7","title":"Bandha, Mudra and Subtle Body · 15 Hours","topics":["Mula, Uddiyana and Jalandhara Bandha; relevant mudras; Prana Vayu; Nadi theory; traditional energetic explanations."]},{"moduleNumber":"8","title":"Meditation and Pranayama Integration · 10 Hours","topics":["Breath-led concentration, mantra with breath, transition from pranayama to meditation."]},{"moduleNumber":"9","title":"Teaching, Sequencing and Adaptations · 15 Hours","topics":["Progressive class plans, individual needs, safe cueing, modifications and referral boundaries."]},{"moduleNumber":"10","title":"Supervised Practicum · 20 Hours","topics":["Teaching demonstrations, observation records and practice portfolio."]},{"moduleNumber":"11","title":"Assessment · 15 Hours","topics":["Written examination, practical examination and submitted teaching portfolio."]}],"pranayama/300hr":[{"moduleNumber":"1","title":"Advanced Yogic Philosophy and Textual Studies · 25 Hours","topics":["Pranayama in classical yoga; detailed study of Hatha Yoga Pradipika and Gheranda Samhita; textual comparison and interpretation."]},{"moduleNumber":"2","title":"Advanced Respiratory Science · 30 Hours","topics":["Respiratory mechanics, chemoreceptors, autonomic regulation, respiratory rhythm, gas exchange and evidence-informed interpretation."]},{"moduleNumber":"3","title":"Breath Observation and Functional Assessment · 20 Hours","topics":["Posture, movement and breathing coordination; observation methods; limitations of non-clinical assessment."]},{"moduleNumber":"4","title":"Foundational and Intermediate Pranayama Mastery · 35 Hours","topics":["Detailed practice, teaching and adaptation of foundational and intermediate pranayama techniques."]},{"moduleNumber":"5","title":"Advanced Pranayama Techniques · 45 Hours","topics":["Advanced traditional variations of Nadi Shodhana, Ujjayi, Bhastrika, Kapalabhati, Surya Bhedana, Chandra Bhedana, Sheetali, Sheetkari and Viloma, where appropriate."]},{"moduleNumber":"6","title":"Kumbhaka, Ratios and Bandhas · 30 Hours","topics":["Antara and Bahya Kumbhaka, ratio principles, bandha integration, preparation, contraindications and supervised practice."]},{"moduleNumber":"7","title":"Prana, Nadi and Subtle Body Studies · 20 Hours","topics":["Pancha Prana, Upaprana, Nadi theory, Kundalini concepts and traditional energetic models."]},{"moduleNumber":"8","title":"Pranayama for Meditation and Contemplation · 15 Hours","topics":["Breath and mantra, concentration, meditation preparation and contemplative practice."]},{"moduleNumber":"9","title":"Teaching Specialisations and Adaptations · 20 Hours","topics":["Teaching mixed-level groups, individual instruction, older adults, stress-sensitive students and referral decisions."]},{"moduleNumber":"10","title":"Curriculum and Programme Design · 15 Hours","topics":["Designing 4-, 8- and 12-week programmes; learning outcomes, class plans and student records."]},{"moduleNumber":"11","title":"Supervised Teaching Practicum · 25 Hours","topics":["Teaching, observation, feedback, case reflections and portfolio."]},{"moduleNumber":"12","title":"Assessment · 20 Hours","topics":["Theory, practical, teaching demonstration and final project."]}],"pranayama/500hr":[{"moduleNumber":"1","title":"History, Philosophy and Classical Texts · 35 Hours","topics":["Yoga Sutras, Hatha Yoga Pradipika, Gheranda Samhita, selected Upanishads, historical development and interpretive methods."]},{"moduleNumber":"2","title":"Advanced Anatomy and Respiratory Physiology · 45 Hours","topics":["Respiratory system, mechanics, gas exchange, nervous-system regulation, respiratory control and evidence-based limitations."]},{"moduleNumber":"3","title":"Assessment, Preparation and Foundational Practice · 35 Hours","topics":["Breath observation, posture, diaphragmatic awareness, sectional breathing, full yogic breath and preparatory methods."]},{"moduleNumber":"4","title":"Foundational Pranayama Mastery · 45 Hours","topics":["Dirgha, Sama Vritti, Ujjayi, Bhramari, Nadi Shodhana, Sheetali, Sheetkari and related practices."]},{"moduleNumber":"5","title":"Intermediate Pranayama Mastery · 50 Hours","topics":["Surya Bhedana, Chandra Bhedana, Viloma, progressive alternate-nostril methods and appropriate intermediate variations."]},{"moduleNumber":"6","title":"Advanced and Traditional Pranayama · 60 Hours","topics":["Advanced traditional practice of Bhastrika, Kapalabhati and other classical techniques; individual suitability and supervision."]},{"moduleNumber":"7","title":"Kumbhaka, Ratios, Bandha and Mudra · 45 Hours","topics":["Antara and Bahya Kumbhaka, ratio theory, bandha and mudra integration, advanced precautions and supervised practice."]},{"moduleNumber":"8","title":"Prana, Nadi and Subtle Body · 35 Hours","topics":["Pancha Prana, Upaprana, Nadis, Ida-Pingala-Sushumna, Pancha Kosha and traditional energetic frameworks."]},{"moduleNumber":"9","title":"Pranayama and Meditation Integration · 25 Hours","topics":["Concentration, mantra, meditation preparation, contemplative practice and session design."]},{"moduleNumber":"10","title":"Applied Teaching and Special Populations · 35 Hours","topics":["Adaptations, screening, scope of practice, older adults, stress-sensitive students and referral protocols."]},{"moduleNumber":"11","title":"Teaching Methodology and Curriculum Design · 30 Hours","topics":["Teaching skills, lesson planning, course design, student assessment, mentoring and professional ethics."]},{"moduleNumber":"12","title":"Supervised Practicum and Teaching Portfolio · 40 Hours","topics":["Extended supervised teaching, observation, feedback, teaching journal and portfolio."]},{"moduleNumber":"13","title":"Final Assessment and Project · 20 Hours","topics":["Theory examination, practical examination, teaching demonstration and research-informed project."]}],"meditation/50hr":[{"moduleNumber":"1","title":"Introduction to Meditation · 5 Hours","topics":["Meaning, purpose, history, Indian meditation traditions and modern approaches."]},{"moduleNumber":"2","title":"Philosophy and Psychology of Meditation · 6 Hours","topics":["Chitta, Manas, Buddhi, Ahamkara, Chitta Vritti, attention and awareness."]},{"moduleNumber":"3","title":"Posture and Preparation · 5 Hours","topics":["Sitting postures, spinal alignment, cushions, chair meditation, relaxation and preparation."]},{"moduleNumber":"4","title":"Breath Awareness · 6 Hours","topics":["Natural breath observation, abdominal breathing, breath counting and awareness without force."]},{"moduleNumber":"5","title":"Foundational Meditation Methods · 12 Hours","topics":["Sakshi Bhava, body scan, mindfulness of breath, sound awareness, mantra repetition and guided visualisation."]},{"moduleNumber":"6","title":"Concentration and Contemplation · 5 Hours","topics":["Dharana, one-pointed attention, object-based concentration and introductory self-inquiry."]},{"moduleNumber":"7","title":"Teaching Methodology · 5 Hours","topics":["Voice, pacing, silence, instructions, class planning and participant support."]},{"moduleNumber":"8","title":"Practicum and Assessment · 6 Hours","topics":["Personal practice journal, guided session, teaching demonstration and written assessment."]}],"meditation/100hr":[{"moduleNumber":"1","title":"History and Traditions · 10 Hours","topics":["Vedic, Upanishadic, Buddhist, Jain, Yogic and contemporary meditation traditions; differences in context and purpose."]},{"moduleNumber":"2","title":"Yogic Philosophy · 10 Hours","topics":["Patanjali's Yoga Sutras, eight limbs, Dharana, Dhyana, Samadhi and Chitta Vritti."]},{"moduleNumber":"3","title":"Mind and Attention · 10 Hours","topics":["Attention, concentration, thought patterns, memory, awareness and emotional responses."]},{"moduleNumber":"4","title":"Posture and Preparation · 8 Hours","topics":["Meditation seats, supported sitting, mobility, relaxation and preparation sequences."]},{"moduleNumber":"5","title":"Breath and Body-Based Meditation · 12 Hours","topics":["Breath awareness, body scan, mindful movement, walking meditation and sensory awareness."]},{"moduleNumber":"6","title":"Concentration Practices · 12 Hours","topics":["Trataka, mantra concentration, sound awareness and single-object meditation."]},{"moduleNumber":"7","title":"Contemplative and Heart-Based Practices · 10 Hours","topics":["Sakshi Bhava, loving-kindness, gratitude, compassion and self-inquiry."]},{"moduleNumber":"8","title":"Guided Meditation and Yoga Nidra Introduction · 8 Hours","topics":["Script construction, voice guidance, relaxation and distinction between meditation and Yoga Nidra."]},{"moduleNumber":"9","title":"Teaching Methodology · 10 Hours","topics":["Session design, group facilitation, adaptations, participant communication and ethics."]},{"moduleNumber":"10","title":"Practicum and Assessment · 10 Hours","topics":["Personal log, teaching practice, written examination and practical evaluation."]}],"meditation/200hr":[{"moduleNumber":"1","title":"Comparative History and Textual Studies · 20 Hours","topics":["Upanishads, Bhagavad Gita, Yoga Sutras, Buddhist meditation sources and selected traditional texts."]},{"moduleNumber":"2","title":"Advanced Yogic Philosophy · 20 Hours","topics":["Dharana, Dhyana, Samadhi, Samyama, Chitta, Samskara, Klesha and Viveka."]},{"moduleNumber":"3","title":"Mind, Attention and Meditation Psychology · 15 Hours","topics":["Attention, mental habits, emotional regulation, thought observation and limitations of psychological interpretation."]},{"moduleNumber":"4","title":"Meditation Posture and Preparation · 15 Hours","topics":["Stable sitting, supported postures, mobility, relaxation and preparation practices."]},{"moduleNumber":"5","title":"Breath and Body-Based Meditation · 20 Hours","topics":["Breath observation, body scan, sensory awareness, mindful movement and walking meditation."]},{"moduleNumber":"6","title":"Concentration and Traditional Practices · 25 Hours","topics":["Trataka, mantra, sound, visual focus, contemplative symbols and concentration progression."]},{"moduleNumber":"7","title":"Mindfulness and Insight Practices · 20 Hours","topics":["Present-moment awareness, observation of thoughts, feelings and sensations, non-reactivity and insight-based methods."]},{"moduleNumber":"8","title":"Mantra, Nada and Devotional Meditation · 15 Hours","topics":["Japa, Ajapa Japa introduction, Nada awareness, devotional contemplation and mantra-based concentration."]},{"moduleNumber":"9","title":"Guided Meditation and Yoga Nidra · 15 Hours","topics":["Script design, relaxation, visualisation, intention-setting and differences among practices."]},{"moduleNumber":"10","title":"Teaching Methodology and Class Design · 15 Hours","topics":["Teaching mixed-level groups, sequencing, facilitation and adapting sessions."]},{"moduleNumber":"11","title":"Ethics and Participant Safety · 5 Hours","topics":["Boundaries, psychological distress, grounding, referral and confidentiality."]},{"moduleNumber":"12","title":"Supervised Practicum · 10 Hours","topics":["Teaching portfolio, observed sessions and reflective journal."]},{"moduleNumber":"13","title":"Assessment · 5 Hours","topics":["Theory, practical and teaching evaluation."]}],"meditation/300hr":[{"moduleNumber":"1","title":"Advanced History and Comparative Traditions · 25 Hours","topics":["Indian contemplative traditions, Buddhist and Jain contexts, comparative study and terminology."]},{"moduleNumber":"2","title":"Advanced Yoga Philosophy and Texts · 30 Hours","topics":["Yoga Sutras, Bhagavad Gita, Upanishadic meditation, Samyama, Samadhi and traditional interpretations."]},{"moduleNumber":"3","title":"Mind, Consciousness and Attention · 25 Hours","topics":["Chitta, Manas, Buddhi, Ahamkara, Samskara, attention, awareness and contemplative inquiry."]},{"moduleNumber":"4","title":"Posture, Breath and Preparation · 20 Hours","topics":["Meditation ergonomics, breath observation, relaxation, supported postures and preparation."]},{"moduleNumber":"5","title":"Concentration and Dharana · 30 Hours","topics":["Trataka, mantra, sound, visual focus, object-based concentration and progressive practice design."]},{"moduleNumber":"6","title":"Dhyana and Insight-Based Practices · 35 Hours","topics":["Sustained awareness, Sakshi Bhava, mindfulness, observation of mental activity and contemplative insight."]},{"moduleNumber":"7","title":"Mantra, Nada and Devotional Meditation · 25 Hours","topics":["Japa, Ajapa Japa, Nada awareness, Bhakti-based contemplation and traditional mantra practice."]},{"moduleNumber":"8","title":"Advanced Guided Meditation and Yoga Nidra · 20 Hours","topics":["Advanced scripts, body awareness, visualisation, relaxation and appropriate session adaptation."]},{"moduleNumber":"9","title":"Meditation for Different Groups · 15 Hours","topics":["Beginners, older adults, working professionals, students and stress-sensitive participants."]},{"moduleNumber":"10","title":"Teaching and Retreat Facilitation · 20 Hours","topics":["Teaching methodology, silent sessions, retreat structure, group facilitation and ethical responsibilities."]},{"moduleNumber":"11","title":"Supervised Teaching Practicum · 30 Hours","topics":["Extended teaching, observation, feedback and portfolio."]},{"moduleNumber":"12","title":"Assessment and Final Project · 25 Hours","topics":["Theory, practical examination, teaching demonstration and research-informed project."]}],"meditation/500hr":[{"moduleNumber":"1","title":"History and Comparative Meditation Traditions · 40 Hours","topics":["Vedic, Upanishadic, Yogic, Buddhist, Jain, Bhakti and contemporary traditions."]},{"moduleNumber":"2","title":"Advanced Yoga Philosophy and Textual Study · 45 Hours","topics":["Yoga Sutras, Bhagavad Gita, Upanishads, Dharana, Dhyana, Samadhi, Samyama and interpretive study."]},{"moduleNumber":"3","title":"Mind, Consciousness and Attention Studies · 35 Hours","topics":["Chitta, Manas, Buddhi, Ahamkara, Samskara, Klesha, attention, awareness and contemplative models of mind."]},{"moduleNumber":"4","title":"Meditation Posture and Preparation · 30 Hours","topics":["Posture, stability, supported meditation, relaxation, breath awareness and preparation."]},{"moduleNumber":"5","title":"Foundational and Intermediate Meditation · 40 Hours","topics":["Breath, body, sensory, mindfulness, walking and guided meditation methods."]},{"moduleNumber":"6","title":"Dharana and Advanced Concentration · 45 Hours","topics":["Trataka, mantra, sound, visualisation, single-pointed concentration and progressive attention training."]},{"moduleNumber":"7","title":"Dhyana, Sakshi Bhava and Insight · 50 Hours","topics":["Sustained awareness, witnessing, non-reactivity, contemplation and traditional insight practices."]},{"moduleNumber":"8","title":"Mantra, Japa, Ajapa Japa and Nada · 40 Hours","topics":["Mantra traditions, pronunciation, repetition, Ajapa Japa, Nada awareness and devotional contemplation."]},{"moduleNumber":"9","title":"Advanced Guided Meditation and Yoga Nidra · 35 Hours","topics":["Script development, relaxation, visualisation, intention-setting and session adaptation."]},{"moduleNumber":"10","title":"Meditation, Lifestyle and Self-Practice · 25 Hours","topics":["Daily sadhana, discipline, retreat preparation, journaling and integrating practice into daily life."]},{"moduleNumber":"11","title":"Teaching Specialisations and Facilitation · 35 Hours","topics":["Teaching different groups, group facilitation, retreat leadership, trauma-sensitive awareness and referral."]},{"moduleNumber":"12","title":"Ethics and Professional Practice · 15 Hours","topics":["Teacher-student boundaries, consent, confidentiality, safeguarding and scope of practice."]},{"moduleNumber":"13","title":"Supervised Teaching Practicum · 45 Hours","topics":["Extended teaching, observation, mentoring, portfolio and reflective practice."]},{"moduleNumber":"14","title":"Final Assessment and Project · 20 Hours","topics":["Theory, practical, teaching demonstration and final project."]}],"meditation/ajapa-japa":[{"moduleNumber":"1","title":"Introduction and Traditional Background · 3 Hours","topics":["Meaning of Japa and Ajapa Japa; traditional context and purpose."]},{"moduleNumber":"2","title":"Mantra and Breath Relationship · 4 Hours","topics":["Breath awareness, mantra awareness and traditional interpretations of So'ham and Hamsa."]},{"moduleNumber":"3","title":"Preparation and Meditation Posture · 3 Hours","topics":["Sitting posture, relaxation, breath observation and mental preparation."]},{"moduleNumber":"4","title":"Foundational Ajapa Japa Practice · 6 Hours","topics":["Natural breath observation, mantra awareness and guided introductory practice."]},{"moduleNumber":"5","title":"Intermediate Practice and Awareness · 5 Hours","topics":["Continuity of awareness, attention, witnessing and practice progression."]},{"moduleNumber":"6","title":"Traditional Philosophy and Subtle Body · 3 Hours","topics":["Prana, Nadi, Ajapa concepts and relevant traditional explanations."]},{"moduleNumber":"7","title":"Teaching Methodology · 3 Hours","topics":["Instruction, guided sessions, adaptations and ethical boundaries."]},{"moduleNumber":"8","title":"Practicum and Assessment · 3 Hours","topics":["Personal practice journal, teaching demonstration and examination."]}],"chakra-healing/50hr":[{"moduleNumber":"1","title":"Introduction to Chakra Philosophy · 5 Hours","topics":["Meaning of Chakra, historical context, subtle-body concepts and variations across traditions."]},{"moduleNumber":"2","title":"Subtle Body Foundations · 6 Hours","topics":["Prana, Nadis, Pancha Kosha, Pancha Vayu and traditional energy models."]},{"moduleNumber":"3","title":"Seven Chakra Studies · 14 Hours","topics":["Muladhara, Svadhisthana, Manipura, Anahata, Vishuddha, Ajna and Sahasrara: traditional symbolism, elements, qualities and associated practices."]},{"moduleNumber":"4","title":"Chakra-Based Yoga Practices · 7 Hours","topics":["Asana, gentle movement, posture and body awareness associated with each chakra."]},{"moduleNumber":"5","title":"Chakra Pranayama and Meditation · 6 Hours","topics":["Breath awareness, visualisation, concentration and chakra meditation."]},{"moduleNumber":"6","title":"Mantra, Mudra and Sound · 4 Hours","topics":["Bija mantra traditions, selected mudras, sound and contemplative practices."]},{"moduleNumber":"7","title":"Ethics and Teaching Methodology · 4 Hours","topics":["Scope of practice, consent, emotional sensitivity, class planning and avoiding medical claims."]},{"moduleNumber":"8","title":"Practicum and Assessment · 4 Hours","topics":["Guided practice, teaching demonstration and written assessment."]}],"chakra-healing/100hr":[{"moduleNumber":"1","title":"History and Philosophy of Chakras · 10 Hours","topics":["Traditional sources, chakra systems, historical development and differences among traditions."]},{"moduleNumber":"2","title":"Subtle Body and Energy Concepts · 12 Hours","topics":["Prana, Nadis, Pancha Kosha, Pancha Vayu, Ida, Pingala and Sushumna."]},{"moduleNumber":"3","title":"Seven Chakra Detailed Studies · 21 Hours","topics":["Each chakra's traditional symbolism, element, qualities, bija mantra, associated practices and contemplative themes."]},{"moduleNumber":"4","title":"Chakra-Based Asana and Movement · 12 Hours","topics":["Postures, movement sequences, modifications and body awareness."]},{"moduleNumber":"5","title":"Chakra Pranayama · 10 Hours","topics":["Breath awareness, gentle pranayama and chakra-oriented practice design."]},{"moduleNumber":"6","title":"Mantra, Mudra and Sound · 10 Hours","topics":["Bija mantra, mantra repetition, mudras, sound awareness and traditional associations."]},{"moduleNumber":"7","title":"Chakra Meditation and Visualisation · 8 Hours","topics":["Individual chakra meditation, seven-chakra meditation and guided visualisation."]},{"moduleNumber":"8","title":"Session Design and Teaching Methodology · 7 Hours","topics":["Individual and group sessions, sequencing, instruction and adaptations."]},{"moduleNumber":"9","title":"Practicum and Assessment · 10 Hours","topics":["Practice journal, teaching demonstration, case reflection and examination."]}],"chakra-healing/200hr":[{"moduleNumber":"1","title":"Advanced History and Traditional Sources · 15 Hours","topics":["Chakra references and interpretations in selected Tantric, Hatha and Yoga traditions."]},{"moduleNumber":"2","title":"Subtle Body Philosophy · 20 Hours","topics":["Prana, Nadis, Koshas, Vayus, Kundalini concepts and traditional subtle-body maps."]},{"moduleNumber":"3","title":"Seven Chakra Detailed Study · 35 Hours","topics":["Symbolism, elements, bija mantras, qualities, contemplative themes, traditional associations and variations in interpretation."]},{"moduleNumber":"4","title":"Chakra-Based Asana and Movement · 20 Hours","topics":["Chakra-oriented movement, posture, sequencing, modifications and practice integration."]},{"moduleNumber":"5","title":"Pranayama and Energy Awareness · 20 Hours","topics":["Gentle pranayama, breath awareness, traditional energetic interpretation and safe progression."]},{"moduleNumber":"6","title":"Mantra, Mudra and Sound Practices · 20 Hours","topics":["Bija mantra, japa, mudras, sound meditation and practice design."]},{"moduleNumber":"7","title":"Chakra Meditation and Visualisation · 20 Hours","topics":["Individual chakra meditation, integrated practice, visualisation and contemplative methods."]},{"moduleNumber":"8","title":"Reiki and Complementary Modalities: Awareness · 10 Hours","topics":["Overview of energy-healing traditions, consent, boundaries and clear distinction from medical treatment."]},{"moduleNumber":"9","title":"Assessment and Session Design · 10 Hours","topics":["Student intake, non-diagnostic observation, session planning, documentation and referral."]},{"moduleNumber":"10","title":"Teaching Methodology and Ethics · 10 Hours","topics":["Teaching practice, inclusive communication, ethical boundaries and professional conduct."]},{"moduleNumber":"11","title":"Supervised Practicum · 5 Hours","topics":["Observed practice and feedback."]},{"moduleNumber":"12","title":"Assessment · 5 Hours","topics":["Theory, practical and teaching evaluation."]}],"chakra-healing/300hr":[{"moduleNumber":"1","title":"Advanced Chakra History and Textual Studies · 25 Hours","topics":["Traditional chakra systems, Tantric and Hatha sources, historical context and comparative interpretations."]},{"moduleNumber":"2","title":"Advanced Subtle Body Philosophy · 30 Hours","topics":["Prana, Nadis, Koshas, Vayus, Kundalini and traditional energy frameworks."]},{"moduleNumber":"3","title":"Seven Chakra Advanced Studies · 45 Hours","topics":["Detailed study of all seven chakras, symbolism, traditional associations, mantra, elements and contemplative practice."]},{"moduleNumber":"4","title":"Chakra-Based Yoga and Movement · 25 Hours","topics":["Asana, movement, sequencing, modifications and integrated chakra practice."]},{"moduleNumber":"5","title":"Pranayama and Subtle Energy Awareness · 25 Hours","topics":["Breath awareness, gentle pranayama, traditional energetic models and safety."]},{"moduleNumber":"6","title":"Mantra, Mudra and Nada · 25 Hours","topics":["Bija mantra, Japa, mudra, sound meditation and traditional practice."]},{"moduleNumber":"7","title":"Advanced Chakra Meditation · 30 Hours","topics":["Individual chakra meditation, integrated seven-chakra meditation, visualisation and contemplative practice."]},{"moduleNumber":"8","title":"Complementary Healing Traditions · 15 Hours","topics":["Overview of Reiki, sound healing and other complementary approaches; consent and scope of practice."]},{"moduleNumber":"9","title":"Session Design and Student Assessment · 15 Hours","topics":["Intake, goals, non-clinical observation, session planning, records and referral."]},{"moduleNumber":"10","title":"Teaching Methodology and Programme Design · 20 Hours","topics":["Group and individual teaching, course design, ethics and professional responsibilities."]},{"moduleNumber":"11","title":"Supervised Practicum · 25 Hours","topics":["Supervised sessions, feedback, reflective journal and portfolio."]},{"moduleNumber":"12","title":"Final Assessment and Project · 20 Hours","topics":["Theory, practical, teaching demonstration and final project."]}],"chakra-healing/500hr":[{"moduleNumber":"1","title":"History, Philosophy and Traditional Sources · 35 Hours","topics":["Historical development, selected Tantric and Hatha texts, chakra-system variations and interpretation."]},{"moduleNumber":"2","title":"Advanced Subtle Body Studies · 40 Hours","topics":["Prana, Nadis, Koshas, Vayus, Kundalini concepts and traditional energetic frameworks."]},{"moduleNumber":"3","title":"Seven Chakra Professional Studies · 65 Hours","topics":["Detailed study of all seven chakras, symbolism, elements, qualities, bija mantras, traditional associations and variations across systems."]},{"moduleNumber":"4","title":"Chakra-Based Yoga and Movement · 40 Hours","topics":["Asana, movement, sequencing, modifications and integrated practice."]},{"moduleNumber":"5","title":"Pranayama and Energy Awareness · 35 Hours","topics":["Gentle breath practices, traditional pranayama concepts, safety and meditation preparation."]},{"moduleNumber":"6","title":"Mantra, Mudra and Nada Practices · 35 Hours","topics":["Bija mantra, japa, mudras, sound meditation and contemplative use."]},{"moduleNumber":"7","title":"Chakra Meditation and Visualisation · 45 Hours","topics":["Individual and integrated chakra meditation, guided visualisation and contemplative methods."]},{"moduleNumber":"8","title":"Complementary Healing Modalities · 30 Hours","topics":["Reiki, sound healing and other complementary approaches; ethical use and limits of claims."]},{"moduleNumber":"9","title":"Student Intake, Session Design and Documentation · 30 Hours","topics":["Non-diagnostic intake, consent, goals, session planning, progress notes and referral."]},{"moduleNumber":"10","title":"Teaching Methodology and Professional Ethics · 35 Hours","topics":["Teaching individuals and groups, communication, boundaries, safeguarding and programme design."]},{"moduleNumber":"11","title":"Supervised Practicum · 55 Hours","topics":["Observed sessions, supervised practice, feedback and portfolio."]},{"moduleNumber":"12","title":"Final Assessment and Project · 25 Hours","topics":["Written examination, practical examination, teaching demonstration and final project."]}],"kundalini-yoga/50hr":[{"moduleNumber":"1","title":"Introduction and History · 5 Hours","topics":["Meaning of Kundalini, historical context, traditional sources and different modern teaching systems."]},{"moduleNumber":"2","title":"Kundalini Philosophy · 6 Hours","topics":["Prana, Nadis, Chakras, Ida, Pingala, Sushumna and traditional Kundalini concepts."]},{"moduleNumber":"3","title":"Preparatory Asana and Movement · 8 Hours","topics":["Foundational postures, spinal mobility, joint preparation and relaxation."]},{"moduleNumber":"4","title":"Pranayama Foundations · 7 Hours","topics":["Breath awareness, gentle pranayama, Nadi Shodhana and appropriate introductory practices."]},{"moduleNumber":"5","title":"Mudra and Bandha Foundations · 5 Hours","topics":["Traditional mudras and introductory bandha theory, including safety and modifications."]},{"moduleNumber":"6","title":"Mantra and Meditation · 7 Hours","topics":["Mantra repetition, breath-based meditation, concentration and introductory Kundalini meditation methods."]},{"moduleNumber":"7","title":"Safety and Teaching Methodology · 6 Hours","topics":["Screening, gradual progression, emotional sensitivity, ethics and class planning."]},{"moduleNumber":"8","title":"Practicum and Assessment · 6 Hours","topics":["Practice log, teaching demonstration, theory and practical examination."]}],"kundalini-yoga/100hr":[{"moduleNumber":"1","title":"History and Traditional Foundations · 10 Hours","topics":["Kundalini concepts in selected traditional sources; differences among Kundalini Yoga systems."]},{"moduleNumber":"2","title":"Subtle Body and Kundalini Philosophy · 12 Hours","topics":["Prana, Nadis, Chakras, Ida, Pingala, Sushumna, Vayus and traditional interpretations."]},{"moduleNumber":"3","title":"Preparatory Asana and Kriya Sequences · 15 Hours","topics":["Joint opening, spinal mobility, foundational asana, relaxation and introductory sequences."]},{"moduleNumber":"4","title":"Kundalini Pranayama · 12 Hours","topics":["Gentle breath awareness, Nadi Shodhana, Ujjayi, Bhramari and suitable traditional variations."]},{"moduleNumber":"5","title":"Mudra and Bandha · 10 Hours","topics":["Traditional mudras, bandha concepts, preparatory work, modifications and contraindications."]},{"moduleNumber":"6","title":"Mantra and Sound Practices · 10 Hours","topics":["Mantra foundations, pronunciation, japa, sound awareness and devotional elements."]},{"moduleNumber":"7","title":"Kundalini Meditation · 12 Hours","topics":["Concentration, chakra-oriented meditation, mantra meditation and guided practice."]},{"moduleNumber":"8","title":"Safety and Responsible Teaching · 7 Hours","topics":["Screening, gradual progression, grounding, emotional sensitivity and referral."]},{"moduleNumber":"9","title":"Teaching Methodology · 6 Hours","topics":["Class design, sequencing, instruction and student support."]},{"moduleNumber":"10","title":"Practicum and Assessment · 6 Hours","topics":["Teaching demonstration, practice journal and evaluation."]}],"kundalini-yoga/200hr":[{"moduleNumber":"1","title":"Advanced History and Textual Studies · 15 Hours","topics":["Kundalini concepts in selected Hatha, Tantric and Yogic sources; lineage differences."]},{"moduleNumber":"2","title":"Advanced Kundalini Philosophy · 20 Hours","topics":["Prana, Nadis, Chakras, Sushumna, Kundalini and traditional models of spiritual development."]},{"moduleNumber":"3","title":"Advanced Preparatory Asana and Kriya · 25 Hours","topics":["Structured movement, spinal mobility, asana sequences, relaxation and appropriate kriya practice."]},{"moduleNumber":"4","title":"Pranayama and Breath Integration · 25 Hours","topics":["Traditional and modern teaching approaches, safe progression, breath awareness and appropriate technique selection."]},{"moduleNumber":"5","title":"Mudra, Bandha and Subtle Body · 20 Hours","topics":["Traditional mudras, bandha concepts, integration and contraindications."]},{"moduleNumber":"6","title":"Mantra and Nada Practices · 15 Hours","topics":["Mantra, japa, sound, devotional practice and traditional interpretations."]},{"moduleNumber":"7","title":"Kundalini Meditation · 25 Hours","topics":["Chakra meditation, mantra meditation, concentration, visualisation and contemplative practice."]},{"moduleNumber":"8","title":"Kriya Design and Sequencing · 15 Hours","topics":["Designing progressive sequences, purpose, preparation, practice and relaxation."]},{"moduleNumber":"9","title":"Safety, Ethics and Student Support · 10 Hours","topics":["Screening, grounding, emotional sensitivity, scope of practice and referral."]},{"moduleNumber":"10","title":"Teaching Methodology · 10 Hours","topics":["Group teaching, individual adaptation, lesson planning and student assessment."]},{"moduleNumber":"11","title":"Supervised Practicum · 5 Hours","topics":["Observed teaching and feedback."]},{"moduleNumber":"12","title":"Assessment · 5 Hours","topics":["Written, practical and teaching evaluation."]}],"kundalini-yoga/300hr":[{"moduleNumber":"1","title":"Advanced History and Traditional Sources · 25 Hours","topics":["Selected Hatha and Tantric texts, historical development, lineage variations and terminology."]},{"moduleNumber":"2","title":"Advanced Kundalini Philosophy · 30 Hours","topics":["Prana, Nadis, Chakras, Sushumna, Kundalini, Shakti and traditional spiritual frameworks."]},{"moduleNumber":"3","title":"Advanced Asana and Preparatory Kriya · 35 Hours","topics":["Movement, spinal mobility, asana, progressive sequences and relaxation."]},{"moduleNumber":"4","title":"Advanced Pranayama · 35 Hours","topics":["Traditional pranayama, breath awareness, appropriate progression and safety."]},{"moduleNumber":"5","title":"Mudra, Bandha and Subtle Body Practices · 25 Hours","topics":["Traditional mudras, bandhas, preparatory practice and integration."]},{"moduleNumber":"6","title":"Mantra, Nada and Devotional Practice · 25 Hours","topics":["Mantra, japa, sound meditation, devotional practice and traditional interpretations."]},{"moduleNumber":"7","title":"Advanced Kundalini Meditation · 35 Hours","topics":["Concentration, chakra meditation, mantra meditation, contemplative practice and integration."]},{"moduleNumber":"8","title":"Kriya Design and Teaching Sequences · 25 Hours","topics":["Purpose-based sequencing, preparation, practice structure, relaxation and modifications."]},{"moduleNumber":"9","title":"Safety, Ethics and Responsible Facilitation · 15 Hours","topics":["Screening, grounding, emotional sensitivity, teacher boundaries and referral."]},{"moduleNumber":"10","title":"Teaching Methodology and Programme Design · 15 Hours","topics":["Class planning, group facilitation, individual adaptations and programme design."]},{"moduleNumber":"11","title":"Supervised Practicum · 20 Hours","topics":["Teaching practice, observation, feedback and portfolio."]},{"moduleNumber":"12","title":"Assessment and Final Project · 15 Hours","topics":["Theory, practical, teaching demonstration and final project."]}],"kundalini-yoga/500hr":[{"moduleNumber":"1","title":"History, Traditions and Textual Studies · 35 Hours","topics":["Traditional sources, Hatha and Tantric context, historical development and differences among lineages."]},{"moduleNumber":"2","title":"Advanced Kundalini Philosophy · 45 Hours","topics":["Kundalini, Shakti, Prana, Nadis, Chakras, Sushumna and traditional spiritual models."]},{"moduleNumber":"3","title":"Advanced Asana and Preparatory Practices · 50 Hours","topics":["Joint preparation, spinal mobility, asana, movement, relaxation and progressive practice."]},{"moduleNumber":"4","title":"Pranayama and Breath Integration · 50 Hours","topics":["Foundational, intermediate and appropriately advanced pranayama; safety and individual suitability."]},{"moduleNumber":"5","title":"Mudra, Bandha and Subtle Body · 40 Hours","topics":["Traditional mudras, bandhas, energetic interpretations, preparation and contraindications."]},{"moduleNumber":"6","title":"Mantra, Nada and Devotional Practices · 35 Hours","topics":["Mantra, japa, sound, devotional practice and contemplative applications."]},{"moduleNumber":"7","title":"Kundalini Meditation and Contemplation · 55 Hours","topics":["Concentration, chakra meditation, mantra meditation, visualisation and contemplative practice."]},{"moduleNumber":"8","title":"Kriya Design and Advanced Sequencing · 45 Hours","topics":["Kriya structure, progressive sequencing, preparation, practice and relaxation."]},{"moduleNumber":"9","title":"Safety, Ethics and Student Support · 30 Hours","topics":["Screening, grounding, emotional sensitivity, informed consent, scope of practice and referral."]},{"moduleNumber":"10","title":"Teaching Methodology and Programme Design · 35 Hours","topics":["Teaching individuals and groups, curriculum planning, class management, assessment and professional ethics."]},{"moduleNumber":"11","title":"Supervised Teaching Practicum · 55 Hours","topics":["Supervised teaching, observation, feedback, teaching portfolio and reflective journal."]},{"moduleNumber":"12","title":"Final Assessment and Project · 25 Hours","topics":["Written examination, practical examination, teaching demonstration and final project."]}]};
  const manual = manualModules[course.id+'/'+activeTier.id];
  const selectedModules = manual ?? (ajapa ? ajapaModules : levelBased
    ? course.curriculumModules.filter(m => m.moduleNumber === 'L'+(tierIndex+1))
    : course.curriculumModules.slice(0, Math.max(1, Math.ceil(course.curriculumModules.length * (tierIndex+1) / course.tiers.filter(t=>t.id!=='ajapa-japa').length))));
  const selectedHighlights = manual ? manual.map(m=>m.title).slice(0,6) : ajapa ? ['Soham mantra awareness','Natural breath-mantra coordination','Guided Ajapa Japa practice','Teaching ethics and assessment'] : activeTier.highlights ?? [activeTier.intro,...selectedModules.map(m=>m.title).slice(0,4)];
  const selectedOverview = manual ? activeTier.intro+' This training covers '+manual.slice(0,5).map(m=>m.title.replace(/ · \d+ Hours$/, '')).join(', ')+'.' : activeTier.overview ?? (ajapa ? 'Explore classical Ajapa Japa through natural breath awareness, Soham mantra, guided meditation and responsible teaching practice.' : activeTier.intro+' The selected training covers '+selectedModules.map(m=>m.title).join(', ')+'.');
  return (
    <div className="max-w-7xl mx-auto px-5 lg:px-12 py-12 lg:py-16 flex flex-col gap-12">
      <Breadcrumbs
        items={[
          { label: 'TTC Courses', path: 'ttc-courses' },
          { label: course.title },
        ]}
        onNavigate={onNavigate}
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <AppLink
          to="ttc-courses"
          onNavigate={onNavigate}
          className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All TTC Courses</span>
        </AppLink>

        <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
          {course.title} · Dedicated Course Guide
        </span>
      </div>

      {/* Course Hero Card with Course-Specific Master Practice Image */}
      <section className="bg-surface-container rounded-3xl p-6 lg:p-10 border border-outline-variant/20 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4">
          <div className="rounded-2xl overflow-hidden border border-outline-variant/25 shadow-2xl">
            {["reiki","sound-healing","kundalini-activation","mindfulness","yoga-nidra","swar-vigyan","crystal-healing","akashic-records-and-healing","third-eye-activation","money-reiki","shiva-shakti-reiki","hanuman-reiki","ganesh-reiki","narayan-reiki","pitra-reiki","kundalini-reiki","crystal-reiki","chakra-reiki","angelic-reiki","karuna-reiki","usui-reiki","animal-reiki","elemental-reiki","distance-reiki","trataka","pranic-healing","maha-vidya-reiki","planet-healing-reiki"].includes(course.id) ? <img src={'/images/courses/'+course.id+'.webp'} alt={course.title+' instructor artwork'} className="h-[380px] w-full object-cover" decoding="async" fetchPriority="high"/> : activeTier.id === 'ajapa-japa' || course.yogamarga || course.specialized || course.pranamarga ? <img src={'/images/'+(activeTier.id === 'ajapa-japa' ? 'ajapa-japa' : course.id)+'.jpg'} alt={course.title+' — illustrative training scene'} className="h-[380px] w-full object-cover" decoding="async"/> : <MasterPracticeVisual variant={getCourseVisualVariant(course.id)} className="h-[380px] w-full" caption={course.title+' · Chandra P Kediya'}/>}
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-bold uppercase tracking-widest text-primary">
              {course.kicker}
            </span>
            <span className="text-on-surface-variant/40" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1 text-secondary font-semibold">
              <MapPin className="w-3.5 h-3.5" />
              {course.locationOrMode}
            </span>
            {course.exclusiveTag && (
              <>
                <span className="text-on-surface-variant/40" aria-hidden="true">
                  ·
                </span>
                <span className="text-tertiary font-bold uppercase tracking-wider">
                  {course.exclusiveTag}
                </span>
              </>
            )}
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-on-surface leading-tight">
            {course.title}
          </h1>

          <p className="text-base text-on-surface-variant leading-relaxed">
            {selectedOverview}
          </p>

          {/* Interactive Hour / Level Tier Drop Box */}
          <div className="flex flex-col gap-3 pt-1">
            <label
              htmlFor={`course-detail-tier-${course.id}`}
              className="text-xs font-bold uppercase tracking-wider text-secondary"
            >
              Select Certification Track / Level
            </label>
            <div className="relative">
              <select
                id={`course-detail-tier-${course.id}`}
                value={activeTier.id}
                onChange={(e) => setSelectedTierId(e.target.value)}
                className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl bg-surface-container-low border border-outline-variant/30 text-sm font-semibold text-on-surface focus:outline-none focus:border-primary cursor-pointer"
              >
                {course.tiers.map((tier) => (
                  <option key={tier.id} value={tier.id}>
                    {tier.label} ({tier.duration}) —{' '}
                    {formatUsd(tier.priceUsd, tier.billingPeriod)} /{' '}
                    {formatInr(tier.priceInr, tier.billingPeriod)}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-primary pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {course.tiers.map((tier) => {
                const isSelected = tier.id === activeTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={isSelected}
                    className={`p-3 rounded-xl text-left border transition-colors ${
                      isSelected
                        ? 'bg-primary-container/20 border-primary text-on-surface'
                        : 'bg-surface-container-low border-outline-variant/20 text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="text-xs font-bold block text-primary">
                      {tier.label}
                    </span>
                    <span className="text-[11px] block mt-0.5 tabular-nums">
                      {tier.duration} · {formatUsd(tier.priceUsd, tier.billingPeriod)} ·{' '}
                      {formatInr(tier.priceInr, tier.billingPeriod)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <section aria-live="polite" className="rounded-xl border border-outline-variant/20 bg-surface-container-low p-4 flex flex-col gap-3">
            <h2 className="font-serif text-xl font-semibold">{activeTier.label} — {course.shortTitle}</h2>
            <p className="text-sm text-on-surface-variant">{selectedOverview}</p>
            <h3 className="text-sm font-bold">Selected training curriculum</h3>
            {selectedModules.map(mod => (
              <div key={mod.moduleNumber}>
                <h4 className="text-sm font-semibold">{mod.title}</h4>
                <ul className="list-disc pl-5 text-sm text-on-surface-variant">
                  {mod.topics.map(topic => <li key={topic}>{topic}</li>)}
                </ul>
              </div>
            ))}
            <h3 className="text-sm font-bold">Program highlights</h3>
            <ul className="list-disc pl-5 text-sm text-on-surface-variant">
              {selectedHighlights.map(h => <li key={h}>{h}</li>)}
            </ul>
            <p className="text-xs text-on-surface-variant">Training duration: {activeTier.duration}</p>
          </section>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {selectedHighlights.map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/15"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-tertiary" />
                <span>{h}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Enrollment Summary Card (Standard Course Tuition Only) */}
        <div className="lg:col-span-3 bg-surface-container-low rounded-2xl p-5 border border-outline-variant/20 flex flex-col gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-secondary block">
              {activeTier.label} ({activeTier.duration})
            </span>
            <span className="font-serif text-2xl font-semibold text-primary tabular-nums mt-1.5 block">
              {formatUsd(activeTier.priceUsd, activeTier.billingPeriod)}
            </span>
            <span className="text-sm font-semibold text-secondary tabular-nums block">
              {formatInr(activeTier.priceInr, activeTier.billingPeriod)}
            </span>
            <span className="text-[11px] text-on-surface-variant mt-1 block">
              PayPal, Card, Wise &amp; UPI accepted · Live rate ₹{rate}/$1 USD
            </span>
          </div>

          <div className="flex flex-col gap-3 text-xs border-y border-outline-variant/20 py-4">
            <div className="flex items-start gap-2">
              <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Upcoming Cohort
                </span>
                <span className="text-on-surface-variant">{course.nextCohort}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Award className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Certification
                </span>
                <span className="text-on-surface-variant">{course.certification}</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-on-surface block">
                  Eligibility
                </span>
                <span className="text-on-surface-variant">{course.prerequisites}</span>
              </div>
            </div>
          </div>

          <AppLink
            to="course-registration"
            preselectId={`${course.id}:${activeTier.id}`}
            onNavigate={onNavigate}
            className="w-full py-3.5 px-4 min-h-[44px] rounded-full bg-primary-container text-on-primary font-semibold text-xs hover:bg-secondary-container hover:text-on-secondary-container transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Register &amp; Enrol ({activeTier.label})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${OFFICIAL_LINKS.phonePrimary.replace(/\s+/g, '')}`}
              className="py-2 px-3 rounded-xl bg-surface-container text-on-surface text-[11px] font-semibold border border-outline-variant/20 hover:border-primary/40 flex items-center justify-center gap-1.5 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>Call</span>
            </a>
            <a
              href={OFFICIAL_LINKS.whatsappPrimary}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2 px-3 rounded-xl bg-surface-container text-on-surface text-[11px] font-semibold border border-outline-variant/20 hover:border-tertiary/40 flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-tertiary" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Who It Is For, Format/Location, How to Enrol & Realistic Expectations */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6" aria-label="Course Eligibility, Format and Enrolment Guide">
        <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Who It Is For &amp; Prerequisites
          </span>
          <h2 className="font-serif text-xl font-semibold text-on-surface">
            Beginners to Dedicated Teachers
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {course.prerequisites} Practices are taught in progressive tiers ({course.kicker}) so every student moves safely at their own pace without physical strain.
          </p>
        </div>

        <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary">
            Format &amp; Location Options
          </span>
          <h2 className="font-serif text-xl font-semibold text-on-surface">
            Live Online Global (EST · GMT · CET · AEST) &amp; Kolkata
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Taught live on interactive Zoom timed for the USA (EST), UK (GMT), Europe (CET), Australia (AEST), and India (IST)—with downloadable HD Zoom replays included in every cohort plus direct Q&amp;A with Chandra Prakash Kediya.
          </p>
        </div>

        <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-primary">
            How to Enrol &amp; Expectations
          </span>
          <h2 className="font-serif text-xl font-semibold text-on-surface">
            Direct Registration · Grounded Practice
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Select your track above and complete the individual registration form to pay via UPI, PayPal, or Wise. Training builds structured skill and calm awareness without promising guaranteed spiritual or medical outcomes.
          </p>
        </div>
      </section>

      {/* Course Tracks & Hour Certifications Introduction */}
      <section className="flex flex-col gap-6" aria-label="Course Tracks and Certifications">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Course Tracks &amp; Certifications
          </span>
          <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">
            Introduction to {course.title} Levels ({course.kicker})
          </h2>
        </div>

        <div
          className={`grid grid-cols-1 gap-6 ${
            course.tiers.length === 1
              ? 'md:grid-cols-1 max-w-2xl'
              : course.tiers.length === 2
              ? 'md:grid-cols-2'
              : course.tiers.length === 3
              ? 'md:grid-cols-3'
              : 'md:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {course.tiers.map((tier) => {
            const isSelected = tier.id === activeTier.id;
            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between gap-4 transition-colors ${
                  isSelected
                    ? 'bg-surface-container-high border-primary ring-1 ring-primary/35 shadow-lg'
                    : 'bg-surface-container border-outline-variant/20'
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                      {tier.duration}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-tertiary">
                        Selected Track
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-on-surface">
                    {tier.label}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {tier.intro}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between gap-3">
                  <div>
                    <span className="font-serif text-lg font-semibold text-primary tabular-nums block">
                      {formatUsd(tier.priceUsd, tier.billingPeriod)}
                    </span>
                    <span className="text-xs font-semibold text-secondary tabular-nums block">
                      {formatInr(tier.priceInr, tier.billingPeriod)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('course-registration', `${course.id}:${tier.id}`)
                    }
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-secondary-container hover:text-on-secondary-container transition-colors inline-flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>Register</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curriculum Syllabus */}
      <section className="flex flex-col gap-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-secondary">
            Sacred Curriculum
          </span>
          <h2 className="font-serif text-3xl font-medium text-on-surface mt-1">
            Structured Path of Mastery
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedModules.map((mod) => (
            <div
              key={mod.moduleNumber}
              className="bg-surface-container rounded-2xl p-6 border border-outline-variant/20 flex flex-col gap-4"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm font-bold text-primary tabular-nums">
                  {mod.moduleNumber}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-on-surface">
                  {mod.title}
                </h3>
              </div>
              <ul className="flex flex-col gap-2.5">
                {mod.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 text-sm text-on-surface-variant"
                  >
                    <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0 mt-0.5" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <MedicalDisclaimer />
    </div>
  );
};
