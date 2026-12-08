export type CoordinatorGroup = { staff: string[]; students: string[] }

export type EventItem = {
  slug: string
  title: string
  accent: 'coral' | 'teal' | 'purple' | 'amber'
  icon: string
  visualLabel: string
  intro: string
  coordinators: CoordinatorGroup
}

// Names and event assignments are transcribed from the supplied coordinator sheet.
// Event rules, format, eligibility and judging details are intentionally not inferred.
export const events: EventItem[] = [
  {
    slug: 'paper-presentation', title: 'Paper Presentation', accent: 'coral', icon: '01', visualLabel: 'IDEAS / RESEARCH',
    intro: 'Official event information for Paper Presentation will be published here once confirmed by the organisers.',
    coordinators: {
      staff: ['Dr. P. Ananthi', 'Ms. S. Varshini', 'Ms. B. Sathapriya', 'Dr. S. Devi'],
      students: ['Subaharini C. S. — III M.Sc', 'Vidhyakar S. — III M.Sc', 'Varuni K. — II M.Sc', 'Vedaviyas M. — I M.Sc']
    }
  },
  {
    slug: 'project-presentation', title: 'Project Presentation', accent: 'teal', icon: '02', visualLabel: 'IDEAS / PROJECTS',
    intro: 'Official event information for Project Presentation will be published here once confirmed by the organisers.',
    coordinators: {
      staff: ['Ms. K. Karthika', 'Mr. N. Vidhya', 'Mr. C. Rukmanikhandhan', 'Mr. K. RishiKumar'],
      students: ['Nivetha S. — III M.Sc', 'Kavindra N. — III M.Sc', 'Rithanaya P. — II M.Sc', 'Naveen V. — I M.Sc']
    }
  },
  {
    slug: 'ui-ux', title: 'UI/UX', accent: 'purple', icon: '03', visualLabel: 'DESIGN / EXPERIENCE',
    intro: 'Official event information for UI/UX will be published here once confirmed by the organisers.',
    coordinators: {
      staff: ['Mr. A. Vijay'],
      students: ['Rohit B. — III M.Sc', 'Shree Dharshan S. — III M.Sc', 'Janasruthi G. — II M.Sc', 'Santhosh T. — I M.Sc']
    }
  },
  {
    slug: 'tech-riddle', title: 'Tech Riddle', accent: 'amber', icon: '04', visualLabel: 'LOGIC / THINKING',
    intro: 'Official event information for Tech Riddle will be published here once confirmed by the organisers.',
    coordinators: {
      staff: ['Mr. A. Sridhar'],
      students: ['Dineesh M. — III M.Sc', 'Sujithaa A. — III M.Sc', 'Illango G. — II M.Sc', 'Kanishka C. — I M.Sc']
    }
  },
  {
    slug: 'treasure-hunt', title: 'Treasure Hunt', accent: 'teal', icon: '05', visualLabel: 'DISCOVERY / EXPLORE',
    intro: 'Official event information for Treasure Hunt will be published here once confirmed by the organisers.',
    coordinators: {
      staff: ['Ms. Malathi Eswaran'],
      students: ['Gopigaa S. V. — III M.Sc', 'Karsuvathini S. — III M.Sc', 'Kanishkumar M. — II M.Sc', 'Deepan S. — I M.Sc']
    }
  },
  {
    slug: 'bgm-puzzle', title: 'BGM Puzzle', accent: 'coral', icon: '06', visualLabel: 'SOUND / LISTEN',
    intro: 'Official event information for BGM Puzzle will be published here once confirmed by the organisers.',
    coordinators: {
      staff: ['Dr. C. JamunaDevi'],
      students: ['Dineshwaran S. — III M.Sc', 'Dharanidharan M. — III M.Sc', 'Subhanithi M. — III M.Sc', 'Keerthana G. — II M.Sc', 'Priyaswara — I M.Sc']
    }
  },
  {
    slug: 'fables-to-facts', title: 'Fables to Facts', accent: 'purple', icon: '07', visualLabel: 'STORIES / KNOWLEDGE',
    intro: 'Official event information for Fables to Facts will be published here once confirmed by the organisers.',
    coordinators: {
      staff: ['Dr. S. Deepa'],
      students: ['Goutham T. S. — III M.Sc', 'Gopika P. — III M.Sc', 'Sahana M. — II M.Sc', 'Rakshana S. — I M.Sc']
    }
  }
]

export const responsibilities = [
  { title: 'Media Cell', staff: ['Ms. S. Varshini'], students: ['Guhan S. — III M.Sc', 'Vimal P. — III M.Sc', 'Sanjai S. — II M.Sc', 'Vishnu Sanjai G. — II M.Sc'] },
  { title: 'Certificate Distribution', staff: ['Dr. M. Arumugam'], students: ['Madhoodholika V. — III M.Sc', 'Sakthisundaram S. — III M.Sc'] },
  { title: 'Student Mobilization', staff: ['All Class Advisors'], students: [] }
]
