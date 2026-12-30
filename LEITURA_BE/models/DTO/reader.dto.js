export const toReader = (r) => ({
  id: String(r._id),
  name: r.name,
  email: r.email,
  birthDate: r.birthDate.toISOString().slice(0, 10),     // só a data: AAAA-MM-DD
  registrationDate: r.registrationDate
});
