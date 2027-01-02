export const SITE_NAME = "Sitara Catering";
export const PHONE_E164 = "+918696622716";
export const PHONE_DISPLAY = "+91 86966 22716";

const WA_NUMBER = PHONE_E164.replace("+", "");

export function whatsappLink(message: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE =
  "Hi Sitara Catering, I need catering in South Delhi.\nDate: \nGuests: \nArea: \nOccasion: ";

export const AREAS = [
  "Saket",
  "Greater Kailash 1",
  "Greater Kailash 2",
  "Hauz Khas",
  "Green Park",
  "Defence Colony",
  "Lajpat Nagar",
  "South Extension",
  "Malviya Nagar",
  "Khirki Extension",
  "Vasant Kunj",
  "Vasant Vihar",
  "Safdarjung Enclave",
  "Panchsheel Park",
  "Chittaranjan Park",
  "Kalkaji",
  "Nehru Place",
  "East of Kailash",
  "New Friends Colony",
  "Sarvodaya Enclave",
  "Sheikh Sarai",
  "RK Puram",
  "Munirka",
  "Mehrauli",
  "Chhatarpur",
  "Sainik Farms",
  "Lado Sarai",
  "Neb Sarai",
  "Khanpur",
  "Govindpuri",
  "Okhla",
];

export const SERVICES = [
  {
    title: "Wedding & shaadi catering",
    text: "Sangeet, mehendi, haldi and reception menus for South Delhi homes, farmhouses and banquet halls.",
  },
  {
    title: "Birthday & house party catering",
    text: "Small gatherings at home, kitty parties, anniversaries and get-togethers, cooked fresh for your guest count.",
  },
  {
    title: "Pooja & festival catering",
    text: "Satvik, no onion–garlic food for pooja, havan, jagran, griha pravesh and festival days.",
  },
  {
    title: "Corporate & office catering",
    text: "Office lunches, team meals and event catering around Nehru Place, Okhla and Saket.",
  },
  {
    title: "Bulk food orders",
    text: "Bulk sabzi, dal, rice, roti and sweets delivered for functions where you only need the food.",
  },
  {
    title: "Live counters & snacks",
    text: "Chaat, tandoor and snack counters added on to any menu, on request.",
  },
];

export const MENU = [
  {
    title: "Starters & snacks",
    items: ["Paneer tikka", "Hara bhara kebab", "Aloo tikki chaat", "Pakora platter"],
  },
  {
    title: "Main course",
    items: ["Dal makhani", "Shahi paneer", "Mix veg", "Jeera rice & pulao", "Tandoori roti & naan"],
  },
  {
    title: "Sweets",
    items: ["Gajar ka halwa", "Gulab jamun", "Kheer", "Moong dal halwa"],
  },
];

export const FAQS = [
  {
    q: "Which areas of South Delhi do you cater in?",
    a: `We take catering orders across South Delhi, including ${AREAS.slice(0, 12).join(", ")} and nearby areas. Message us on WhatsApp with your location to confirm.`,
  },
  {
    q: "How do I book catering?",
    a: `Send a WhatsApp message to ${PHONE_DISPLAY} with your date, area, number of guests and occasion. We reply with menu options and a quote.`,
  },
  {
    q: "Can the menu be customised?",
    a: "Yes. We cook vegetarian as well as chicken and mutton dishes. Tell us what you would like to serve and your budget per plate, and we will put a menu together around it.",
  },
  {
    q: "Do you cater small home gatherings?",
    a: "Yes, we cater house parties and family functions as well as larger events. Share your guest count on WhatsApp and we will tell you what is possible.",
  },
];

// Hindi content
export const NONVEG_HI = [
  {
    title: "चिकन के व्यंजन",
    items: [
      "बटर चिकन",
      "चिकन टिक्का",
      "तंदूरी चिकन",
      "कढ़ाई चिकन",
      "चिकन कोरमा",
      "चिकन बिरयानी",
      "चिकन सीख कबाब",
    ],
  },
  {
    title: "मटन के व्यंजन",
    items: [
      "मटन रोगन जोश",
      "मटन कोरमा",
      "मटन करी",
      "कीमा मटर",
      "मटन बिरयानी",
      "मटन सीख कबाब",
      "मटन निहारी",
    ],
  },
];

export const BARTENDING_HI = {
  title: "बारटेंडिंग सेवा",
  text: "आपकी पार्टी, शादी या फंक्शन के लिए बारटेंडर और बार काउंटर की सुविधा। हमारे बारटेंडर मेहमानों को कॉकटेल, मॉकटेल और ड्रिंक्स सलीके से सर्व करते हैं।",
  points: [
    "शादी, कॉकटेल पार्टी और हाउस पार्टी के लिए बारटेंडर",
    "कॉकटेल और मॉकटेल काउंटर",
    "गिलास, बर्फ़ और बार सेटअप",
    "साउथ दिल्ली के सभी इलाकों में उपलब्ध",
  ],
  cta: "बारटेंडर बुक करें",
  waMessage:
    "नमस्ते सितारा कैटरिंग, मुझे साउथ दिल्ली में पार्टी के लिए बारटेंडर चाहिए।\nतारीख: \nमेहमान: \nइलाका: ",
};

export const HEAD_HALWAI = {
  role: "Our main halwai",
  quote:
    "Shinchan ki inspiration se maine khana banana sikha. Kai saalon se mai paneer, mutton, white sauce pasta, red sauce pasta Khirki Extension me bana raha hu.",
};
