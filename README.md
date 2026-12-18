# Academia Luminar — versão HTML + CSS + JavaScript

Reforço escolar ao domicílio em Luanda. Versão em JavaScript puro do projecto React,
**apenas com dados mock** (guardados no `localStorage`). Sem fetch, sem axios, sem backend.

## Como abrir
Faça duplo clique em `index.html` (ou use a extensão Live Server do VS Code).
Não precisa de instalar nada.

## Ficheiros
| Ficheiro | Função |
|---|---|
| `index.html` | Página única, carrega os scripts |
| `style.css` | Design (azul / dourado) |
| `data.js` | Dados mock: planos, utilizadores, filhos, pedidos, pagamentos |
| `i18n.js` | Traduções PT / EN e formato de valores (Kz) |
| `script.js` | Lógica: store (localStorage), rotas `#/...`, páginas, CRUD, exportações |
| `libs/` | xlsx, jsPDF e autotable (exportar Excel/PDF offline) |

## Contas de teste
| Perfil | Email | Palavra-passe |
|---|---|---|
| Encarregado | parent@luminar.ao | parent123 |
| Professor | tutor@luminar.ao | tutor123 |
| Admin | admin@luminar.ao | admin123 |

## Funcionalidades
- PT / EN, registo, login, recuperar palavra-passe (código demo mostrado no ecrã)
- Encarregado: filhos (CRUD), pedidos de inscrição (CRUD), pagamentos com comprovativo (foto/PDF)
- Admin: aprovar pedidos e atribuir professor, criar professores, validar/rejeitar pagamentos, filtros, exportar Excel e PDF
- Professor: calendário semanal, cancelar/restaurar aula com aviso por WhatsApp, alunos, registo de aulas

## Notas
- Para repor os dados iniciais: apague o localStorage do site (F12 → Application → Local Storage).
- Comprovativos ficam em base64 no localStorage (máx. 1,5 MB cada).
- As fontes vêm do Google Fonts; sem internet usa fontes do sistema.
