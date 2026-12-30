// US056/US057 - sessão do utilizador autenticado (resposta do login da LEITURA_BE, POST /api/auth/login)
// role: Administrator ou Reader; id: id do leitor (ou "admin")
export interface Session {
    token: string;
    id: string;
    role: string;
    name: string;
}
