export interface Project {
  id: number;
  title: string;
  description: string;
  description_en: string;
  technologies: string[];
  imageUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "AnimalPedia",
    description: "Интерактивное веб-приложение о различных животных, разработанное с использованием HTML, CSS, JavaScript и React. Реализованы функции поиска, фильтрации и навигации для улучшения пользовательского опыта. В процессе разработки я научился эффективно структурировать данные, создавать отзывчивые интерфейсы и интегрировать внешние API. Также углубил свои знания в области управления состоянием приложения и оптимизации производительности React-компонентов.",
    description_en: "Built an interactive web app about different animals using HTML, CSS, JavaScript, and React. Added search, filter, and navigation features for a better user experience. During development, I learned how to effectively structure data, create responsive interfaces, and integrate external APIs. I also deepened my knowledge of application state management and React component performance optimization.",
    technologies: ["React", "Firebase"],
    imageUrl: "https://img.freepik.com/free-photo/mountains-lake_1398-1150.jpg?semt=ais_incoming&w=740&q=80"
  },
  {
    id: 2,
    title: "ChineseFood",
    description: "Веб-приложение для просмотра и заказа китайской еды онлайн, разработанное с использованием HTML, CSS, JavaScript и React. Реализованы списки продуктов, поиск и простая функциональность корзины. В ходе создания проекта я освоил работу с формами, валидацией пользовательского ввода и управлением состоянием заказов. Также получил ценный опыт в создании интуитивно понятных пользовательских интерфейсов и интеграции с внешними API для получения данных о продуктах.",
    description_en: "Developed a web app for browsing and buying Chinese food online, built with HTML, CSS, JavaScript, and React, implementing product listings, search, and a simple cart functionality. During the creation of this project, I mastered working with forms, user input validation, and order state management. I also gained valuable experience in creating intuitive user interfaces and integrating with external APIs to fetch product data.",
    technologies: ["React", "API"],
    imageUrl: "https://thecity.m24.ru/b/d/SYketSivcYA5JPjObLLBFlFNHBpuaXnwmJxNbycGshjv55OD3HWFWh2pL8EsPwl5DpSHzm95vRzNbdeHauL5EWcJ5w9e=FJjZ7sRL88uu4y6fyDPT_w.jpg"
  },
  {
    id: 3,
    title: "Personal Portfolio",
    description: "Этот сайт",
    description_en: "This website",
    technologies: ["React", "Redux"],
    imageUrl: "https://t1.unipage.net/src/okgcf8.png"
  }
];

export default projects;