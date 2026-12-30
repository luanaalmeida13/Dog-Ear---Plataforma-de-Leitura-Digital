// US056/US057 - resposta do login: o token e quem é o utilizador (o frontend usa o id e o papel para os menus)
export const toSession = (token, id, role, name) => ({
  token,
  id,
  role,
  name
});
