import type {
  ContactLink,
  JourneyEntry,
  Project,
  SkillGroup,
} from '../types/portfolio'

export const profile = {
  name: 'Victor Pedro',
  role: 'Estudante de Ciência da Computação',
  introduction:
    'Estudante de Ciência da Computação com competências em desenvolvimento de software, suporte de TI e ferramentas digitais. Tenho interesse em aplicar tecnologia em soluções práticas e aprender continuamente.',
  interests: [
    'Programação e desenvolvimento de projetos pessoais',
    'Jogos digitais e tecnologia',
    'Aprendizagem de línguas',
    'Comunidades e fóruns de tecnologia',
  ],
}

export const projects: Project[] = [
  {
    name: 'Qualidade do Código',
    summary:
      'Trabalho académico em Python e FastHTML que compara duas implementações de processamento de encomendas e verifica se a refatoração preserva o comportamento.',
    problem:
      'Demonstrar, com execução real e os mesmos dados, que a organização interna do código pode melhorar sem alterar os resultados.',
    features: [
      'Executa as versões original e refatorada com o mesmo pedido.',
      'Compara os valores calculados e o conteúdo das facturas.',
      'Apresenta a comparação do código e os conceitos de qualidade aplicados.',
      'Inclui testes pytest para os cálculos e a interface.',
    ],
    technologies: ['Python 3.12', 'FastHTML', 'HTMX', 'pytest', 'CSS'],
    contribution:
      'O histórico público atribui à conta victordirio vários commits de evolução da aplicação, incluindo a migração de Streamlit para FastHTML e alterações à estrutura, testes e publicação. Também existe um commit de outra conta; a divisão de responsabilidades e o contributo individual no trabalho académico precisam de confirmação.',
    status: 'por-confirmar',
    repositoryUrl: 'https://github.com/victordirio/Qualidade_De_Codigo',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    name: 'Desenvolvimento',
    skills: [
      { name: 'Java', experience: 'familiaridade' },
      { name: 'Python', experience: 'familiaridade' },
      { name: 'JavaScript', experience: 'familiaridade' },
      { name: 'HTML', experience: 'familiaridade' },
      { name: 'CSS', experience: 'familiaridade' },
    ],
  },
  {
    name: 'Bases de dados',
    skills: [
      { name: 'MySQL', experience: 'familiaridade' },
      { name: 'SQLite', experience: 'familiaridade' },
    ],
  },
  {
    name: 'Ferramentas e sistemas',
    skills: [
      { name: 'Git', experience: 'familiaridade' },
      { name: 'Sistemas operativos', experience: 'pratica' },
      { name: 'Microsoft Office', experience: 'pratica' },
      { name: 'Suporte técnico e redes', experience: 'pratica' },
    ],
  },
  {
    name: 'Produto e interface',
    skills: [
      { name: 'UI/UX básico', experience: 'familiaridade' },
    ],
  },
  { name: 'Línguas', skills: [{ name: 'Português', experience: 'pratica' }] },
  {
    name: 'Aprendizagem',
    skills: [{ name: 'Inglês', experience: 'aprendizagem' }],
  },
]

export const experience: JourneyEntry[] = [
  {
    title: 'Programador de Software e Técnico de Suporte Informático',
    organisation: 'Freelancer',
    period: '02/2020 – 10/2024',
    description:
      'Desenvolvimento e manutenção de software e aplicações; suporte técnico e resolução de problemas; instalação e configuração de sistemas e equipamentos; assistência a utilizadores e manutenção de redes e bases de dados.',
  },
]

export const education: JourneyEntry[] = [
  {
    title: 'Licenciatura em Ciência da Computação',
    organisation: 'Instituto Metropolitano de Angola (Imetro)',
    period: '09/2024 – Atual',
    description:
      'Frequência atual. Formação em programação e desenvolvimento de software, bases de dados, redes, sistemas informáticos, análise de sistemas e resolução de problemas computacionais.',
  },
  {
    title: 'Ensino Médio',
    organisation:
      'Instituto Médio Politécnico Pedro Pitágoras De Samos',
    period: '02/2019 – 09/2024',
    description: 'Conclusão do ensino médio.',
  },
]

export const contactLinks: ContactLink[] = [
  {
    label: 'Email',
    href: 'mailto:victordiriocalungapedro@gmail.com',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/victordirio',
    external: true,
  },
  {
    label: 'Telefone',
    href: 'tel:+244936496117',
  },
]

export const pendingContent = {
  projects:
    'Os restantes projectos e os contributos individuais serão apresentados depois de cada informação ser confirmada.',
  skills:
    'As tecnologias e os respectivos níveis de experiência serão adicionados após validação.',
  profile:
    'Estudante de Ciência da Computação com experiência em desenvolvimento de software e suporte técnico.',
  experience:
    'Experiência profissional confirmada no currículo fornecido.',
  education:
    'Formação académica confirmada no currículo fornecido.',
  email: '',
  linkedin: 'Perfil LinkedIn ainda por confirmar.',
}
