// data.js
// All the words on the website. Change them, save, refresh.

const email = "nmaisarah.roszalii@gmail.com";

// The four posters while you scroll. "big" is the large word behind the photo.
const chapters = [
  { big: "Maisarah", title: "Nur Maisarah Roszali", text: "Engineering technologist and educator, working where IT meets how people learn.", hint: "Rub the photo" },
  { id: "it", big: "IT", title: "I keep systems running", text: "And I build new ones. NGO-IMS is my master’s project for an NGO in Sabah.", button: "Try the system", opens: "systemBox" },
  { id: "education", big: "Educator", title: "I teach by making things", text: "Robotics, AI and coding in Ipoh, from age 3 to adults.", button: "Try a lesson", opens: "lessonBox" },
  { id: "psychology", big: "Curious", title: "I like how minds work", text: "Psychology is a personal interest that grew while I worked at QC Group.", button: "Test your memory", opens: "memoryBox" }
];

const villages = ["Pulau Berhala", "Kg. Bokara", "Kg. Sungai Lokan"];
const families = [
  { code: "H-0412", name: "Rahman bin Ali", village: "Pulau Berhala" },
  { code: "H-0411", name: "Nurul Huda", village: "Kg. Sungai Lokan" },
  { code: "H-0410", name: "Joseph Gimbang", village: "Kg. Bokara" }
];

const programmes = [
  { name: "Robotics", who: "Ages 3 to 17", how: "Hands-on projects with Arduino, ESP32, sensors and motors" },
  { name: "PictoBlox", who: "8-year-olds", how: "First coding lesson, ending with their own quiz game" },
  { name: "Canva Creators", who: "Upper primary", how: "8 weeks, 90 minutes a week, with a final project" },
  { name: "Coding", who: "Secondary school", how: "Python, C++ and Java basics" },
  { name: "AI for adults", who: "Around 12 learners", how: "Group sessions and one-to-one coaching" }
];

// Memory experiment: the same letters, first mixed together, then in groups
const groups = ["BEM", "AZURE", "UPSI", "CANVA"];

// Oldest first, because the road goes from left to right
const jobs = [
  { year: "2024", title: "Administrative Executive", place: "Henry Butcher Malaysia, contract", text: "Followed up hostel repairs until they were fixed." },
  { year: "2025", title: "Associate Technical Engineer", place: "CTC Global", text: "Managed customers’ Microsoft 365 and cloud accounts." },
  { year: "Jun 2025", title: "Administrative Executive", place: "Grenedge Technology, Ara Damansara", text: "Built the company website and prepared government tenders." },
  { year: "Jan 2026", title: "IT Administrator", place: "QC Group, Ipoh", text: "Supported staff, managed access and wrote the guides. Learned a lot about psychology too." },
  { year: "Now", title: "STEM Educator", place: "Lumina AI International, Ipoh", text: "Teach robotics, coding and AI, and look after the classroom hardware." }
];

const credentials = [
  ["In progress", "Master of Education (Information Technology)", "UPSI"],
  ["2024", "Bachelor of Computer Engineering Technology", "Universiti Kuala Lumpur"],
  ["2024", "Registered Engineering Technologist", "Board of Engineers Malaysia"],
  ["2025", "Azure Fundamentals (AZ-900)", "Microsoft"],
  ["2026", "AI in the Classroom", "Canva Design School"],
  ["2024", "Mandarin Foundation", "Kunkwan Language Centre"]
];

const tools = ["Python", "C++", "PHP", "Laravel", "SQL", "Arduino", "ESP32", "Microsoft 365", "Azure", "WordPress", "Figma", "Canva", "CapCut"];
