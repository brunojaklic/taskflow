export const MOCK_USERS = {
  Admin: {
    id: 'usr-1',
    name: 'Marko Novak',
    email: 'marko.novak@tvrtka.hr',
    role: 'Admin',
    roleLabel: 'Voditelj projekta',
    initials: 'MN',
  },
  Member: {
    id: 'usr-2',
    name: 'Luka Babić',
    email: 'luka.babic@tvrtka.hr',
    role: 'Member',
    roleLabel: 'Član tima (Frontend)',
    initials: 'LB',
  },
};

export const TEAM_MEMBERS = [
  'Ivan Horvat',
  'Ana Marić',
  'Luka Babić',
  'Petra Kovačić',
  'Marko Novak',
];

export const STATUS_CONFIG = {
  todo: {
    key: 'todo',
    label: 'To Do',
    sublabel: 'Za napraviti',
    nextStatus: 'in_progress',
    nextButtonLabel: 'Započni rad',
    badgeClass: 'bg-secondary',
  },
  in_progress: {
    key: 'in_progress',
    label: 'In Progress',
    sublabel: 'U tijeku',
    nextStatus: 'done',
    nextButtonLabel: 'Označi završeno',
    badgeClass: 'bg-warning text-dark',
  },
  done: {
    key: 'done',
    label: 'Done',
    sublabel: 'Završeno',
    nextStatus: 'todo',
    nextButtonLabel: 'Vrati u To Do',
    badgeClass: 'bg-success',
  },
};

export const PRIORITY_CONFIG = {
  high: {
    label: 'Visok',
    badgeClass: 'bg-danger',
  },
  medium: {
    label: 'Srednji',
    badgeClass: 'bg-warning text-dark',
  },
  low: {
    label: 'Nizak',
    badgeClass: 'bg-success',
  },
};

export const INITIAL_TASKS = [
  {
    id: 101,
    title: 'Implementacija JWT autentifikacije',
    description:
      'Konfigurirati generiranje i validaciju pristupnih (access) i refresh tokena na backend API-ju uz zaštitu ruta.',
    status: 'todo',
    priority: 'high',
    assignee: 'Ivan Horvat',
    deadline: '2026-11-28',
  },
  {
    id: 102,
    title: 'Optimizacija SQL upita za izvještaje',
    description:
      'Dodati kompozitne indekse na tablicu aktivnosti kako bi se ubrzalo dohvaćanje povijesti promjena po projektu.',
    status: 'todo',
    priority: 'medium',
    assignee: 'Petra Kovačić',
    deadline: '2026-12-02',
  },
  {
    id: 103,
    title: 'Izrada REST API krajnje točke za komentare',
    description:
      'Implementirati CRUD rute za dodavanje i pregled komentara unutar pojedinog zadatka uz validaciju ulaznih podataka.',
    status: 'todo',
    priority: 'low',
    assignee: 'Ivan Horvat',
    deadline: '2026-12-06',
  },
  {
    id: 104,
    title: 'Dizajn relacijske sheme baze podataka',
    description:
      'Modeliranje tablica za korisnike, uloge, projekte, zadatke i evidenciju aktivnosti u PostgreSQL sustavu.',
    status: 'in_progress',
    priority: 'high',
    assignee: 'Ana Marić',
    deadline: '2026-11-25',
  },
  {
    id: 105,
    title: 'Responzivno React sučelje i Bootstrap 5 (KV2)',
    description:
      'Izrada komponenti Kanban ploče, filtriranja uživo, modalnog prozora i lokalne evidencije aktivnosti u memoriji.',
    status: 'in_progress',
    priority: 'high',
    assignee: 'Luka Babić',
    deadline: '2026-11-24',
  },
  {
    id: 106,
    title: 'Konfiguracija Docker kontejnera za razvoj',
    description:
      'Pripremiti Dockerfile i docker-compose.yml datoteke za lokalno pokretanje baze podataka i budućeg backend servisa.',
    status: 'in_progress',
    priority: 'medium',
    assignee: 'Petra Kovačić',
    deadline: '2026-11-30',
  },
  {
    id: 107,
    title: 'Izrada semantičke HTML5 arhitekture (KV1)',
    description:
      'Kreirani svi temeljni dokumenti aplikacije uz poštivanje W3C standarda i WAI-ARIA smjernica pristupačnosti.',
    status: 'done',
    priority: 'high',
    assignee: 'Luka Babić',
    deadline: '2026-11-10',
  },
  {
    id: 108,
    title: 'Inicijalizacija Git repozitorija i pravila grananja',
    description:
      'Postavljena struktura grana (main, develop, feature) te definirana pravila za pregled koda prije spajanja.',
    status: 'done',
    priority: 'medium',
    assignee: 'Ivan Horvat',
    deadline: '2026-11-08',
  },
];

export const INITIAL_ACTIVITY_LOGS = [
  {
    id: '#ACT-405',
    timestamp: '12.11.2026. 14:30',
    user: 'Luka Babić',
    role: 'Member',
    actionType: 'status',
    action: 'Promjena stupca',
    taskTitle: 'Izrada semantičke HTML5 arhitekture (KV1)',
    newStatus: 'Done',
  },
  {
    id: '#ACT-404',
    timestamp: '12.11.2026. 11:15',
    user: 'Ana Marić',
    role: 'Member',
    actionType: 'status',
    action: 'Preuzimanje zadatka',
    taskTitle: 'Dizajn relacijske sheme baze podataka',
    newStatus: 'In Progress',
  },
  {
    id: '#ACT-403',
    timestamp: '11.11.2026. 16:40',
    user: 'Marko Novak',
    role: 'Admin',
    actionType: 'create',
    action: 'Kreiranje zadatka',
    taskTitle: 'Implementacija JWT autentifikacije',
    newStatus: 'To Do',
  },
  {
    id: '#ACT-402',
    timestamp: '11.11.2026. 09:20',
    user: 'Petra Kovačić',
    role: 'Member',
    actionType: 'edit',
    action: 'Izmjena roka izvršenja',
    taskTitle: 'Optimizacija SQL upita za izvještaje',
    newStatus: 'To Do',
  },
  {
    id: '#ACT-401',
    timestamp: '08.11.2026. 17:05',
    user: 'Ivan Horvat',
    role: 'Member',
    actionType: 'status',
    action: 'Zatvaranje zadatka',
    taskTitle: 'Inicijalizacija Git repozitorija i pravila grananja',
    newStatus: 'Done',
  },
];