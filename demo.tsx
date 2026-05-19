import React from 'react'
import ReactDOM from 'react-dom/client'
import { YagarNewsFeed } from './src/components/YagarNewsFeed'
import './src/index.css'
import { Article } from './src/types'

const mockArticles: Article[] = [
  // Economia
  {
    id: 'eco-1',
    title: 'Copom reduz taxa Selic para impulsionar crescimento econômico',
    category: 'Economia',
    summary: 'O Comitê de Política Monetária (Copom) anunciou uma redução na taxa básica de juros (Selic), em linha com as expectativas de analistas de mercado. A decisão foi justificada pela desaceleração gradual da inflação e pela necessidade de estimular o crédito e o consumo no país.\n\nPrincipais pontos da decisão:\n1. Impacto no Crédito: Com a queda da Selic, a expectativa é que taxas de financiamento residencial, automobilístico e comercial fiquem mais acessíveis no médio prazo.\n2. Reação do Mercado: A Bolsa de Valores operou em alta logo após o anúncio, enquanto o dólar registrou uma leve queda frente ao real.\n3. Prospecção para Investimentos: Rendas fixas perdem um pouco da rentabilidade, incentivando investidores a buscarem opções de renda variável ou fundos imobiliários.',
    fullArticleUrl: 'https://g1.globo.com/economia/',
    publishedAt: new Date(new Date().setHours(6, 0, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'eco-2',
    title: 'Inflação global dá sinais de desaceleração nas principais potências econômicas',
    category: 'Economia',
    summary: 'Dados divulgados recentemente pelos bancos centrais dos Estados Unidos e da Zona do Euro indicam que as medidas drásticas de aperto monetário começaram a surtir efeito. A inflação anualizada registrou a terceira queda consecutiva nos EUA.\n\nA desaceleração alivia a pressão sobre os custos de frete internacional e commodities de importação, o que deve estabilizar os preços de produtos eletrônicos e insumos industriais importados no mercado nacional nos próximos trimestres.',
    fullArticleUrl: 'https://g1.globo.com/economia/',
    publishedAt: new Date(new Date().setHours(15, 0, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'eco-3',
    title: 'Bolsas asiáticas fecham em alta recorde após anúncio de estímulos na China',
    category: 'Economia',
    summary: 'Os principais índices de ações da Ásia registraram ganhos expressivos após o governo chinês anunciar um pacote agressivo de estímulo financeiro voltado para o setor imobiliário e facilitação de crédito para a indústria de alta tecnologia.\n\nO anúncio reaqueceu o otimismo dos investidores globais sobre a demanda de minério de ferro e outras commodities industriais exportadas por países latino-americanos.',
    fullArticleUrl: 'https://g1.globo.com/economia/',
    publishedAt: new Date(new Date().setHours(9, 30, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=600'
  },

  // Política
  {
    id: 'pol-1',
    title: 'Reforma Tributária é votada e avança com novas diretrizes para o setor de serviços',
    category: 'Política',
    summary: 'A Câmara dos Deputados aprovou em segundo turno o texto-base da regulamentação da Reforma Tributária. A sessão, que durou mais de dez horas, foi marcada por debates intensos acerca das alíquotas de transição e isenções fiscais.\n\nO novo sistema unifica impostos federais e municipais sob a sigla do IVA (Imposto sobre Valor Agregado). Setores como saúde, educação e transporte público conseguiram regimes tributários diferenciados com descontos de até 60% na alíquota padrão, gerando polêmica entre parlamentares da oposição que defendiam uma simplificação irrestrita.',
    fullArticleUrl: 'https://www.congressonacional.leg.br/',
    publishedAt: new Date(new Date().setHours(6, 15, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pol-2',
    title: 'Cúpula do G20 debate compromissos globais de transição energética',
    category: 'Política',
    summary: 'Líderes das maiores economias do mundo iniciaram os painéis de debate da cúpula do G20. O tema central deste ano é a aceleração dos investimentos públicos para zerar a emissão líquida de carbono em infraestruturas industriais.\n\nPaíses em desenvolvimento pressionam as nações mais ricas pelo cumprimento dos fundos de compensação climática bilionários que haviam sido prometidos em acordos anteriores para viabilizar a transição para fontes eólica e solar.',
    fullArticleUrl: 'https://www.gov.br/',
    publishedAt: new Date(new Date().setHours(11, 45, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'pol-3',
    title: 'Novas diretrizes de segurança digital são propostas para órgãos federais',
    category: 'Política',
    summary: 'O Ministério da Gestão e Inovação apresentou o plano nacional de defesa cibernética para as bases de dados federais. O objetivo é proteger os cadastros e dados pessoais de cidadãos contra ataques hacker cada vez mais sofisticados.\n\nA proposta prevê a obrigatoriedade de criptografia de ponta a ponta e a criação de auditorias periódicas em todos os portais e sistemas públicos federais que tenham acesso a informações sensíveis.',
    fullArticleUrl: 'https://www.gov.br/',
    publishedAt: new Date(new Date().setHours(14, 0, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?auto=format&fit=crop&q=80&w=600'
  },

  // Tecnologia
  {
    id: 'tec-1',
    title: 'Modelos de inteligência artificial de última geração apresentam saltos em raciocínio lógico',
    category: 'Tecnologia',
    summary: 'Os principais laboratórios de desenvolvimento em IA anunciaram novos modelos de processamento de linguagem natural que apresentam melhorias drásticas na resolução de problemas matemáticos complexos e programação de softwares.\n\nA nova arquitetura utiliza técnicas avançadas de "árvore de pensamento" (Tree-of-Thought) que permite ao sistema realizar verificações internas de seus próprios erros antes de exibir a resposta final ao usuário, aproximando o comportamento da IA ao raciocínio lógico analítico de cientistas humanos.',
    fullArticleUrl: 'https://techcrunch.com/',
    publishedAt: new Date(new Date().setHours(7, 30, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tec-2',
    title: 'Cientistas alcançam marco histórico em processamento com computadores quânticos',
    category: 'Tecnologia',
    summary: 'Um laboratório de física aplicada na Califórnia anunciou que um processador quântico de 120 qubits conseguiu resolver em minutos uma equação matemática que levaria mais de 10 mil anos em supercomputadores tradicionais.\n\nEmbora o uso comercial de computadores quânticos ainda esteja distante devido à necessidade de refrigeração a temperaturas próximas do zero absoluto, a descoberta redefine os limites futuros da segurança de dados e da simulação molecular para fabricação de novos remédios.',
    fullArticleUrl: 'https://techcrunch.com/',
    publishedAt: new Date(new Date().setHours(10, 0, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'tec-3',
    title: 'Nova geração de baterias de estado sólido promete dobrar autonomia de eletrônicos',
    category: 'Tecnologia',
    summary: 'Empresas do setor de eletroeletrônicos e montadoras de veículos apresentaram os primeiros protótipos funcionais de baterias de estado sólido prontas para produção em escala comercial.\n\nA inovação substitui o eletrólito líquido tradicional por um componente cerâmico sólido, reduzindo o risco de superaquecimento a zero e aumentando a densidade de energia de smartphones, laptops e veículos elétricos em até 100%.',
    fullArticleUrl: 'https://techcrunch.com/',
    publishedAt: new Date(new Date().setHours(15, 20, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1548345680-f5475ea5df84?auto=format&fit=crop&q=80&w=600'
  },

  // Esportes
  {
    id: 'esp-1',
    title: 'Liga dos Campeões: Quartas de final pegam fogo com confrontos equilibrados',
    category: 'Esportes',
    summary: 'O sorteio oficial definiu os caminhos para o principal título de clubes da Europa. O destaque fica para o confronto histórico entre os dois maiores favoritos da temporada logo no primeiro chaveamento.\n\nAnalistas de futebol esportivo apontam que a preparação física e o retorno de craques que estavam lesionados serão determinantes para ditar quem passa para a semifinal, com expectativa de estádios lotados e recorde de transmissão televisiva global.',
    fullArticleUrl: 'https://ge.globo.com/',
    publishedAt: new Date(new Date().setHours(6, 45, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'esp-2',
    title: 'GP de Fórmula 1: Chuva intensa no circuito de Spa traz imprevisibilidade para a corrida',
    category: 'Esportes',
    summary: 'A instabilidade climática promete ser a grande protagonista da próxima etapa do campeonato mundial de F1. As equipes tiveram que refazer todas as estratégias de pneus e aerodinâmica durante a última sessão de treinos livres.\n\nPilotos veteranos alertaram sobre os perigos da aquaplanagem nos trechos de alta velocidade, indicando que a habilidade manual sob condições extremas de visibilidade deve prevalecer sobre a potência dos carros mais rápidos.',
    fullArticleUrl: 'https://ge.globo.com/',
    publishedAt: new Date(new Date().setHours(12, 10, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'esp-3',
    title: 'Atletismo nacional se prepara para o campeonato mundial com foco em índices classificatórios',
    category: 'Esportes',
    summary: 'Os principais nomes do atletismo brasileiro iniciaram a última fase de preparação intensiva no centro nacional de excelência. O foco dos atletas está em garantir os tempos e marcas necessárias para o ranking classificatório.\n\nComissão técnica aponta que os investimentos em tecnologia de monitoramento de biomecânica muscular ajudaram a reduzir lesões em 30%, elevando o desempenho dos atletas de ponta em provas de velocidade e saltos.',
    fullArticleUrl: 'https://ge.globo.com/',
    publishedAt: new Date(new Date().setHours(16, 0, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=600'
  },

  // Geral
  {
    id: 'ger-1',
    title: 'Eventos climáticos extremos impulsionam novas abordagens urbanas sustentáveis',
    category: 'Geral',
    summary: 'Grandes metrópoles estão redesenhando suas infraestruturas urbanas para criar as chamadas "cidades-esponja", com calçadas altamente permeáveis e parques de contenção que conseguem absorver tempestades severas em minutos.\n\nA mudança busca mitigar os impactos causados pelas fortes chuvas e inundações que afetaram diversas regiões populosas no último ano, priorizando a segurança de bairros residenciais e diminuindo prejuízos materiais.',
    fullArticleUrl: 'https://g1.globo.com/',
    publishedAt: new Date(new Date().setHours(8, 0, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ger-2',
    title: 'Estudo revela a importância do sono de qualidade para a saúde mental e memória de longo prazo',
    category: 'Geral',
    summary: 'Uma nova pesquisa neurocientífica conduzida com mais de 5 mil voluntários apontou que dormir menos de sete horas diárias está diretamente correlacionado ao acúmulo de toxinas cerebrais que prejudicam o foco diário.\n\nO estudo ressalta que o sono profundo atua como um sistema natural de limpeza celular do cérebro, organizando memórias recentes e reduzindo significativamente sintomas de ansiedade persistente e estresse crônico corporativo.',
    fullArticleUrl: 'https://g1.globo.com/',
    publishedAt: new Date(new Date().setHours(13, 40, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1541480601022-2308c0f02487?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ger-3',
    title: 'Descobertas arqueológicas de ruínas romanas revelam novas técnicas construtivas antigas',
    category: 'Geral',
    summary: 'Uma equipe de escavação subaquática no mar Mediterrâneo localizou vestígios preservados de uma estrutura civil datada do século II a.C. A argamassa utilizada pelos antigos romanos apresenta compostos vulcânicos raros.\n\nA combinação específica de cinzas vulcânicas permitia que o concreto romano se tornasse ainda mais forte quando exposto à água do mar, uma tecnologia construtiva altamente durável que cientistas modernos tentam decifrar para futuras obras oceânicas.',
    fullArticleUrl: 'https://g1.globo.com/',
    publishedAt: new Date(new Date().setHours(17, 30, 0, 0)).toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=600'
  }
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div className="w-full h-screen">
      <YagarNewsFeed theme="dark" articles={mockArticles} />
    </div>
  </React.StrictMode>
)
