export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  category: 'strength' | 'cardio' | 'group';
  description: string;
  image: string;
  imageAlt: string;
  verificationNote: string;
  confirmed: boolean;
}

export interface TrainingProgram {
  id: string;
  title: string;
  interestValue: 'General Fitness' | 'Weight Training' | 'Cardio' | 'Zumba' | 'Other';
  focus: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Gym Interior' | 'Weight Training' | 'Cardio & Functional' | 'Club & Entrance';
  caption: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  note?: string;
  iconName: 'dumbbell' | 'flame' | 'users' | 'layout' | 'mapPin' | 'shieldCheck';
}

export const CLUB_INFO = {
  name: 'Gravity Fitness Club',
  marathiName: 'ग्रॅविटी फिटनेस क्लब',
  tagline: 'PUSH YOUR LIMITS. BUILD YOUR LEGACY.',
  category: 'Gym and Fitness Club',
  rating: '4.0',
  reviewCount: 703,
  address:
    'Near Lake Town, Kapil Upvan, Upvan, Chintamani Nagar, Bibwewadi, Pune, Maharashtra 411037, India',
  shortAddress: 'Near Lake Town, Chintamani Nagar, Bibwewadi, Pune 411037',
  phoneDisplay: '075174 74888',
  phoneHref: 'tel:+917517474888',
  whatsappNumber: '917517474888',
  website: 'thegravityfitness.com',
  closingTime: 'Open till 11:00 PM',
  hoursNote: 'Opening hours to be confirmed with the club',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gravity+Fitness+Club+Bibwewadi+Pune',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Gravity+Fitness+Club+Near+Lake+Town+Bibwewadi+Pune+411037',
  googleEmbedUrl:
    'https://www.google.com/maps?q=Gravity+Fitness+Club,+Near+Lake+Town,+Chintamani+Nagar,+Bibwewadi,+Pune,+Maharashtra+411037&output=embed',
};

/**
 * Replace any image path below with updated photography stored in /public/assets/
 * to refresh the gallery, facilities, or training sections.
 */
export const CLUB_IMAGES = {
  heroRig: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.37_PM_18855f33.jpeg',
  gravityPlate: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.45_PM_6de1752c.jpeg',
  dumbbellRack: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.40_PM_28a89ed8.jpeg',
  strengthFloor: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.35_PM_46524ac3.jpeg',
  cableZone: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.36_PM_c34bca04.jpeg',
  cardioRig: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.54_PM_b9b6b010.jpeg',
  legPress: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.52_PM_a2eeedc4.jpeg',
  workoutFloor: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.44_PM_54ce4122.jpeg',
  receptionDesk: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.42_PM_3b2cd65f.jpeg',
  exteriorSign: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.38.00_PM_cbe0266a.jpeg',
  motivationPoster: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_1.37.51_PM_c39b65c7.jpeg',
};

export const FACILITIES: FacilityItem[] = [
  {
    id: 'strength-training',
    number: '01',
    title: 'Strength Training',
    category: 'strength',
    description:
      'Selectorized pin-loaded machines, cable crossover stations, Smith rack, and heavy 45-degree leg press for structured progressive resistance.',
    image: CLUB_IMAGES.strengthFloor,
    imageAlt: 'Gravity Fitness Club selectorized and plate-loaded strength machines',
    verificationNote: 'Equipment floor visible · Confirm specific machine list with club',
    confirmed: true,
  },
  {
    id: 'weight-training',
    number: '02',
    title: 'Weight Training',
    category: 'strength',
    description:
      'Free-weight zone stocked with graduated rubber dumbbells, Olympic barbells, Gravity bumper plates, and adjustable flat-to-incline benches.',
    image: CLUB_IMAGES.dumbbellRack,
    imageAlt: 'Rubber dumbbell rack and free-weight training zone at Gravity Fitness Club',
    verificationNote: 'Free-weight zone visible on gym floor',
    confirmed: true,
  },
  {
    id: 'cardio-training',
    number: '03',
    title: 'Cardio Training',
    category: 'cardio',
    description:
      'Dedicated cardio line featuring treadmills, upright cycles, and cross-trainers positioned for steady-state endurance or interval conditioning.',
    image: CLUB_IMAGES.cardioRig,
    imageAlt: 'Cardio treadmills and functional rig area inside Gravity Fitness Club',
    verificationNote: 'Cardio stations visible · Confirm peak-hour access at reception',
    confirmed: true,
  },
  {
    id: 'functional-training',
    number: '04',
    title: 'Functional Training',
    category: 'cardio',
    description:
      'Overhead monkey-bar rig, suspended gymnastic rings, turf track, heavy punching bag, and conditioning tire for multi-planar movement.',
    image: CLUB_IMAGES.heroRig,
    imageAlt: 'Overhead functional rig, punching bag, and turf strip at Gravity Fitness Club',
    verificationNote: 'Functional rig & turf zone visible on gym floor',
    confirmed: true,
  },
  {
    id: 'crossfit-workouts',
    number: '05',
    title: 'CrossFit / Functional Workouts',
    category: 'cardio',
    description:
      'High-output conditioning space combining Olympic plates, rig pull-up bars, rings, and circuit intervals for athletic stamina.',
    image: CLUB_IMAGES.gravityPlate,
    imageAlt: 'Gravity 20KG bumper plate in front of overhead functional rig',
    verificationNote: 'Owner verification required: confirm scheduled circuit/WOD coaching batches',
    confirmed: false,
  },
  {
    id: 'zumba',
    number: '06',
    title: 'Zumba',
    category: 'group',
    description:
      'Rhythm-driven group cardio dance sessions designed to keep energy high and make cardiovascular conditioning engaging.',
    image: CLUB_IMAGES.exteriorSign,
    imageAlt: 'Gravity Fitness Club exterior signage displaying Zumba and Aerobics availability',
    verificationNote: 'Signage displayed · Owner verification required for current batch timings',
    confirmed: false,
  },
  {
    id: 'yoga-stretching',
    number: '07',
    title: 'Yoga and Stretching',
    category: 'group',
    description:
      'Guided mobility, breathing, and post-lift flexibility sessions focused on joint range of motion and active recovery.',
    image: CLUB_IMAGES.workoutFloor,
    imageAlt: 'Mirrored floor area inside Gravity Fitness Club Bibwewadi',
    verificationNote: 'Owner verification required before publishing class availability & schedule',
    confirmed: false,
  },
  {
    id: 'aerobic-training',
    number: '08',
    title: 'Aerobic Training',
    category: 'group',
    description:
      'Structured group aerobic movement routines aimed at building stamina, coordination, and consistent weekly activity.',
    image: CLUB_IMAGES.cableZone,
    imageAlt: 'Indoor training studio and machine corridor at Gravity Fitness Club',
    verificationNote: 'Signage displayed · Owner verification required for active batch timings',
    confirmed: false,
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'muscle-building',
    title: 'Muscle Building',
    interestValue: 'Weight Training',
    focus: 'Hypertrophy & Volume',
    description:
      'Structured compound and isolation work across free weights, plate-loaded machines, and cable stations to support lean muscle development.',
    image: CLUB_IMAGES.legPress,
    imageAlt: 'Plate-loaded 45-degree leg press machine for lower-body hypertrophy',
  },
  {
    id: 'strength-training',
    title: 'Strength Training',
    interestValue: 'Weight Training',
    focus: 'Barbell & Progressive Load',
    description:
      'Build foundational pressing, pulling, and squatting mechanics using Gravity Olympic plates, heavy dumbbells, and Smith rack stations.',
    image: CLUB_IMAGES.gravityPlate,
    imageAlt: 'Gravity 20KG Olympic bumper plate and free-weight equipment',
  },
  {
    id: 'weight-loss',
    title: 'Weight Loss',
    interestValue: 'Cardio',
    focus: 'Caloric Output & Consistency',
    description:
      'Combine treadmill and cycle conditioning with resistance circuits to support sustainable body composition goals alongside balanced nutrition.',
    image: CLUB_IMAGES.motivationPoster,
    imageAlt: 'Sweat motivational wall frame inside Gravity Fitness Club',
  },
  {
    id: 'cardio-fitness',
    title: 'Cardio Fitness',
    interestValue: 'Cardio',
    focus: 'Heart Rate & Endurance',
    description:
      'Dedicated cardio equipment and interval-friendly floor zones built to help improve aerobic capacity and daily stamina.',
    image: CLUB_IMAGES.cardioRig,
    imageAlt: 'Cardio machines and conditioning floor inside Gravity Fitness Club',
  },
  {
    id: 'functional-fitness',
    title: 'Functional Fitness',
    interestValue: 'Other',
    focus: 'Grip, Core & Mobility',
    description:
      'Train real-world movement patterns using overhead monkey bars, gymnastic rings, turf lanes, and heavy bag conditioning.',
    image: CLUB_IMAGES.heroRig,
    imageAlt: 'Overhead functional rig and turf lane inside Gravity Fitness Club',
  },
  {
    id: 'general-fitness',
    title: 'General Fitness',
    interestValue: 'General Fitness',
    focus: 'Balanced Daily Routine',
    description:
      'Well-rounded full-body routines tailored for beginners and returning lifters seeking energy, posture support, and regular exercise habits.',
    image: CLUB_IMAGES.workoutFloor,
    imageAlt: 'Members training across the main floor at Gravity Fitness Club',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    id: 'multiple-options',
    title: 'Multiple Workout Options',
    description:
      'Switch seamlessly between free weights, selectorized machines, cardio stations, and functional rig turf in one roof.',
    iconName: 'dumbbell',
  },
  {
    id: 'focused-environment',
    title: 'Fitness-Focused Environment',
    description:
      'Full-length wall mirrors, dedicated rubber flooring, and structured equipment rows keep every session disciplined.',
    iconName: 'flame',
  },
  {
    id: 'trainer-assistance',
    title: 'Trainer Assistance',
    description:
      'Floor guidance on exercise form, machine setup, and training routines to help you train safely and consistently.',
    note: 'Subject to trainer availability at the club',
    iconName: 'shieldCheck',
  },
  {
    id: 'separate-spaces',
    title: 'Dedicated Training Zones',
    description:
      'Distinct zones for heavy dumbbells, pin-loaded stations, cardio lines, and functional rig conditioning.',
    note: 'Specific separate workout space rules to be verified by owner before publishing',
    iconName: 'layout',
  },
  {
    id: 'bibwewadi-location',
    title: 'Convenient Bibwewadi Location',
    description:
      'Situated near Lake Town and Kapil Upvan in Chintamani Nagar, accessible for morning and late-evening workouts up to 11 PM.',
    iconName: 'mapPin',
  },
  {
    id: 'fitness-community',
    title: 'Driven Fitness Community',
    description:
      'Work out alongside local Pune lifters, runners, and beginners who show up daily to build lasting habits.',
    iconName: 'users',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Functional Rig & Turf Zone',
    category: 'Cardio & Functional',
    caption: 'Overhead monkey rig, heavy punching bag, Smith machine, and turf track.',
    image: CLUB_IMAGES.heroRig,
    imageAlt: 'Dark functional training zone with rig and heavy bag at Gravity Fitness Club',
    featured: true,
  },
  {
    id: 'gal-2',
    title: 'Gravity 20KG Olympic Plates',
    category: 'Weight Training',
    caption: 'Custom branded bumper plates alongside active floor and overhead rig.',
    image: CLUB_IMAGES.gravityPlate,
    imageAlt: 'Gravity 20KG bumper plate with gym floor in background',
  },
  {
    id: 'gal-3',
    title: 'Dumbbell & Free-Weight Rack',
    category: 'Weight Training',
    caption: 'Graduated rubber dumbbells up to 40kg+ along mirrored free-weight wall.',
    image: CLUB_IMAGES.dumbbellRack,
    imageAlt: 'Heavy dumbbell rack at Gravity Fitness Club',
  },
  {
    id: 'gal-4',
    title: 'Main Strength Machine Floor',
    category: 'Gym Interior',
    caption: 'Matrix and selectorized strength stations beneath geometric ceiling lighting.',
    image: CLUB_IMAGES.strengthFloor,
    imageAlt: 'Strength machines and mirrored wall inside Gravity Fitness Club',
  },
  {
    id: 'gal-5',
    title: 'Cable & Pulley Stations',
    category: 'Gym Interior',
    caption: 'Multi-angle cable stacks, lat pulldown, and chest fly equipment.',
    image: CLUB_IMAGES.cableZone,
    imageAlt: 'Cable crossover and selectorized machines at Gravity Fitness Club',
  },
  {
    id: 'gal-6',
    title: 'Rig Rings & Cardio Line',
    category: 'Cardio & Functional',
    caption: 'Overhead gymnastic rings, pull-up bars, treadmills, and upright bikes.',
    image: CLUB_IMAGES.cardioRig,
    imageAlt: 'Member training on overhead monkey rig with cardio machines behind',
  },
  {
    id: 'gal-7',
    title: '45-Degree Plate-Loaded Leg Press',
    category: 'Weight Training',
    caption: 'Heavy lower-body station loaded with Olympic plates.',
    image: CLUB_IMAGES.legPress,
    imageAlt: '45-degree leg press machine at Gravity Fitness Club',
  },
  {
    id: 'gal-8',
    title: 'Active Workout Session',
    category: 'Gym Interior',
    caption: 'Members training across barbell bench and strength stations.',
    image: CLUB_IMAGES.workoutFloor,
    imageAlt: 'Active training session inside Gravity Fitness Club Bibwewadi',
  },
  {
    id: 'gal-9',
    title: 'Club Reception & Entry Desk',
    category: 'Club & Entrance',
    caption: 'Reception counter with metallic club emblem and biometric member check-in.',
    image: CLUB_IMAGES.receptionDesk,
    imageAlt: 'Gravity Fitness Club reception desk with metallic wall logo',
  },
  {
    id: 'gal-10',
    title: 'Bibwewadi Storefront Facade',
    category: 'Club & Entrance',
    caption: 'Illuminated Gravity Fitness Club entrance near Lake Town, Chintamani Nagar.',
    image: CLUB_IMAGES.exteriorSign,
    imageAlt: 'Exterior view of Gravity Fitness Club sign in Bibwewadi, Pune',
  },
];
