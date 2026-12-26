import workbenchImg from '../assets/workbench.jpg';
import codeImg from '../assets/code.jpg';
import circuitImg from '../assets/circuit.jpg';
import setupImg from '../assets/setup.jpg';
import retailImg from '../assets/retail.jpg';

export const PROFILE = {
  name: 'Philip Obuobi Brako',
  shortName: 'Philip Brako',
  role: 'IT Student',
  location: 'Accra, Ghana',
  coords: '5.6037° N, 0.1870° W',
  university: 'Ghana Communication Technology University',
  program: 'BSc Information Technology',
  level: 'Level 200',
  graduation: '2029',
  email: 'philipbrako413@gmail.com',
  phoneDisplay: '0539 008 756',
  phoneHref: 'tel:+233539008756',
};

export const TOOLS = ['Python', 'C++', 'Windows', 'PowerShell', 'VS Code', 'Git Basics'];

/* Workbench carousel: each slide carries its own focal point so the
   crop always keeps the subject, whatever the frame aspect ratio. */
export const CAROUSEL_SLIDES = [
  {
    id: '01',
    title: 'The workbench',
    caption: 'Where most fixes start: a laptop, a desk, and patience.',
    image: workbenchImg,
    alt: 'Laptop workspace on a desk',
    focal: '50% 42%',
  },
  {
    id: '02',
    title: 'Code in progress',
    caption: 'Python and C++ practice in VS Code: logic first, syntax second.',
    image: codeImg,
    alt: 'Code on a monitor',
    focal: '50% 38%',
  },
  {
    id: '03',
    title: 'Inside the machine',
    caption: 'Circuit boards and signals: the hardware side of IT.',
    image: circuitImg,
    alt: 'Circuit board close-up',
    focal: '58% 40%',
  },
  {
    id: '04',
    title: 'Setup & repair',
    caption: 'Fresh Windows installs and software configuration, done properly.',
    image: setupImg,
    alt: 'Laptop being set up on a desk',
    focal: '50% 45%',
  },
];

export const COURSEWORK = [
  {
    id: '01',
    course: 'Programming & Problem Solving',
    title: 'Algorithms & Flowcharts',
    body: 'Breaking problems into IPO charts, interactivity charts, algorithms and flowcharts before writing a line of code.',
    tags: ['IPO Charts', 'Flowcharts', 'Logic'],
    image: codeImg,
    alt: 'Code on a monitor',
    focal: '50% 36%',
  },
  {
    id: '02',
    course: 'Systems Analysis',
    title: 'Retail Store System',
    body: 'A context diagram and Level-0 data flow diagram for a clothing store: mapping who uses the system and where data moves.',
    tags: ['DFD', 'Context Diagram', 'Analysis'],
    image: retailImg,
    alt: 'Inside a clothing retail store',
    focal: '50% 42%',
  },
  {
    id: '03',
    course: 'Data Communication',
    title: 'Digital Encoding & Signals',
    body: 'Group research document on digital encoding and signal conversion: how data actually travels and gets read at the other end.',
    tags: ['Encoding', 'Signals', 'Group Work'],
    image: circuitImg,
    alt: 'Circuit board close-up',
    focal: '58% 40%',
  },
  {
    id: '04',
    course: 'Hands-on Practice',
    title: 'Windows Setup & Repair',
    body: 'Real laptop work outside the classroom: installs, software configuration, and diagnosing everyday faults until the machine runs clean.',
    tags: ['Windows', 'Repair', 'Real Hardware'],
    image: setupImg,
    alt: 'Laptop on a desk being set up',
    focal: '50% 42%',
  },
];

export const SCENARIOS = [
  {
    id: 'slow',
    command: '.\diagnose-slow-laptop.ps1',
    title: 'Laptop is slow',
    outcome: 'Back to a responsive machine without reinstalling anything.',
    steps: [
      'Open Task Manager: check what is eating CPU, memory or disk.',
      'Trim startup programs that run before you even log in.',
      'Clear junk files and check free disk space.',
      'Run a malware scan. Surprises are common here.',
      'Apply pending Windows updates, then restart and re-test.',
    ],
  },
  {
    id: 'wifi',
    command: '.\diagnose-wifi.ps1',
    title: "Wi-Fi won't connect",
    outcome: 'Know whether the fault is the laptop, the router, or the password.',
    steps: [
      'Confirm Airplane mode is off and Wi-Fi is switched on.',
      'Restart both the laptop and the router.',
      'Forget the network, reconnect with the correct password.',
      'Run the Windows troubleshooter; update the adapter driver if needed.',
      'Test on another network to isolate where the fault sits.',
    ],
  },
  {
    id: 'boot',
    command: '.\diagnose-boot.ps1',
    title: "Windows won't start",
    outcome: 'Recover the system: reinstall only as the last resort.',
    steps: [
      'Unplug USB devices and try booting again.',
      'Open recovery options: Startup Repair or Safe Mode.',
      'Check BIOS/UEFI can still see the storage drive.',
      'Back up important files before touching anything else.',
      'Reinstall Windows only when repair options are exhausted.',
    ],
  },
  {
    id: 'crash',
    command: '.\diagnose-crash.ps1',
    title: 'App keeps crashing',
    outcome: 'A cause identified from logs, not guesswork.',
    steps: [
      'Write down the exact error message and when it happens.',
      'Update the app, or reinstall a corrupted install cleanly.',
      'Install pending Windows updates and restart.',
      'Try running as administrator; check compatibility settings.',
      'Read Event Viewer for the real cause before changing more settings.',
    ],
  },
];

export const PRINCIPLES = [
  {
    n: '01',
    title: 'Diagnose before you replace',
    body: 'Half of fixing a computer is proving where the fault actually is. I test first, swap parts last.',
  },
  {
    n: '02',
    title: 'Hands-on beats theory-only',
    body: 'Windows installs and bug fixes on real laptops taught me more than slides alone ever could.',
  },
  {
    n: '03',
    title: 'Leave it documented',
    body: 'A fix nobody can explain is a fix that breaks twice. I note what changed and why.',
  },
  {
    n: '04',
    title: 'Verify, then hand back',
    body: 'Restart it, open the app, test the Wi-Fi yourself. The job ends when it works in front of the user.',
  },
];
