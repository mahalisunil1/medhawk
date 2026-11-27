export interface ProductItem {
  id: string;
  image: string;
  name: string;
  category: string;
  categorySlug: 'vision-assistance' | 'daily-living' | 'health-monitoring' | 'seating-mobility' | 'hearing-communication';
  description: string;
  badge?: string;
  specs?: string[];
}

export interface EquipmentCategory {
  id: string;
  slug: 'vision-assistance' | 'daily-living' | 'health-monitoring' | 'seating-mobility' | 'hearing-communication';
  name: string;
  count: number;
  description: string;
  iconName: string;
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: "01",
    slug: "vision-assistance",
    name: "Vision Assistance & Navigation",
    count: 5,
    description: "Sonar-based assistive aids, AI visual accessibility systems, and precision guide canes engineered for spatial awareness and autonomous mobility.",
    iconName: "FiEye"
  },
  {
    id: "02",
    slug: "daily-living",
    name: "Daily Living & Personal Independence",
    count: 10,
    description: "Accessible timepieces, audio liquid sensors, sonic labeling systems, and personal financial kits designed for day-to-day autonomy.",
    iconName: "FiClock"
  },
  {
    id: "03",
    slug: "health-monitoring",
    name: "Accessible Health Monitoring",
    count: 8,
    description: "Voice-enabled diagnostic instruments including talking pulse oximeters, blood pressure monitors, infrared thermometers, and glucometers.",
    iconName: "FiActivity"
  },
  {
    id: "04",
    slug: "seating-mobility",
    name: "Seating & Mobility",
    count: 4,
    description: "Motor-powered all-terrain electric wheelchairs, reclining backrest systems, and ultra-lightweight foldable mobility units.",
    iconName: "FiCompass"
  },
  {
    id: "05",
    slug: "hearing-communication",
    name: "Hearing & Communication",
    count: 8,
    description: "Digital sound-processing hearing aids (BTE, ITE, CIC, RIC), body-worn pocket units, tinnitus maskers, and Bluetooth-connected devices.",
    iconName: "FiHeadphones"
  }
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  // 01 Vision Assistance & Navigation
  {
    id: "saarthi-smart-assistive-aid",
    image: "/catalog/saarthi-smart-assistive-aid.png",
    name: "Saarthi Smart Assistive Aid",
    category: "Vision Assistance & Navigation",
    categorySlug: "vision-assistance",
    badge: "Obstacle Detection",
    description: "Saarthi is a compact, sonar-based navigation aid that senses nearby obstacles and alerts the user through vibrations. It can be used alongside a white cane to provide extra awareness of objects while walking. Its vibration feedback gives the user a discreet warning during everyday journeys.",
    specs: ["Sonar-based obstacle sensing", "Discreet haptic vibration feedback", "Compatible alongside white canes", "Compact handheld form-factor"]
  },
  {
    id: "jyoti-ai-pro",
    image: "/catalog/jyoti-ai-pro.png",
    name: "Jyoti AI Pro",
    category: "Vision Assistance & Navigation",
    categorySlug: "vision-assistance",
    badge: "AI Powered",
    description: "Jyoti AI Pro is an AI-assisted visual accessibility system designed to help users access information that would otherwise need to be seen. Depending on the supplied device and configuration, it may provide spoken assistance for reading text or understanding nearby objects. The exact functions depend on the accessories and software included with the device.",
    specs: ["AI-assisted visual interpretation", "Real-time spoken text-to-speech reading", "Environmental object recognition", "Configurable software & accessory support"]
  },
  {
    id: "premium-all-in-one-cane",
    image: "/catalog/premium-all-in-one-cane.png",
    name: "Premium All-in-One Cane",
    category: "Vision Assistance & Navigation",
    categorySlug: "vision-assistance",
    badge: "Mobility Aid",
    description: "This foldable white mobility cane is designed to help blind and low-vision users detect obstacles and changes in the walking surface. It includes interchangeable tips and a light, giving users options for different everyday situations. The folding sections make it convenient to pack and carry between journeys.",
    specs: ["High-grade foldable shaft sections", "Integrated orientation illumination light", "Interchangeable tactile ground tips", "Ergonomic grip handle"]
  },
  {
    id: "ultra-premium-white-guide-cane",
    image: "/catalog/ultra-premium-white-guide-cane.png",
    name: "Ultra Premium White Guide Cane",
    category: "Vision Assistance & Navigation",
    categorySlug: "vision-assistance",
    badge: "Ultra-Light",
    description: "A lightweight white cane that folds into seven sections for carrying and storage. It measures 120 cm and comes with a carrying pouch for users who rely on white-cane techniques when walking. The cane can be opened when needed and folded away after use.",
    specs: ["7-section quick-collapse aluminum assembly", "120 cm standard mobility length", "Includes protective storage pouch", "Precision reflective coating"]
  },
  {
    id: "interchangeable-cane-tips",
    image: "/catalog/interchangeable-cane-tips.png",
    name: "Interchangeable Cane Tips",
    category: "Vision Assistance & Navigation",
    categorySlug: "vision-assistance",
    badge: "Accessories",
    description: "These replaceable tips fit the ends of compatible white mobility canes. Different shapes, including rolling and fixed-contact designs, allow the user to choose the kind of ground contact that works with their walking technique. Users can select a suitable tip for their cane and walking environment.",
    specs: ["Rolling ball & fixed-contact variants", "High-durability polymer construction", "Compatible with standard white mobility canes", "Smooth tactile terrain feedback"]
  },

  // 02 Daily Living & Personal Independence
  {
    id: "talking-watch-metal-men",
    image: "/catalog/talking-watch-metal-men.png",
    name: "Talking Watch — Metal Strap (Men’s Style)",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Audible Time",
    description: "A wristwatch with a metal strap that announces the time aloud when activated. It is designed for people who find it difficult to read a conventional watch dial and want an easy way to check the time. A simple voice button makes time checking convenient during daily activities.",
    specs: ["High-clarity vocal time announcement", "Stainless steel metal link bracelet", "Single-press dedicated voice trigger", "High-contrast visual dial"]
  },
  {
    id: "talking-watch-leather-men",
    image: "/catalog/talking-watch-leather-men.png",
    name: "Talking Watch — Leather Strap (Men’s Style)",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Audible Time",
    description: "This traditional-looking wristwatch has a leather-style strap and a voice function that reads the time aloud. It is useful for people with low vision or blindness who prefer a straightforward wearable timepiece. It combines a familiar watch appearance with an accessible spoken-time function.",
    specs: ["Clear audible speech engine", "Classic leather-finish band", "Large high-visibility numbers", "Long-lasting battery life"]
  },
  {
    id: "talking-watch-metal-women",
    image: "/catalog/talking-watch-metal-women.png",
    name: "Talking Watch — Metal Strap (Women’s Style)",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Audible Time",
    description: "A compact, metal-strap wristwatch that announces the time through speech. Its smaller watch design is intended for convenient everyday wear and accessible timekeeping. The spoken announcement allows time checks without needing to read the dial.",
    specs: ["Slim compact watch casing", "Polished metal link band", "Clear voice speaker output", "Accessible button placement"]
  },
  {
    id: "talking-watch-leather-women",
    image: "/catalog/talking-watch-leather-women.png",
    name: "Talking Watch — Leather Strap (Women’s Style)",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Audible Time",
    description: "A compact talking wristwatch with a soft-colored leather-style strap. It provides audible time announcements for users who cannot comfortably read a standard watch face. It is suitable for regular time checks at home or while travelling.",
    specs: ["Comfort-fit soft leather strap", "Spoken time announcements", "Minimalist aesthetic dial", "User-friendly tactile buttons"]
  },
  {
    id: "audio-vision-wallet",
    image: "/catalog/audio-vision-wallet.png",
    name: "Audio Vision Wallet",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Currency Recognition",
    description: "A portable assistive currency-identification device that provides audio feedback when it recognizes supported banknote denominations. It can help blind and low-vision users manage cash during shopping and everyday transactions. The spoken information helps with identifying cash without relying on printed numbers.",
    specs: ["Multi-denomination banknote recognition", "Instant spoken audio feedback", "Pocket-sized ergonomic enclosure", "Rechargeable internal battery"]
  },
  {
    id: "liquid-level-indicator-blue",
    image: "/catalog/liquid-level-indicator-blue.png",
    name: "Liquid Level Indicator — Blue",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Assistive Sensor",
    description: "A small sensor designed to rest at the edge of a cup and alert the user when the poured liquid reaches its detection point. It helps people with visual impairments fill cups with greater confidence. It can be used when preparing water or other suitable drinks at home.",
    specs: ["Dual-probe liquid contact sensor", "Acoustic audible alert signal", "Food-safe grade clip casing", "Universal cup/mug edge fitting"]
  },
  {
    id: "liquid-level-indicator-yellow",
    image: "/catalog/liquid-level-indicator-yellow.png",
    name: "Liquid Level Indicator — Yellow",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Assistive Sensor",
    description: "This compact cup-edge sensor provides an alert as liquid rises to the detection point. It is another model of a pouring aid for people who cannot easily judge the level of liquid by sight. Its small size makes it practical for repeated use during everyday pouring.",
    specs: ["Rapid conductive fluid detection", "High-frequency tone warning", "Compact pocket size", "Simple snap-on edge mount"]
  },
  {
    id: "sonic-talking-label",
    image: "/catalog/sonic-talking-label.png",
    name: "Sonic Talking Label",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Audio Tagging",
    description: "An audio labeling device that links recorded spoken messages to compatible labels. Users can attach labels to containers, folders, books or other belongings and listen to the recorded description to identify each item. For example, a user can record the contents of a container or folder.",
    specs: ["Optical/RFID label scanning wand", "Voice recording and immediate playback", "Reusable adhesive label sheets included", "Customizable audio cataloging"]
  },
  {
    id: "personal-financial-kit",
    image: "/catalog/personal-financial-kit.png",
    name: "Personal Financial Kit",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Complete Kit",
    description: "A collection of practical tools for accessible money-related tasks. The pictured kit includes a talking calculator, currency-identification aid, writing guides and a talking watch for support with calculations, cash and paperwork. The tools can be used individually for routine personal finance activities.",
    specs: ["Large-key talking audio calculator", "Currency denomination identifier", "Signature and check-writing templates", "Talking accessible watch included"]
  },
  {
    id: "smart-organise-sling-bag",
    image: "/catalog/smart-organise-sling-bag.png",
    name: "Smart Organise Sling Bag",
    category: "Daily Living & Personal Independence",
    categorySlug: "daily-living",
    badge: "Ergonomic Storage",
    description: "A compact cross-body bag with several compartments for storing small personal items, documents and assistive accessories. Its sling design makes frequently used belongings easier to carry while moving around. Separate compartments help keep frequently used items together and easy to find.",
    specs: ["Multi-pocket compartmentalized interior", "Water-resistant ballistic fabric", "Cross-body ambidextrous strap", "Dedicated pockets for canes & devices"]
  },

  // 03 Accessible Health Monitoring
  {
    id: "voice-oximeter",
    image: "/catalog/voice-oximeter.png",
    name: "Voice Oximeter",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "Spoken Readings",
    description: "A fingertip monitor that measures blood oxygen saturation and pulse rate, then announces the results aloud. It is useful for users who need spoken readings rather than depending only on a small screen. The spoken result makes an otherwise small on-screen measurement easier to access.",
    specs: ["SpO2 & Pulse Rate (BPM) measurement", "Crystal-clear spoken voice announcement", "Dual-color OLED numerical display", "Automatic finger-out shutoff"]
  },
  {
    id: "digital-talking-thermometer",
    image: "/catalog/digital-talking-thermometer.png",
    name: "Digital Talking Thermometer",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "Voice Output",
    description: "A contact thermometer that measures body temperature and speaks the result. It is intended for routine temperature checks by users who have difficulty reading a digital display. The audible result can be helpful during everyday home temperature checks.",
    specs: ["Fast contact temperature probe", "Clear spoken temperature reading in English/Hindi", "LCD screen display with fever indicator", "Memory recall of previous reading"]
  },
  {
    id: "infrared-talking-thermometer",
    image: "/catalog/infrared-talking-thermometer.png",
    name: "Infrared Talking Thermometer",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "Non-Contact",
    description: "A handheld infrared thermometer that checks temperature without direct probe contact when used as instructed. The device announces the reading aloud, making temperature checking more accessible. It is intended for quick checks when used at the recommended distance.",
    specs: ["Non-contact infrared forehead sensor", "1-second rapid diagnostic response", "Audible spoken measurement announcement", "Backlit tri-color fever alert"]
  },
  {
    id: "handheld-talking-temperature-meter",
    image: "/catalog/handheld-talking-temperature-meter.png",
    name: "Handheld Talking Temperature Meter",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "Clinical Precision",
    description: "A slim handheld temperature meter with a speech-output feature. It gives users an audible reading and offers an alternative to devices that show measurements only on a display. Its voice output is useful when a printed or digital reading is hard to see.",
    specs: ["Ergonomic slim handheld grip", "Audible speech synthesis", "Precision clinical temperature sensing", "Dual Celsius / Fahrenheit mode"]
  },
  {
    id: "talking-blood-pressure-meter",
    image: "/catalog/talking-blood-pressure-meter.png",
    name: "Talking Blood Pressure Meter",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "Cardiovascular",
    description: "An automatic blood pressure monitor with a cuff that measures systolic pressure, diastolic pressure and pulse. It announces the results so users can check their readings without having to see the screen. The monitor can be used for routine home checks as instructed.",
    specs: ["Systolic, diastolic & pulse rate readout", "Full vocal announcement of WHO classification", "Adjustable comfort upper-arm cuff", "99-reading multi-user memory bank"]
  },
  {
    id: "talking-glucometer-10-strips",
    image: "/catalog/talking-glucometer-10-strips.png",
    name: "Talking Glucometer — 10 Test Strips",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "Starter Kit",
    description: "A blood glucose monitoring package with voice output and a supply of ten compatible test strips. It allows users to check blood sugar levels and hear the measurement result aloud. The compact kit includes test strips for the supplied meter.",
    specs: ["5-second blood glucose determination", "Spoken result with step-by-step voice guidance", "Requires minimal 0.5 µL blood sample", "Includes 10 test strips & lancet pen"]
  },
  {
    id: "talking-glucometer-50-strips",
    image: "/catalog/talking-glucometer-50-strips.png",
    name: "Talking Glucometer — 50 Test Strips",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "Value Institutional Kit",
    description: "A voice-enabled blood glucose monitoring package supplied with fifty compatible test strips. It supports users who perform repeated glucose checks and benefit from spoken readings. This package offers the same type of accessible testing with more strips included.",
    specs: ["Includes 50 high-accuracy test strips", "Audible step-by-step blood application prompts", "Spoken blood sugar values with date/time", "Ideal for chronic diabetes self-management"]
  },
  {
    id: "medical-combo-kit",
    image: "/catalog/medical-combo-kit.png",
    name: "Medical Combo Kit",
    category: "Accessible Health Monitoring",
    categorySlug: "health-monitoring",
    badge: "All-in-One Vital Pack",
    description: "A set of talking health-monitoring devices intended for several common measurements at home. The set brings together a talking blood pressure monitor, glucometer, oximeter and thermometer. Keeping these devices together can make a home monitoring routine easier to organize.",
    specs: ["Talking Blood Pressure Monitor", "Voice Pulse Oximeter", "Talking Blood Glucometer with strips", "Digital Talking Medical Thermometer", "Hard-shell durable organizer case"]
  },

  // 04 Seating & Mobility
  {
    id: "all-terrain-motorised-electric-wheelchair",
    image: "/catalog/all-terrain-motorised-electric-wheelchair.png",
    name: "All Terrain Motorised Electric Wheelchair",
    category: "Seating & Mobility",
    categorySlug: "seating-mobility",
    badge: "Heavy Duty",
    description: "A motor-powered wheelchair operated by a joystick, designed to help users move without propelling a manual chair. Its design includes anti-tip support and braking features for use on surfaces approved for the model. The joystick provides directional control during everyday indoor or suitable outdoor movement.",
    specs: ["High-torque dual motorized drive system", "360-degree precision joystick controller", "Rugged pneumatic rear all-terrain tires", "Electromagnetic safety braking & anti-tippers"]
  },
  {
    id: "premium-reclining-electric-wheelchair",
    image: "/catalog/premium-reclining-electric-wheelchair.png",
    name: "Premium Reclining Electric Wheelchair",
    category: "Seating & Mobility",
    categorySlug: "seating-mobility",
    badge: "Reclining Comfort",
    description: "A powered wheelchair with an adjustable reclining backrest and attendant control for users who benefit from flexible seating positions. It uses dual motors and a rechargeable battery system. The reclining feature allows the backrest position to be changed when needed.",
    specs: ["Multi-angle ergonomic backrest recline", "Dual high-efficiency motors", "Dual control (user joystick + attendant controller)", "High-density pressure-relief memory foam cushion"]
  },
  {
    id: "fold-travel-lightweight-electric-wheelchair",
    image: "/catalog/fold-travel-lightweight-electric-wheelchair.png",
    name: "Fold & Travel Lightweight Electric Wheelchair",
    category: "Seating & Mobility",
    categorySlug: "seating-mobility",
    badge: "Travel Friendly",
    description: "A folding electric wheelchair made for users who need a more portable powered mobility option. It has a detachable battery, joystick controls, electromagnetic brakes and a structure that folds for transport. Its foldable frame helps with storing the chair between uses or during transport.",
    specs: ["3-second rapid fold mechanism", "Airline-compliant detachable lithium battery", "Ultra-durable aircraft-grade aluminum alloy frame", "Fits comfortably in standard car trunks"]
  },
  {
    id: "ultralight-fold-premium-bte-electric-wheelchair",
    image: "/catalog/ultralight-fold-premium-bte-electric-wheelchair.png",
    name: "Ultralight Fold Premium BTE Electric Wheelchair",
    category: "Seating & Mobility",
    categorySlug: "seating-mobility",
    badge: "Ultralight Carbon/Alloy",
    description: "A lightweight folding electric wheelchair designed for everyday mobility and easier transport. It includes a removable battery, cushioned seat, joystick operation and additional control options. The compact folding design can be helpful when storage space is limited.",
    specs: ["Featherweight aerospace alloy structure", "Removable quick-charge lithium power cell", "Cushioned breathable antibacterial upholstery", "Auxiliary attendant braking system"]
  },

  // 05 Hearing & Communication
  {
    id: "bte-regular-hearing-aid",
    image: "/catalog/bte-regular-hearing-aid.png",
    name: "BTE Regular Hearing Aid",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "Classic Behind-The-Ear",
    description: "A behind-the-ear hearing aid with a small case worn behind the ear and an earpiece that delivers amplified sound. It is intended to help suitable users hear speech and everyday sounds more clearly. Its behind-the-ear format can be easier to handle than very small in-ear styles.",
    specs: ["High-power acoustic sound amplification", "Ergonomic behind-the-ear casing", "Manual volume control rotary wheel", "Durable ear-hook sound tube"]
  },
  {
    id: "bte-optima-hearing-aid",
    image: "/catalog/bte-optima-hearing-aid.png",
    name: "BTE Optima Hearing Aid",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "Digital DSP",
    description: "A behind-the-ear hearing device with digital sound processing for everyday listening. It is designed to amplify speech and surrounding sounds for people who need hearing assistance. The external unit sits behind the ear during normal daily use.",
    specs: ["Multi-channel digital signal processing", "Intelligent background noise reduction", "Feedback suppression algorithm", "Multiple environmental listening modes"]
  },
  {
    id: "ite-optima-hearing-aid",
    image: "/catalog/ite-optima-hearing-aid.png",
    name: "ITE Optima Hearing Aid",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "In-The-Ear",
    description: "A compact hearing device presented as an in-the-ear model, intended for personal amplification of voices and environmental sounds. Its small style is aimed at users who prefer less visible hearing equipment. It sits within the outer ear, making it different from behind-the-ear styles.",
    specs: ["Custom-fit outer ear concha placement", "Reduced wind noise vulnerability", "Natural ear acoustics alignment", "Direct-access volume controls"]
  },
  {
    id: "cic-optima-hearing-aid",
    image: "/catalog/cic-optima-hearing-aid.png",
    name: "CIC Optima Hearing Aid",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "Completely-In-Canal",
    description: "A completely-in-canal hearing aid that fits inside the ear canal after appropriate professional assessment and fitting. It amplifies sound while keeping most of the device out of sight. Its discreet fit makes professional sizing and adjustment especially important.",
    specs: ["Deep-canal near-invisible placement", "Preserves pinna's natural localization cues", "Micro-sized extraction removal filament", "Digital noise filtering technology"]
  },
  {
    id: "ric-optima-hearing-aid",
    image: "/catalog/ric-optima-hearing-aid.png",
    name: "RIC Optima Hearing Aid",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "Receiver-In-Canal",
    description: "A receiver-in-canal hearing aid with a small unit behind the ear and a speaker positioned inside the ear canal. It is designed to support clearer speech listening and regular communication. The speaker and behind-the-ear unit are joined by a thin connecting wire.",
    specs: ["Direct-in-canal speaker placement", "Ultra-thin transparent connecting wire", "Reduced occlusion & natural ear canal resonance", "Wideband frequency response"]
  },
  {
    id: "pocket-hearing-aid",
    image: "/catalog/pocket-hearing-aid.png",
    name: "Pocket Hearing Aid",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "Body-Worn High Output",
    description: "A body-worn hearing device connected to an earphone by a wire. It amplifies sound and allows users to operate controls on a larger unit rather than on a very small ear-level device. The larger control unit can be carried in a pocket or attached to clothing.",
    specs: ["High-decibel amplification for severe loss", "Large tactile control knobs for easy operation", "Operates on standard accessible AA/AAA batteries", "Heavy-duty corded earphone transducer"]
  },
  {
    id: "tinnitus-maskers",
    image: "/catalog/tinnitus-maskers.png",
    name: "Tinnitus Maskers",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "Acoustic Therapy",
    description: "A sound-based listening device intended to produce masking audio that can make tinnitus, such as ringing or buzzing, less noticeable for some users. It is a management aid rather than a cure. Some users may find the added background sound helpful in quiet environments.",
    specs: ["Multi-tone broadband white/pink masking audio", "Adjustable acoustic soothing frequencies", "Discreet ear-level or ambient configuration", "Non-intrusive sound enrichment"]
  },
  {
    id: "bluetooth-enabled-hearing-aids",
    image: "/catalog/bluetooth-enabled-hearing-aids.png",
    name: "Bluetooth-Enabled Hearing Aids",
    category: "Hearing & Communication",
    categorySlug: "hearing-communication",
    badge: "Smart Wireless",
    description: "Hearing aids with wireless connectivity for compatible phones or other electronic devices. In addition to everyday amplification, supported models may provide audio streaming and convenient connected controls. Available connectivity functions should be checked for the exact model and phone.",
    specs: ["Direct Bluetooth LE wireless streaming", "Hands-free phone call & media routing", "Smartphone app volume & profile equalizer", "Rechargeable dock charging base"]
  }
];

export const COMPANY_DETAILS = {
  name: "Medhawk Innovatives Private Limited",
  brandName: "Medhawk Innovatives",
  cin: "U46596OD2026PTC053348",
  roc: "RoC - Cuttack",
  incorporationDate: "April 7, 2026",
  companyType: "Private Limited Company (Limited by Shares)",
  authorizedCapital: "₹15,00,000",
  paidUpCapital: "₹1,00,000",
  registeredActivity: "Wholesale of scientific, medical, and surgical machinery and equipment",
  phone: "+91 8106644799",
  email: "procurement@medhawk.in",
  address: "Flat No. D-3, Ganapati Tower, Gajapati Nagar, Regional Research Laboratory, Khordha, Bhubaneswar, Odisha – 751013, India",
  shortAddress: "Bhubaneswar, Odisha, India",
  totalProductsCount: 35,
  categoriesCount: 5,
};
