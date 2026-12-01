/**
 * Sovelluksen alkutiedot.
 * Sisältää demossa käytettävät käyttäjät, työntekijät,
 * työvuorot ja poikkeamat.
 *
 * Kaikki tiedot ovat kuvitteellisia esimerkkitietoja.
 * Niitä käytetään, kun sovelluksessa ei ole vielä selaimeen
 * tallennettuja tietoja.
 */

// Demokäyttäjät ja heidän kirjautumistietonsa.
// Käyttäjärooli määrittää, näkeekö käyttäjä työntekijän vai esihenkilön näkymän.

export const initialUsers = [
  {
    id: 1,
    username: "esimies",
    password: "demo123",
    name: "Laura Niemi",
    role: "manager",
    employeeId: null,
  },
  {
    id: 2,
    username: "anna",
    password: "demo123",
    name: "Anna Virtanen",
    role: "employee",
    employeeId: 1,
  },
  {
    id: 3,
    username: "mikko",
    password: "demo123",
    name: "Mikko Laine",
    role: "employee",
    employeeId: 2,
  },
  {
    id: 4,
    username: "lauri",
    password: "demo123",
    name: "Lauri Niemi",
    role: "employee",
    employeeId: 5,
  },
];

// Demon työntekijätiedot.
// Työntekijän id yhdistää käyttäjän hänelle kuuluviin työvuoroihin.

export const initialEmployees = [
  {
    id: 1,
    name: "Anna Virtanen",
    role: "Siivooja",
    phone: "040 123 4567",
  },
  {
    id: 2,
    name: "Mikko Laine",
    role: "Siivooja",
    phone: "040 234 5678",
  },
  {
    id: 3,
    name: "Laura Niemi",
    role: "Tiiminvetäjä",
    phone: "040 345 6789",
  },
  {
    id: 4,
    name: "Jesse Korhonen",
    role: "Siivooja",
    phone: "040 456 7890",
  },
  {
    id: 5,
    name: "Lauri Niemi",
    role: "Siivooja",
    phone: "040 567 8901",
  },
  {
    id: 6,
    name: "Jenna Korhonen",
    role: "Siivooja",
    phone: "040 678 9012",
  },
];

// Esimerkkityövuorot eri työkohteissa.
// employeeId kertoo, kenelle vuoro on varattu.
// Arvo null tarkoittaa, että työvuoro on vapaana varattavaksi.

export const initialShifts = [
  {
    id: 1,
    employeeId: 1,
    location: "Kauppakeskus Jumbo",
    date: "2026-11-30",
    startTime: "08:00",
    endTime: "14:00",
    status: "planned",
  },
  {
    id: 2,
    employeeId: 2,
    location: "Toimisto Helsinki",
    date: "2026-11-30",
    startTime: "09:00",
    endTime: "15:00",
    status: "planned",
  },
  {
    id: 3,
    employeeId: 3,
    location: "Adidas Outlet Tammisto",
    date: "2026-11-30",
    startTime: "10:00",
    endTime: "16:00",
    status: "planned",
  },
  {
    id: 4,
    employeeId: 4,
    location: "Vip Office Oy",
    date: "2026-11-30",
    startTime: "06:00",
    endTime: "12:00",
    status: "planned",
  },
  {
    id: 5,
    employeeId: 5,
    location: "Kotova Pääkonttori",
    date: "2026-11-30",
    startTime: "12:00",
    endTime: "20:00",
    status: "planned",
  },

   // Vapaat työvuorot, jotka työntekijät voivat varata itselleen.
  {
    id: 7,
    employeeId: null,
    location: "Kauppakeskus Jumbo",
    date: "2026-12-01",
    startTime: "08:00",
    endTime: "14:00",
    status: "available",
  },
  {
    id: 8,
    employeeId: null,
    location: "Toimisto Helsinki",
    date: "2026-12-01",
    startTime: "09:00",
    endTime: "15:00",
    status: "available",
  },
  {
    id: 9,
    employeeId: null,
    location: "Hotelli Vantaa",
    date: "2026-12-01",
    startTime: "07:00",
    endTime: "13:00",
    status: "available",
  },
];

// Aluksi poikkeamailmoituksia ei ole.
// Työntekijöiden tekemät ilmoitukset lisätään tähän listaan sovelluksen käytön aikana.
export const initialExceptions = [];