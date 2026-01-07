# To-Do List App 📝

Uma aplicação de lista de tarefas (To-Do List) moderna e responsiva, construída com React, TypeScript e Tailwind CSS. Permite aos usuários gerenciar suas tarefas diárias de forma eficiente, com uma interface limpa e funcionalidades intuitivas.

## 🎬 Demonstração

Abaixo, uma breve demonstração do layout e das funcionalidades da aplicação.

![Demonstração da Aplicação](public/images/animação.gif)
<!--
INSTRUÇÕES:
1. Grave um vídeo ou GIF da sua aplicação em funcionamento.
2. Faça o upload do arquivo para a raiz do seu projeto ou para um serviço de hospedagem de imagens/vídeos.
3. Substitua o 'placeholder-video.gif' abaixo pelo caminho para o seu arquivo.
-->

![Demonstração da Aplicação](public/images/animacao.gif)

---

## ✨ Funcionalidades Principais

- **Adicionar Tarefas**: Campo de input para criar novas tarefas.
- **Marcar como Concluída**: Clique para riscar uma tarefa da lista e alterar sua opacidade.
- **Alternar Tema**: Botão para alternar entre os modos claro (light) e escuro (dark).
- **Filtragem de Tarefas**: Visualize todas as tarefas, apenas as ativas ou as completas.
- **Limpar Tarefas Concluídas**: Remova todas as tarefas já finalizadas com um único clique.
- **Contador de Itens**: Exibe o número total de tarefas pendentes.
- **Design Responsivo**: Interface adaptável para desktops e dispositivos móveis.

---

## 🚀 Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando as seguintes tecnologias:

- **[React](https://react.dev/)**: Biblioteca JavaScript para construir interfaces de usuário.
- **[TypeScript](https://www.typescriptlang.org/)**: Superset do JavaScript que adiciona tipagem estática.
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS utility-first para estilização rápida e customizável.
- **[Vite](https://vitejs.dev/)**: Ferramenta de build moderna que oferece uma experiência de desenvolvimento mais rápida.

---

## ⚙️ Como Executar o Projeto

Siga os passos abaixo para configurar e executar o projeto em seu ambiente local.

### Pré-requisitos

Antes de começar, você vai precisar ter as seguintes ferramentas instaladas em sua máquina:
- [Node.js](https://nodejs.org/en/)
- [Git](https://git-scm.com/) (Opcional, para clonar o repositório)

### Instalação e Execução

1. **Clone o repositório** (ou baixe os arquivos):
   ```bash
   git clone https://github.com/seu-usuario/todolist-app.git
   ```

2. **Navegue até o diretório do projeto**:
   ```bash
   cd todolist-app
   ```

3. **Instale as dependências**:
   ```bash
   npm install
   ```

4. **Execute a aplicação**:
   ```bash
   npm run dev
   ```

5. Abra seu navegador e acesse `http://localhost:5173` (a porta pode variar) para ver a aplicação em funcionamento.

---

## 📂 Estrutura de Arquivos

A estrutura de arquivos do projeto está organizada da seguinte forma:

```
todolist-app/
├── public/
│   └── images/      # Ícones e imagens estáticas
├── src/
│   ├── components/  # Componentes React reutilizáveis
│   │   ├── TodoForm/
│   │   └── TodoList/
│   ├── contexts/    # Contextos React (Tema, etc.)
│   │   ├── ThemeContext.tsx
│   │   └── theme.ts
│   ├── hooks/       # Hooks customizados
│   │   └── useTodo.ts
│   ├── App.tsx      # Componente principal da aplicação
│   └── main.tsx     # Ponto de entrada da aplicação
└── ...
```

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

---

Feito com ❤️ por Carla!