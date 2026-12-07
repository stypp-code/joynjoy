// Careers: the open positions listed on joynjoyy.com (crawled 20 Nov 2026), grouped by department.
// The site gives each role's title, location and "Full-time · Salary: competitive, based on experience".
// The one-line summaries say what each role does; the live site had no real descriptions.

export type Job = { title: string; location: string; summary: string };
export type JobTeam = { team: string; jobs: Job[] };

export const jobTerms = "Full-time · Salary: competitive, based on experience";
export const careersEmail = "joynjoyy2024@gmail.com";

export const careersIntro =
  "We, at Joy n Joyy Waterpark, focus on providing you with a career that offers challenges and growth. We encourage innovative ideas and thoughts that lead to success and emerging opportunities.";

export const jobTeams: JobTeam[] = [
  {
    team: "Management",
    jobs: [
      { title: "General Manager", location: "Siddapur / Honnavar, North-Kanara", summary: "Leads day-to-day park operations and the teams that run them." },
      { title: "Water Park Manager", location: "Honnavar, N.K", summary: "Runs the water park floor: rides, lifeguards, guest flow and safety." },
    ],
  },
  {
    team: "Human Resources",
    jobs: [{ title: "HR Manager", location: "Siddapura, North-Kanara", summary: "Hiring, training and staff welfare for the park team." }],
  },
  {
    team: "Sales & Business Development",
    jobs: [
      { title: "Sales Head", location: "Honnavar, North-Kanara", summary: "Leads ticket, package and group sales." },
      { title: "Sales Manager", location: "Honnavar, N.K", summary: "Manages sales targets and the field sales team." },
      { title: "Senior Executive – Business Development", location: "Honnavar, North-Kanara", summary: "Builds partnerships with schools, companies, resorts and tour operators." },
      { title: "Executive – Sales (Outstation)", location: "Siddapura, N.K", summary: "Sells group visits and packages outside the district." },
      { title: "Executive – Sales (District Level)", location: "Honnavar, N.K", summary: "Sells group visits and packages across the district." },
    ],
  },
  {
    team: "Food & Beverages",
    jobs: [
      { title: "Head – Food and Beverages", location: "Honnavar, N.K", summary: "Runs the park's restaurants and food counters." },
      { title: "Chef – Non-Veg Section", location: "Honnavar, N.K", summary: "Cooks for and leads the non-veg kitchen." },
      { title: "Assistant Chef – Non-Veg Section", location: "Honnavar, N.K", summary: "Supports the non-veg chef with prep and service." },
      { title: "Chef – Veg Section", location: "Honnavar, N.K", summary: "Cooks for and leads the pure-veg kitchen." },
      { title: "Assistant Chef – Veg Section", location: "Honnavar, N.K", summary: "Supports the veg chef with prep and service." },
      { title: "Executive – Billing Counter (Park Entry)", location: "Honnavar, N.K", summary: "Sells and checks tickets at the park entrance." },
      { title: "Executive – Billing Counter (Restaurant)", location: "Honnavar, N.K", summary: "Handles billing at the restaurant counter." },
      { title: "Billing Counter (Retail)", location: "Honnavar, N.K", summary: "Handles billing at the park shop." },
    ],
  },
  {
    team: "Finance & Accounting",
    jobs: [
      { title: "Manager – Accounts", location: "Honnavar, N.K", summary: "Runs accounts, payments and reporting." },
      { title: "Accountant", location: "Siddapura, N.K", summary: "Keeps the books and the daily accounts." },
    ],
  },
  {
    team: "Lifeguards & Security",
    jobs: [
      { title: "Lifeguard", location: "Honnavar, N.K", summary: "Watches over the pools and water rides and helps guests in the water." },
      { title: "Security Manager", location: "Honnavar, N.K", summary: "Leads the security checks at the gate and safety across the park." },
    ],
  },
  {
    team: "Technical",
    jobs: [
      { title: "Head of Maintenance Division", location: "Honnavar, North Kanara, KA", summary: "Leads the upkeep of rides, pumps, power and buildings." },
      { title: "Electrician", location: "Honnavar, N.K", summary: "Keeps the park's power and electrical systems running." },
      { title: "Electronics Technician", location: "Honnavar, N.K", summary: "Maintains ride controls and electronic systems." },
      { title: "Plumbing Technician", location: "Honnavar, N.K", summary: "Maintains the pipes, pumps and water lines." },
    ],
  },
];

export const jobCount = jobTeams.reduce((n, t) => n + t.jobs.length, 0);
