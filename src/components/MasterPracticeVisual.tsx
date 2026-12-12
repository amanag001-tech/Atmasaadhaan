import React from 'react';
import astrologyJyotishImg from '../assets/images/astrology_jyotish_master_1795855986128.jpg';
import chakraHealingImg from '../assets/images/chakra_healing_master_1795855983850.jpg';
import kundaliniHeroImg from '../assets/images/kundalini_awakening_hero_1795853603687.jpg';
import kundaliniYogaImg from '../assets/images/kundalini_yoga_master_1795855985328.jpg';
import meditationImg from '../assets/images/meditation_master_1795855965047.jpg';
import mindfulnessImg from '../assets/images/mindfulness_master_1795855987933.jpg';
import pranayamaImg from '../assets/images/pranayama_master_1795855963952.jpg';
import reikiHealingImg from '../assets/images/reiki_healing_master_1795855983163.jpg';
import soundHealingImg from '../assets/images/sound_healing_bowls_1795855964812.jpg';
import swarVigyanImg from '../assets/images/swar_vigyan_master_1795855987831.jpg';
import yogaAsanaImg from '../assets/images/yoga_asana_master_1795855965370.jpg';
import yogaNidraImg from '../assets/images/yoga_nidra_master_1795855984758.jpg';

export type PracticeVisualVariant =
  | 'awakened-kundalini'
  | 'yoga-ttc'
  | 'pranayama'
  | 'meditation'
  | 'reiki'
  | 'chakra-healing'
  | 'sound-healing'
  | 'kundalini'
  | 'yoga-nidra'
  | 'swar-vigyan'
  | 'mindfulness'
  | 'astrology';

interface MasterPracticeVisualProps {
  variant: PracticeVisualVariant;
  className?: string;
  compact?: boolean;
  fullImage?: boolean;
  caption?: string;
}

const VARIANT_LABELS: Record<PracticeVisualVariant, string> = {
  'awakened-kundalini': 'Awakened Kundalini & Crown Radiance',
  'yoga-ttc': 'Classical Yoga Asana & Alignment',
  pranayama: 'Nadi Shodhana Pranayama & Kumbhaka',
  meditation: 'Dhyana, Stillness & Inner Light',
  reiki: 'Reiki Energy Healing Transmission',
  'chakra-healing': 'Seven-Chakra Alignment & Balancing',
  'sound-healing': 'Singing Bowls & Nada Sound Healing',
  kundalini: 'Kundalini Yoga Kriya & Bandha Union',
  'yoga-nidra': 'Guided Yoga Nidra & Deep Rest',
  'swar-vigyan': 'Swar Vigyan · Lunar & Solar Breath',
  mindfulness: 'Mindfulness & Present Awareness',
  astrology: 'Vedic Janma Kundali & Jyotish Guidance',
};

const VARIANT_IMAGES: Record<PracticeVisualVariant, string> = {
  'awakened-kundalini': kundaliniHeroImg,
  'yoga-ttc': yogaAsanaImg,
  pranayama: pranayamaImg,
  meditation: meditationImg,
  reiki: reikiHealingImg,
  'chakra-healing': chakraHealingImg,
  'sound-healing': soundHealingImg,
  kundalini: kundaliniYogaImg,
  'yoga-nidra': yogaNidraImg,
  'swar-vigyan': swarVigyanImg,
  mindfulness: mindfulnessImg,
  astrology: astrologyJyotishImg,
};

export function getCourseVisualVariant(idOrVariant: string): PracticeVisualVariant {
  if (idOrVariant === 'kundalini-activation') {
    return 'awakened-kundalini';
  }
  if (idOrVariant === 'kundalini-yoga') {
    return 'kundalini';
  }
  if (idOrVariant === 'mindfulness') {
    return 'mindfulness';
  }
  if (idOrVariant === 'astrology' || idOrVariant === 'personal-astrology') {
    return 'astrology';
  }
  if (idOrVariant in VARIANT_LABELS) {
    return idOrVariant as PracticeVisualVariant;
  }
  return 'yoga-ttc';
}

export function getProgramVisualVariant(programId: string, title = ''): PracticeVisualVariant {
  const key = `${programId} ${title}`.toLowerCase();
  if (key.includes('sunday') || key.includes('meditation') || key.includes('seva')) {
    return 'meditation';
  }
  if (key.includes('pranayama') || key.includes('breath') || key.includes('swar')) {
    return 'pranayama';
  }
  if (key.includes('sound') || key.includes('bowl') || key.includes('mantra')) {
    return 'sound-healing';
  }
  if (key.includes('chakra')) {
    return 'chakra-healing';
  }
  if (key.includes('kundalini')) {
    return 'awakened-kundalini';
  }
  if (key.includes('reiki')) {
    return 'reiki';
  }
  if (key.includes('nidra')) {
    return 'yoga-nidra';
  }
  return 'yoga-ttc';
}

export function getBlogCategoryVisualVariant(category: string): PracticeVisualVariant {
  const cat = category.toLowerCase();
  if (cat.includes('ttc') || cat.includes('teacher training') || cat.includes('lineage')) {
    return 'yoga-ttc';
  }
  if (cat.includes('swar')) return 'swar-vigyan';
  if (cat.includes('kundalini') || cat.includes('tantra')) return 'kundalini';
  if (cat.includes('seva') || cat.includes('satsang') || cat.includes('meditation')) {
    return 'meditation';
  }
  if (cat.includes('pranayama') || cat.includes('breath')) return 'pranayama';
  if (cat.includes('sound')) return 'sound-healing';
  if (cat.includes('energy healing') || cat.includes('chakra')) return 'chakra-healing';
  if (cat.includes('reiki')) return 'reiki';
  if (cat.includes('nidra')) return 'yoga-nidra';
  if (cat.includes('mindful')) return 'mindfulness';
  return 'chakra-healing';
}

export const MasterPracticeVisual: React.FC<MasterPracticeVisualProps> = ({
  variant,
  className = '',
  compact = false,
  fullImage = false,
  caption,
}) => {
  const labelText = caption || VARIANT_LABELS[variant];
  const src = VARIANT_IMAGES[variant];

  return (
    <div
      className={`relative overflow-hidden bg-surface-container-lowest ${className}`}
    >
      <img
        src={src}
        alt={`Chandra P Kediya — ${labelText}`}
        referrerPolicy="no-referrer"
        loading={compact ? "lazy" : "eager"}
        decoding="async"
        className={`w-full h-full ${
          fullImage
            ? 'object-contain object-center'
            : variant === 'awakened-kundalini'
            ? 'object-cover object-top'
            : 'object-cover object-[50%_25%]'
        } brightness-100 contrast-105`}
      />
      {!compact && (
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-surface-container-lowest/90 via-surface-container-lowest/45 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      )}
      {!compact && (
        <div className="absolute bottom-2.5 left-3 right-3 px-3 py-1.5 rounded-lg bg-surface-container-lowest/85 backdrop-blur-md border border-primary/20 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-primary truncate">
            {labelText}
          </span>
        </div>
      )}
    </div>
  );
};
