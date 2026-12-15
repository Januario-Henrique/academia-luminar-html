const WHATSAPP = "244926396818";
const WHATSAPP_LABEL = "926 39 68 18";
const DAYS = ["mon", "tue", "wed", "thu", "fri", "sat"];
const TIMES = ["14:00", "15:30", "17:00"];

// Plans from the flyers. minSubjects: 0 = all subjects included.
const PLANS = [
  { id: "primary", monthly: 40000, enrollment: 5000, subjects: [], minSubjects: 0, color: "green" },
  { id: "secondary", monthly: 50000, enrollment: 5000, subjects: ["math", "physics", "chemistry", "portuguese", "english"], minSubjects: 3, color: "navy" },
  { id: "english", monthly: 45000, enrollment: 5000, subjects: [], minSubjects: 0, color: "gold" },
  { id: "french", monthly: 45000, enrollment: 5000, subjects: [], minSubjects: 0, color: "navy" },
];

const SEED = {
  users: [
    { id: "u1", role: "admin", name: "Luminar Admin", email: "admin@luminar.ao", password: "admin123", phone: "", active: true },
    { id: "u2", role: "tutor", name: "Ana Costa", email: "tutor@luminar.ao", password: "tutor123", phone: "923111111", plans: ["primary", "secondary", "english", "french"], active: true },
    { id: "u3", role: "parent", name: "Maria Silva", email: "parent@luminar.ao", password: "parent123", phone: "923000000", active: true },
  ],
  children: [{ id: "c1", parentId: "u3", name: "Pedro Silva", age: 9, year: "4" }],
  requests: [],
  payments: [],
  sessions: [],
};
