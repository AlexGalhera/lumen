import { writeFileSync } from "node:fs";
import { PrismaClient, type CommunityTab } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

type Usuario = {
  id: number;
  nome_completo: string;
  username: string;
  idade: number;
  genero: "masculino" | "feminino";
  cidade_estado: string;
  bio: string;
};

type Reply = { autor_id: number; texto: string; anonymous?: boolean };

type Post = {
  id: number;
  autor_id: number;
  data_relativa: string;
  conteudo: string;
  curtidas?: number;
  replies: Reply[];
  anonymous?: boolean;
  orando?: number;
};

const usuarios: Usuario[] = [
  { id: 1, nome_completo: "Maria Helena Costa", username: "@mariahelena_fe", idade: 54, genero: "feminino", cidade_estado: "Recife-PE", bio: "Mãe, avó e intercessora. Café com a Bíblia todo dia às 5h." },
  { id: 2, nome_completo: "João Pedro Almeida", username: "@joaopedro_oracao", idade: 31, genero: "masculino", cidade_estado: "Belo Horizonte-MG", bio: "Designer, marido da Ju. Aprendiz constante da graça." },
  { id: 3, nome_completo: "Ana Beatriz Nunes", username: "ananunes_luz", idade: 27, genero: "feminino", cidade_estado: "Fortaleza-CE", bio: "Professora. Gosto de versículo no stories e silêncio de manhã." },
  { id: 4, nome_completo: "Carlos Eduardo Lima", username: "@carlosedu_lumen", idade: 42, genero: "masculino", cidade_estado: "São Paulo-SP", bio: "Pai de dois. Trabalho com vendas e tô aprendendo a descansar em Deus." },
  { id: 5, nome_completo: "Fernanda Oliveira Santos", username: "@fe_oliveira", idade: 35, genero: "feminino", cidade_estado: "Curitiba-PR", bio: "Enfermeira no noturno. Oro no corredor do hospital." },
  { id: 6, nome_completo: "Rafael Souza Mendes", username: "@rafa_mendes", idade: 29, genero: "masculino", cidade_estado: "Manaus-AM", bio: "Nasci de novo tem 2 anos. Ainda me emociono no louvor." },
  { id: 7, nome_completo: "Juliana Rocha", username: "@ju_rocha", idade: 38, genero: "feminino", cidade_estado: "Salvador-BA", bio: "Casada, mãe do Ben. Canto no ministério de louvor." },
  { id: 8, nome_completo: "Pedro Henrique Dias", username: "@phdias_fe", idade: 22, genero: "masculino", cidade_estado: "Brasília-DF", bio: "Estagiário e universitário. Tentando ser fiel nas coisas pequenas." },
  { id: 9, nome_completo: "Camila Ferreira", username: "@cami_ferreira", idade: 44, genero: "feminino", cidade_estado: "Porto Alegre-RS", bio: "Psicóloga cristã. Acolho sem julgar, oro sem desistir." },
  { id: 10, nome_completo: "Lucas Gabriel Martins", username: "@lucasg_martins", idade: 19, genero: "masculino", cidade_estado: "Goiânia-GO", bio: "Jovem da igreja. Violão desafinado e coração disposto." },
  { id: 11, nome_completo: "Patrícia Alves Ribeiro", username: "@pati_ribeiro", idade: 51, genero: "feminino", cidade_estado: "Campinas-SP", bio: "Viúva há 3 anos. Deus tem sido meu companheiro de verdade." },
  { id: 12, nome_completo: "Bruno César Pinto", username: "@bruno_pinto", idade: 33, genero: "masculino", cidade_estado: "Recife-PE", bio: "Motorista de app. Ouço sermão no trânsito." },
  { id: 13, nome_completo: "Larissa Campos", username: "@lari_campos", idade: 26, genero: "feminino", cidade_estado: "Natal-RN", bio: "Recém-casada. Quero construir um lar que cheire a paz." },
  { id: 14, nome_completo: "Thiago Moreira", username: "@thiago_moreira", idade: 40, genero: "masculino", cidade_estado: "Rio de Janeiro-RJ", bio: "Ex-cético. Hoje não saio de casa sem orar." },
  { id: 15, nome_completo: "Aline Cristina Barbosa", username: "@aline_barbosa", idade: 36, genero: "feminino", cidade_estado: "Belém-PA", bio: "Mãe solo do Miguel. Deus nunca me deixou sozinha." },
  { id: 16, nome_completo: "Felipe Augusto Vieira", username: "@felipe_vieira", idade: 28, genero: "masculino", cidade_estado: "Florianópolis-SC", bio: "Surf e igreja no mesmo domingo. Criação fala de Deus." },
  { id: 17, nome_completo: "Renata Gomes", username: "@renata_gomes", idade: 47, genero: "feminino", cidade_estado: "Fortaleza-CE", bio: "Líder de células. Gosto de gente e de café fraco." },
  { id: 18, nome_completo: "Marcelo Vinícius Teixeira", username: "@marcelovt", idade: 39, genero: "masculino", cidade_estado: "Uberlândia-MG", bio: "Contador. Números no trabalho, graça no resto." },
  { id: 19, nome_completo: "Sabrina Lopes", username: "@sabrina_lopes", idade: 24, genero: "feminino", cidade_estado: "João Pessoa-PB", bio: "Recém-batizada. Ainda choro quando falam de cruz." },
  { id: 20, nome_completo: "André Luiz Cardoso", username: "@andre_cardoso", idade: 56, genero: "masculino", cidade_estado: "São Luís-MA", bio: "Pastor aposentado. Agora só quero sentar e ouvir." },
  { id: 21, nome_completo: "Débora Cristina Moura", username: "@debora_moura", idade: 32, genero: "feminino", cidade_estado: "Vitória-ES", bio: "Advogada. Peço sabedoria antes de cada audiência." },
  { id: 22, nome_completo: "Gustavo Henrique Ramos", username: "@gustavo_ramos", idade: 21, genero: "masculino", cidade_estado: "Campo Grande-MS", bio: "Toco bateria. Fé barulhenta, coração quieto." },
  { id: 23, nome_completo: "Eliane Farias", username: "@eliane_farias", idade: 61, genero: "feminino", cidade_estado: "Maceió-AL", bio: "Costuro para o bazar da igreja. Mãos ocupadas, mente em oração." },
  { id: 24, nome_completo: "Rodrigo Antunes", username: "@rodrigo_antunes", idade: 45, genero: "masculino", cidade_estado: "Cuiabá-MT", bio: "Agrônomo. Aprendi fé plantando no escuro." },
  { id: 25, nome_completo: "Priscila Mendes Araújo", username: "@pri_araujo", idade: 30, genero: "feminino", cidade_estado: "Teresina-PI", bio: "Dou aula de EBD. Criança ensina mais do que a gente." },
  { id: 26, nome_completo: "Vinícius Rocha Silva", username: "@vini_rocha", idade: 23, genero: "masculino", cidade_estado: "Santos-SP", bio: "Mar e salmos. Ansioso em recuperação, um dia de cada vez." },
  { id: 27, nome_completo: "Cláudia Regina Batista", username: "@claudia_batista", idade: 58, genero: "feminino", cidade_estado: "Belo Horizonte-MG", bio: "Dona de casa e de intercessão. Meu quarto é meu altar." },
  { id: 28, nome_completo: "Diego Fernandes", username: "@diego_fernandes", idade: 34, genero: "masculino", cidade_estado: "Porto Velho-RO", bio: "Bombeiro. Já vi milagre no meio do fogo. Literalmente." },
  { id: 29, nome_completo: "Vanessa Aparecida Cruz", username: "@vanessa_cruz", idade: 41, genero: "feminino", cidade_estado: "São Paulo-SP", bio: "Cabelo no salão, Bíblia na bolsa. Fé simples." },
  { id: 30, nome_completo: "Henrique Costa Neto", username: "@henrique_neto", idade: 67, genero: "masculino", cidade_estado: "Curitiba-PR", bio: "Aposentado. Leio um salmo por dia desde 1989." },
  { id: 31, nome_completo: "Isabela Duarte", username: "@isa_duarte", idade: 20, genero: "feminino", cidade_estado: "Recife-PE", bio: "Primeiro ano de faculdade. Tentando não trocar Deus por prazo." },
  { id: 32, nome_completo: "Paulo Roberto Siqueira", username: "@paulo_siqueira", idade: 49, genero: "masculino", cidade_estado: "Salvador-BA", bio: "Pai de adolescente. Oro mais do que falo, e ainda falo bastante." },
  { id: 33, nome_completo: "Amanda Souza Lima", username: "@amanda_lima", idade: 25, genero: "feminino", cidade_estado: "Manaus-AM", bio: "Enfermeira obstetra. Já vi nascimento e já vi milagre." },
  { id: 34, nome_completo: "Leandro Barbosa", username: "@leandro_barbosa", idade: 37, genero: "masculino", cidade_estado: "Fortaleza-CE", bio: "Pedreiro. Construo parede e peço pra Deus construir caráter." },
  { id: 35, nome_completo: "Cristiane Nogueira", username: "@cris_nogueira", idade: 43, genero: "feminino", cidade_estado: "Brasília-DF", bio: "Servidora pública. Oro pelos que ninguém ora." },
  { id: 36, nome_completo: "Fábio Henrique Reis", username: "@fabio_reis", idade: 52, genero: "masculino", cidade_estado: "Porto Alegre-RS", bio: "Viúvo recente. Ainda estou aprendendo a respirar de novo." },
  { id: 37, nome_completo: "Natália Pires", username: "@nati_pires", idade: 29, genero: "feminino", cidade_estado: "Goiânia-GO", bio: "Nutricionista. Corpo é templo, mas graça também alimenta." },
  { id: 38, nome_completo: "Wellington Soares", username: "@wellington_soares", idade: 46, genero: "masculino", cidade_estado: "Belém-PA", bio: "Caminhoneiro. Estrada longa, oração curta e sincera." },
  { id: 39, nome_completo: "Bruna Caroline Teixeira", username: "@bruna_teixeira", idade: 18, genero: "feminino", cidade_estado: "Campinas-SP", bio: "Acabei de sair do ensino médio. Quero ser de Jesus de verdade." },
  { id: 40, nome_completo: "José Carlos Mendes", username: "@zecarlos_mendes", idade: 71, genero: "masculino", cidade_estado: "João Pessoa-PB", bio: "Presbítero antigo. Falo pouco, oro muito." },
  { id: 41, nome_completo: "Michelle Andrade", username: "@mi_andrade", idade: 33, genero: "feminino", cidade_estado: "Rio de Janeiro-RJ", bio: "Professora de inglês. Traduzo vida com o Evangelho." },
  { id: 42, nome_completo: "Anderson Luiz Freitas", username: "@anderson_freitas", idade: 38, genero: "masculino", cidade_estado: "Natal-RN", bio: "Ex-dependente. Cristo me tirou de um buraco que eu cavei." },
  { id: 43, nome_completo: "Tainá Oliveira", username: "@taina_oliveira", idade: 27, genero: "feminino", cidade_estado: "São Luís-MA", bio: "Fotógrafa. Procuro luz em tudo, começando por Ele." },
  { id: 44, nome_completo: "Ricardo Almeida Prado", username: "@ricardo_prado", idade: 55, genero: "masculino", cidade_estado: "São Paulo-SP", bio: "Empresário. Já quebrei e Deus me levantou sem holofote." },
  { id: 45, nome_completo: "Jéssica Ramos Costa", username: "@je_ramos", idade: 31, genero: "feminino", cidade_estado: "Florianópolis-SC", bio: "Mãe de gêmeos. Minha oração às vezes é só um suspiro." },
  { id: 46, nome_completo: "Edson Pereira", username: "@edson_pereira", idade: 63, genero: "masculino", cidade_estado: "Recife-PE", bio: "Açougueiro. Mãos calejadas, fé macia." },
  { id: 47, nome_completo: "Carla Fernanda Dias", username: "@carla_dias", idade: 40, genero: "feminino", cidade_estado: "Belo Horizonte-MG", bio: "Separada, restaurada. Não sou o meu pior capítulo." },
  { id: 48, nome_completo: "Matheus Henrique Lopes", username: "@matheus_lopes", idade: 22, genero: "masculino", cidade_estado: "Fortaleza-CE", bio: "Toco violão desafinado e oro alto. Deus aguenta." },
  { id: 49, nome_completo: "Sônia Maria Vieira", username: "@sonia_vieira", idade: 68, genero: "feminino", cidade_estado: "Salvador-BA", bio: "Avó de seis. Meu ministério é o fogão e o colo." },
  { id: 50, nome_completo: "Igor Santos Rocha", username: "@igor_rocha", idade: 26, genero: "masculino", cidade_estado: "Curitiba-PR", bio: "Programador. Debugo código de dia e o coração de noite." },
  { id: 51, nome_completo: "Luciana Batista Melo", username: "@lu_melo", idade: 45, genero: "feminino", cidade_estado: "Manaus-AM", bio: "Professora de história. Deus escreve direito por linha torta." },
  { id: 52, nome_completo: "Caio Felipe Nunes", username: "@caio_nunes", idade: 19, genero: "masculino", cidade_estado: "Vitória-ES", bio: "Calouro. Grupo de jovens me segurou quando a casa balançou." },
  { id: 53, nome_completo: "Adriana Cristina Souza", username: "@adri_souza", idade: 50, genero: "feminino", cidade_estado: "Porto Alegre-RS", bio: "Cuido da mãe com Alzheimer. Amor é serviço calado." },
  { id: 54, nome_completo: "Renato Augusto Lima", username: "@renato_lima", idade: 36, genero: "masculino", cidade_estado: "Cuiabá-MT", bio: "Técnico agrícola. Domingo de botina e Bíblia suja de terra." },
  { id: 55, nome_completo: "Kelly Cristina Pinto", username: "@kelly_pinto", idade: 34, genero: "feminino", cidade_estado: "Teresina-PI", bio: "Cabeleireira. Escuto história, oro em silêncio." },
  { id: 56, nome_completo: "Márcio Antônio Gomes", username: "@marcio_gomes", idade: 59, genero: "masculino", cidade_estado: "Campo Grande-MS", bio: "Caminhoneiro aposentado. Agora levo vizinho no médico." },
  { id: 57, nome_completo: "Beatriz Helena Martins", username: "@bia_martins", idade: 23, genero: "feminino", cidade_estado: "Brasília-DF", bio: "Concurseira. Peço paz mais do que vaga." },
  { id: 58, nome_completo: "Emerson Costa Silva", username: "@emerson_silva", idade: 41, genero: "masculino", cidade_estado: "Maceió-AL", bio: "Cozinheiro. Multiplico pão do jeito que dá." },
  { id: 59, nome_completo: "Raquel Aparecida Ferreira", username: "@raquel_ferreira", idade: 48, genero: "feminino", cidade_estado: "São Paulo-SP", bio: "Líder de mulheres. Choro fácil e oro difícil — as duas coisas." },
  { id: 60, nome_completo: "Daniel Oliveira Cruz", username: "@daniel_cruz", idade: 28, genero: "masculino", cidade_estado: "Recife-PE", bio: "Professor de educação física. Corpo cansa, graça não." },
  { id: 61, nome_completo: "Mônica Regina Alves", username: "@monica_alves", idade: 53, genero: "feminino", cidade_estado: "Belo Horizonte-MG", bio: "Secretária da igreja. Ninguém vê, Deus vê." },
  { id: 62, nome_completo: "Júlio César Monteiro", username: "@julio_monteiro", idade: 44, genero: "masculino", cidade_estado: "Fortaleza-CE", bio: "Eletricista. Luz que eu instalo é outra. A de verdade já veio." },
  { id: 63, nome_completo: "Talita Souza Ribeiro", username: "@talita_ribeiro", idade: 21, genero: "feminino", cidade_estado: "João Pessoa-PB", bio: "Estágio + faculdade. Fé de joelho no quarto pequeno." },
  { id: 64, nome_completo: "Antônio Carlos Barbosa", username: "@antonio_barbosa", idade: 70, genero: "masculino", cidade_estado: "Porto Alegre-RS", bio: "Viúvo, pai, avô. Ainda aprendo a esperar." },
  { id: 65, nome_completo: "Giovana Lopes Mendes", username: "@gio_mendes", idade: 25, genero: "feminino", cidade_estado: "Curitiba-PR", bio: "Arquiteta júnior. Projeto casa, peço fundamento." },
  { id: 66, nome_completo: "Robson Almeida", username: "@robson_almeida", idade: 39, genero: "masculino", cidade_estado: "Salvador-BA", bio: "Segurança noturno. Oro nas madrugadas vazias." },
  { id: 67, nome_completo: "Elaine Cristina Duarte", username: "@elaine_duarte", idade: 46, genero: "feminino", cidade_estado: "Campinas-SP", bio: "Mãe de filho especial. Amor diário, milagre comum." },
  { id: 68, nome_completo: "Cauã Henrique Dias", username: "@caua_dias", idade: 18, genero: "masculino", cidade_estado: "Manaus-AM", bio: "Acabei de aceitar Jesus. Tô aprendendo as palavras ainda." },
  { id: 69, nome_completo: "Vera Lúcia Santos", username: "@vera_santos", idade: 66, genero: "feminino", cidade_estado: "Rio de Janeiro-RJ", bio: "Professora aposentada. Ainda corrijo com carinho." },
  { id: 70, nome_completo: "Samuel Pereira Costa", username: "@samuel_costa", idade: 32, genero: "masculino", cidade_estado: "Goiânia-GO", bio: "Missionário urbano. Favela é altar também." },
  { id: 71, nome_completo: "Jaqueline Nunes", username: "@jaque_nunes", idade: 37, genero: "feminino", cidade_estado: "Belém-PA", bio: "Vendedora. Sorriso no balcão, lágrima na hora do almoço." },
  { id: 72, nome_completo: "Flávio Roberto Lima", username: "@flavio_lima", idade: 54, genero: "masculino", cidade_estado: "Natal-RN", bio: "Pescador. Mar me ensinou medo e confiança no mesmo barco." },
  { id: 73, nome_completo: "Letícia Camargo", username: "@le_camargo", idade: 24, genero: "feminino", cidade_estado: "Florianópolis-SC", bio: "Jornalista. Quero contar história que edifica, não que explode." },
  { id: 74, nome_completo: "Nelson Aparecido Rocha", username: "@nelson_rocha", idade: 72, genero: "masculino", cidade_estado: "São Paulo-SP", bio: "Porteiro aposentado. Abri portão 40 anos. Cristo abriu o meu." },
  { id: 75, nome_completo: "Bianca Martins Silva", username: "@bianca_silva", idade: 29, genero: "feminino", cidade_estado: "Recife-PE", bio: "Dentista. Gente com dor ensina paciência." },
  { id: 76, nome_completo: "Wagner dos Santos", username: "@wagner_santos", idade: 43, genero: "masculino", cidade_estado: "Uberlândia-MG", bio: "Caminhoneiro. Playlist: hinos velhos e podcast de estudo." },
  { id: 77, nome_completo: "Cíntia Oliveira", username: "@cintia_oliveira", idade: 35, genero: "feminino", cidade_estado: "Fortaleza-CE", bio: "Mãe atípica. Cada avanço do meu filho é culto." },
  { id: 78, nome_completo: "Everton Luiz Souza", username: "@everton_souza", idade: 31, genero: "masculino", cidade_estado: "Brasília-DF", bio: "Analista de TI. Servidor cai, Deus não." },
  { id: 79, nome_completo: "Rosana Ferreira Dias", username: "@rosana_dias", idade: 57, genero: "feminino", cidade_estado: "Belo Horizonte-MG", bio: "Cuidadora de idosos. Fé de fralda e chá de erva-doce." },
  { id: 80, nome_completo: "Nathan Gabriel Alves", username: "@nathan_alves", idade: 20, genero: "masculino", cidade_estado: "Porto Velho-RO", bio: "Jovem da periferia. Jesus me achou no campinho." },
  { id: 81, nome_completo: "Simone Cristina Melo", username: "@simone_melo", idade: 42, genero: "feminino", cidade_estado: "Curitiba-PR", bio: "Contadora. Prestação de contas primeiro com Deus." },
  { id: 82, nome_completo: "Davi Henrique Barbosa", username: "@davi_barbosa", idade: 27, genero: "masculino", cidade_estado: "Salvador-BA", bio: "Professor de música. Salmo 150 é meu currículo." },
  { id: 83, nome_completo: "Aparecida de Fátima Reis", username: "@cida_reis", idade: 64, genero: "feminino", cidade_estado: "São Luís-MA", bio: "Parteira aposentada. Já recebi criança e já entreguei a Deus." },
  { id: 84, nome_completo: "Leonardo Costa Pinto", username: "@leo_pinto", idade: 33, genero: "masculino", cidade_estado: "Santos-SP", bio: "Personal. Disciplina no corpo, misericórdia na alma." },
  { id: 85, nome_completo: "Fabiana Lopes", username: "@fabi_lopes", idade: 38, genero: "feminino", cidade_estado: "Vitória-ES", bio: "Em crise de fé tem 4 meses. Ainda estou aqui." },
  { id: 86, nome_completo: "Murilo Santos Nogueira", username: "@murilo_nogueira", idade: 22, genero: "masculino", cidade_estado: "Teresina-PI", bio: "Seminário à noite. De dia, entrego gás." },
  { id: 87, nome_completo: "Irene Batista", username: "@irene_batista", idade: 69, genero: "feminino", cidade_estado: "Recife-PE", bio: "Viúva. Tricô, rádio evangélico e janela aberta." },
  { id: 88, nome_completo: "Christian Oliveira", username: "@christian_oli", idade: 30, genero: "masculino", cidade_estado: "Rio de Janeiro-RJ", bio: "Publicitário. Cansado de frase pronta. Quero verdade." },
  { id: 89, nome_completo: "Paloma Cristina Souza", username: "@paloma_souza", idade: 26, genero: "feminino", cidade_estado: "Goiânia-GO", bio: "Fisioterapeuta. Restaurar corpo me lembra que alma também quebra." },
  { id: 90, nome_completo: "Valdir Mendes", username: "@valdir_mendes", idade: 61, genero: "masculino", cidade_estado: "Campo Grande-MS", bio: "Lavrador. Sol quente, Deus perto." },
  { id: 91, nome_completo: "Yasmin Rocha Almeida", username: "@yasmin_almeida", idade: 19, genero: "feminino", cidade_estado: "Manaus-AM", bio: "Primeira da família na faculdade. Oro pra não esquecer de onde vim." },
  { id: 92, nome_completo: "Rogério Alves Costa", username: "@rogerio_costa", idade: 47, genero: "masculino", cidade_estado: "Porto Alegre-RS", bio: "Mecânico. Conserto motor, peço conserto de gente." },
  { id: 93, nome_completo: "Helena Maria Duarte", username: "@helena_duarte", idade: 55, genero: "feminino", cidade_estado: "João Pessoa-PB", bio: "Missionária de rua. Almoço dividido é sermão." },
  { id: 94, nome_completo: "Enzo Gabriel Lima", username: "@enzo_lima", idade: 18, genero: "masculino", cidade_estado: "Campinas-SP", bio: "Acabei o ensino médio. Medo do futuro, fé no Dono dele." },
  { id: 95, nome_completo: "Conceição Aparecida Nunes", username: "@conceicao_nunes", idade: 71, genero: "feminino", cidade_estado: "Belo Horizonte-MG", bio: "Irmã de oração da madrugada. Joelho já conhece o chão." },
  { id: 96, nome_completo: "Otávio Henrique Reis", username: "@otavio_reis", idade: 36, genero: "masculino", cidade_estado: "Fortaleza-CE", bio: "Chef. Mesa farta, coração simples." },
  { id: 97, nome_completo: "Daiane Cristina Martins", username: "@dai_martins", idade: 34, genero: "feminino", cidade_estado: "Cuiabá-MT", bio: "Assistente social. Vejo dor de perto. Oro sem discurso." },
  { id: 98, nome_completo: "Severino José Silva", username: "@severino_silva", idade: 68, genero: "masculino", cidade_estado: "Maceió-AL", bio: "Pedreiro aposentado. Ainda levanto de madrugada pra orar." },
  { id: 99, nome_completo: "Lorena Beatriz Campos", username: "@lorena_campos", idade: 23, genero: "feminino", cidade_estado: "Florianópolis-SC", bio: "Biomédica. Ciência me fez perguntar mais. Jesus respondeu melhor." },
  { id: 100, nome_completo: "Ronaldo Ferreira", username: "@ronaldo_ferreira", idade: 50, genero: "masculino", cidade_estado: "São Paulo-SP", bio: "Pai, marido, obreiro. Fé de segunda-feira." },
];

const feed: Post[] = [
  {
    id: 1,
    autor_id: 1,
    data_relativa: "2026-08-18T06:12:00",
    conteudo: "acordei 4:50 sem despertador dnv. abri o salmo 121 e fiquei só nisso, o guarda de israel nao dormita. hoje o dia pode ser pesado mas ele ja ta de pe",
    curtidas: 34,
    replies: [
      { autor_id: 27, texto: "amem irma. esse salmo me segura td semana" },
      { autor_id: 95, texto: "eu tbm acordo cedo. se quiser a gente ora junto um dia desses, de longe mesmo" },
    ],
  },
  {
    id: 2,
    autor_id: 6,
    data_relativa: "2026-08-18T09:40:00",
    conteudo: "dois anos hj q eu entreguei minha vida. ainda n sei orar bonito. so sei q eu era um e agora sou outro. obg jesus",
    curtidas: 89,
    replies: [
      { autor_id: 42, texto: "irmao isso ai ja é oração. parabens pela vida nova" },
      { autor_id: 19, texto: "chorei aki. to no começo tbm. deus é fiel" },
      { autor_id: 68, texto: "eu aceitei tem pouco tempo. valeu por falar isso. achei q so eu n sabia as palavra" },
      { autor_id: 20, texto: "bonito nao precisa. sincero precisa. continua filho" },
    ],
  },
  {
    id: 3,
    autor_id: 8,
    data_relativa: "2026-08-17T21:18:00",
    conteudo: "pergunto sem zuera: vcs jejuam?? tipo como começa sem virar pose de insta",
    curtidas: 21,
    replies: [
      { autor_id: 17, texto: "começa pequeno e escondido. um almoço. sem story sem anuncio" },
      { autor_id: 40, texto: "jejum sem oração é so fome. junta os dois" },
      { autor_id: 85, texto: "eu parei um tempo pq tava virando merito. agora volto devagar" },
    ],
  },
  {
    id: 4,
    autor_id: 4,
    data_relativa: "2026-08-17T14:05:00",
    conteudo: "fechei uma venda q eu ja tinha dado como perdida. cliente voltou sozinho. n foi tecnica n. foi deus. to mais aliviado do q euforico sei la",
    curtidas: 47,
    replies: [
      { autor_id: 44, texto: "negocio tbm é altar irmao. celebra quieto" },
      { autor_id: 18, texto: "gloria a deus. esses milagre de planilha a gente esquece de contar" },
    ],
  },
  {
    id: 5,
    autor_id: 43,
    data_relativa: "2026-08-16T17:42:00",
    conteudo: "foto q eu n vou postar em lugar nenhum: o ceu de sao luis hj as 17h. laranja roxo um barco pequeno. fiquei 10 min sem falar. as vezes o culto é isso",
    curtidas: 62,
    replies: [],
  },
  {
    id: 6,
    autor_id: 45,
    data_relativa: "2026-08-16T12:20:00",
    conteudo: "o benicio (3) falou na hora do almoço: mae jesus comeu tbm né?? entao ele entende fome. eu n ensinei isso. criança prega sem querer kkk",
    curtidas: 71,
    replies: [
      { autor_id: 25, texto: "ebd inteira resumida num prato de arroz kkkk q bênção" },
      { autor_id: 7, texto: "meu ben fala umas dessas tbm. a gente q complica" },
      { autor_id: 49, texto: "guarda essa frase filha. um dia ele vai precisar ouvir de vc" },
    ],
  },
  {
    id: 7,
    autor_id: 85,
    data_relativa: "2026-08-14T20:11:00",
    conteudo: "vou ser honesta. to seca. abro a biblia e parece papel. continuo abrindo. so pra registrar isso aki, sem conselho pronto se puder",
    curtidas: 54,
    replies: [
      { autor_id: 9, texto: "isso tbm é fé. ficar quando n sente. to com vc" },
      { autor_id: 11, texto: "passei dois anos assim dps q perdi meu marido. um versiculo por semana ja valia" },
      { autor_id: 36, texto: "tbm to num deserto. a gente fica. um dia a agua volta" },
      { autor_id: 2, texto: "valeu por falar sem maquiar. isso edifica mais q frase de poster" },
    ],
  },
  {
    id: 8,
    autor_id: 10,
    data_relativa: "2026-08-13T19:30:00",
    conteudo: "ensaio hj. errei o mesmo acorde 4 vezes. o lider falou: deus n pediu perfeito pediu presente. ok. fiquei inteiro",
    curtidas: 28,
    replies: [],
  },
  {
    id: 9,
    autor_id: 12,
    data_relativa: "2026-08-12T08:44:00",
    conteudo: "cara deixou o celular no banco de tras. corri atras no sinal. ele chorou. disse q tava a semana inteira sem conseguir pagar um boleto e o pix da mae tava ali. devolvi e orei com ele no meio da rua. transito buzinando. valeu a pena",
    curtidas: 96,
    replies: [
      { autor_id: 28, texto: "isso é ministerio irmao. sem palco" },
      { autor_id: 70, texto: "rua prega mais q pulpito as vezes. deus te use mais" },
      { autor_id: 38, texto: "historia pra contar pro filho um dia" },
    ],
  },
  {
    id: 10,
    autor_id: 31,
    data_relativa: "2026-08-11T22:05:00",
    conteudo: "alguem tem indicaçao de livro de devocional q n seja infantil nem academico dms?? quero algo pra 20 min de manha, faculdade começando",
    curtidas: 15,
    replies: [
      { autor_id: 3, texto: "to lendo os salmos com um caderninho. sem livro. tem funcionado" },
      { autor_id: 73, texto: "se aguentar linguagem antiga, os sermao curto do spurgeon em pt sao bons" },
      { autor_id: 50, texto: "joao 15 bem devagar. um versiculo por dia. serio" },
    ],
  },
  {
    id: 11,
    autor_id: 16,
    data_relativa: "2026-08-06T17:28:00",
    conteudo: "choveu na praia no meio do treino. td mundo saiu. eu fiquei. agua fria ceu baixo. lembrei q deus n espera o tempo ficar bonito pra ta perto",
    curtidas: 41,
    replies: [],
  },
  {
    id: 12,
    autor_id: 49,
    data_relativa: "2026-08-04T09:16:00",
    conteudo: "minha mae faleceu tem 11 anos. hoje achei o hinario dela com um papel escrito: deus nao atrasa. a gente é q tem pressa. to passando adiante",
    curtidas: 78,
    replies: [
      { autor_id: 87, texto: "q herança boa minha filha. guarda esse papel" },
      { autor_id: 64, texto: "minha esposa deixou um caderno assim. a gente continua lendo" },
      { autor_id: 11, texto: "obrigada. precisava ler isso hoje" },
    ],
  },
  {
    id: 13,
    autor_id: 34,
    data_relativa: "2026-08-02T13:50:00",
    conteudo: "obra atrasou, material sumiu, cliente nervoso. respirei, orei escondido atras da betoneira. voltei e resolvi sem gritar. vitoria pequena mas conta",
    curtidas: 33,
    replies: [
      { autor_id: 62, texto: "uai irmao isso ai é santidade de terça. respeito" },
    ],
  },
  {
    id: 14,
    autor_id: 26,
    data_relativa: "2026-08-01T23:40:00",
    conteudo: "ansiedade subiu de madrugada dnv. n vou fingir q passou. li 1 pedro 5:7 em voz alta ate o peito descer. ainda to aki",
    curtidas: 58,
    replies: [
      { autor_id: 9, texto: "lançar n é negar. é entregar. vc fez certo" },
      { autor_id: 57, texto: "faço isso tbm. as vezes o versiculo precisa ser ouvido n so lido" },
      { autor_id: 5, texto: "no hospital eu oro assim baixinho. deus escuta volume baixo" },
    ],
  },
  {
    id: 15,
    autor_id: 22,
    data_relativa: "2026-07-28T21:05:00",
    conteudo: "acampamento de jovens acabou. voltei com o joelho ralado a voz rouca e uma certeza: eu n quero uma fé de fim de semana",
    curtidas: 44,
    replies: [],
  },
  {
    id: 16,
    autor_id: 15,
    data_relativa: "2026-07-25T10:33:00",
    conteudo: "como vcs oram com criança pequena?? o miguel tem 6 e n para quieto 20 segundo. quero ensinar sem transformar em bronca",
    curtidas: 39,
    replies: [
      { autor_id: 25, texto: "oração de uma frase. obg pela comida amem. dps cresce" },
      { autor_id: 45, texto: "aki a gente ora andando. eles falam o q viram no dia. deus aguenta bagunça" },
      { autor_id: 7, texto: "musica curta ajuda. um hino um amem acabou. sem culpa" },
      { autor_id: 67, texto: "meu filho quase n fala. a gente segura a mao. isso ja é oração" },
    ],
  },
  {
    id: 17,
    autor_id: 30,
    data_relativa: "2026-07-22T07:18:00",
    conteudo: "salmo 90:12. ensina-nos a contar os nossos dias. tenho 67. n é morbidinho. é urgencia doce. ainda da tempo de perdoar",
    curtidas: 51,
    replies: [
      { autor_id: 74, texto: "amem irmao. tbm to nessa conta" },
      { autor_id: 20, texto: "urgencia doce. ficou comigo essa expressão" },
    ],
  },
  {
    id: 18,
    autor_id: 48,
    data_relativa: "2026-07-19T22:48:00",
    conteudo: "gente deus é mt bom serio kkk ontem eu tava sem passagem e um desconhecido pagou. nem deu tempo de agradecer direito. se vc foi vc valeu",
    curtidas: 26,
    replies: [],
  },
  {
    id: 19,
    autor_id: 29,
    data_relativa: "2026-07-16T15:12:00",
    conteudo: "comecei a orar pela vizinha do 302 sem ela saber. ela é brava. hj ela me ofereceu bolo. n sei se tem relaão. oro mais ainda",
    curtidas: 37,
    replies: [
      { autor_id: 61, texto: "tem relação sim. continua no escondido" },
      { autor_id: 93, texto: "vizinho é campo missionario. bolo é porta" },
    ],
  },
  {
    id: 20,
    autor_id: 13,
    data_relativa: "2026-07-14T08:55:00",
    conteudo: "casados tem 8 meses. hj a gente pediu desculpa sem precisar ter razão. acho q é isso o voto no chao de casa",
    curtidas: 64,
    replies: [
      { autor_id: 2, texto: "guarda essa frase. casamento come isso no cafe da manha" },
      { autor_id: 7, texto: "amem. razão perde, casa ganha" },
    ],
  },
  {
    id: 21,
    autor_id: 57,
    data_relativa: "2026-07-12T19:20:00",
    conteudo: "saiu o resultado do primeiro filtro do concurso. passei. n é nomeação. é so um degrau. mesmo assim ajoelhei na sala kkk",
    curtidas: 42,
    replies: [],
  },
  {
    id: 22,
    autor_id: 88,
    data_relativa: "2026-07-10T13:07:00",
    conteudo: "cansado de conteudo cristão q parece anuncio. quero gente real. por isso to aki. se a fé de vcs tbm tem terça ruim, fica",
    curtidas: 73,
    replies: [
      { autor_id: 14, texto: "fica. eu fui cetico ate os 37. terça ruim me converteu mais q culto bonito" },
      { autor_id: 50, texto: "aki n precisa de filtro. pode chegar cru" },
      { autor_id: 6, texto: "pode ficar. a gente tbm é gente" },
    ],
  },
  {
    id: 23,
    autor_id: 33,
    data_relativa: "2026-08-17T08:30:00",
    conteudo: "batismo ontem no rio. agua barrenta gente chorando um senhor de 74 anos descendo. n tirei foto. queria so olhar",
    curtidas: 81,
    replies: [
      { autor_id: 83, texto: "agua barrenta tbm lava minha filha" },
      { autor_id: 19, texto: "meu batismo foi mes passado. ainda sinto o cheiro do rio" },
      { autor_id: 40, texto: "74 anos. deus n tem idade de corte. gloria" },
    ],
  },
  {
    id: 24,
    autor_id: 58,
    data_relativa: "2026-08-10T14:22:00",
    conteudo: "almoço de domingo: feijão farofa e dois primos q n se falavam. a mae sentou os dois na mesma mesa sem discurso. eles riram no final. igreja tbm é isso",
    curtidas: 29,
    replies: [],
  },
  {
    id: 25,
    autor_id: 76,
    data_relativa: "2026-07-08T18:40:00",
    conteudo: "cara me cortou na br e eu ia xingar. lembrei do q orei de manha. engoli. feio mas engoli. santidade as vezes é so n abrir a boca",
    curtidas: 48,
    replies: [
      { autor_id: 4, texto: "relato mais honesto da semana kkk" },
      { autor_id: 92, texto: "eu falhei nisso ontem. valeu o lembrete" },
    ],
  },
  {
    id: 26,
    autor_id: 68,
    data_relativa: "2026-08-03T11:05:00",
    conteudo: "oi. sou novo aki e novo em td isso. aceitei jesus tem 3 semana. ainda to meio perdido nos termo. mas to ficando",
    curtidas: 67,
    replies: [
      { autor_id: 6, texto: "fica irmao. ninguem nasce sabendo. tamo junto" },
      { autor_id: 39, texto: "bem vindo. tbm tenho 18 e to aprendendo no escuro" },
      { autor_id: 17, texto: "qualquer duvida pergunta sem vergonha. a casa é sua" },
      { autor_id: 20, texto: "n precisa decorar termo. precisa ficar perto de jesus. o resto vem" },
    ],
  },
  {
    id: 27,
    autor_id: 3,
    data_relativa: "2026-07-29T07:50:00",
    conteudo: "dia 3 de um jejum simples (almoço). n postei em lugar nenhum. posto aki so pra n fazer isso sozinha na cabeça. deus sabe o motivo",
    curtidas: 22,
    replies: [],
  },
  {
    id: 28,
    autor_id: 51,
    data_relativa: "2026-07-21T16:14:00",
    conteudo: "sonhei com meu pai falecido sentado na varanda lendo a biblia dele rasgada. acordei com paz n com medo. acho q foi so saudade abençoada",
    curtidas: 35,
    replies: [
      { autor_id: 36, texto: "saudade abençoada. vou roubar essa expressão" },
    ],
  },
  {
    id: 29,
    autor_id: 93,
    data_relativa: "2026-07-18T11:40:00",
    conteudo: "distribuimos 40 marmita hj. um homem pediu pra orar antes de comer. ele orou por nois. sai desarrumada por dentro do bom jeito",
    curtidas: 56,
    replies: [
      { autor_id: 70, texto: "quem serve é servido. sempre" },
      { autor_id: 23, texto: "amem. o bazar daqui tbm vive desses encontro" },
    ],
  },
  {
    id: 30,
    autor_id: 50,
    data_relativa: "2026-07-09T06:18:00",
    conteudo: "cafe 6h15 janela aberta joao 15 aberto no versiculo 5. sem vos nada podeis fazer. fechei o note. cinco minuto de nada. melhor parte do dia",
    curtidas: 31,
    replies: [],
  },
];

const oracoes: Post[] = [
  {
    id: 1,
    autor_id: 8,
    data_relativa: "2026-08-18T08:20:00",
    conteudo: "entrevista amanha as 9h\n\nirmaos é a terceira tentativa em dois meses. preciso desse trampo pra n voltar pra casa dos meus pais sem diploma e sem chao. oro pra ter paz na sala n so pra passar. se deus fechar q eu n interprete como abandono",
    curtidas: 18,
    orando: 27,
    replies: [
      { autor_id: 57, texto: "to orando por vc. deus conhece a sala antes de vc entrar" },
      { autor_id: 4, texto: "ja contratei gente nervosa q orou. presença vale mais q discurso. vai em paz" },
      { autor_id: 31, texto: "tbm to em processo. oro por nois dois" },
    ],
  },
  {
    id: 2,
    autor_id: 27,
    data_relativa: "2026-08-17T22:10:00",
    conteudo: "mae no hospital\n\nminha mae entrou de madrugada com dor no peito. ta estavel mas ainda n saiu o exame. eu sou a filha forte da familia e hj eu n to. por favor orem pela dona aparecida 79 anos, coração cansado e fé grande",
    curtidas: 41,
    orando: 63,
    replies: [
      { autor_id: 1, texto: "to orando agora de joelhos. deus ta no controle minha irma" },
      { autor_id: 5, texto: "trabalho em hospital. posso dizer: estabilidade ja é misericordia. to orando" },
      { autor_id: 95, texto: "intercedo pela dona aparecida e por vc q precisa ser filha agora n so cuidadora" },
      { autor_id: 79, texto: "conte comigo em oração essa noite inteira" },
    ],
  },
  {
    id: 3,
    autor_id: 16,
    data_relativa: "2026-08-16T19:35:00",
    conteudo: "thor meu labrador\n\npode parecer pequeno no meio de tanto pedido grande. thor tem 9 anos e parou de comer. o vet falou em possivel tumor. ele foi comigo em todo deserto da minha conversão. orem pelo bicho e por mim q to chorando igual criança",
    curtidas: 24,
    orando: 31,
    replies: [
      { autor_id: 45, texto: "n é pequeno. deus ve o q a gente ama. to orando pelo thor" },
      { autor_id: 26, texto: "meu cachorro me segurou em crise tbm. oro forte com vc" },
    ],
  },
  {
    id: 4,
    autor_id: 65,
    data_relativa: "2026-08-14T11:02:00",
    conteudo: "intercambio em lisboa\n\nsaiu o visto. em 40 dias eu embarco. alegria e um medo feio de deixar minha mae sozinha. orem por direção: se é pra ir de vdd q o coração assente. se n é q a porta feche sem drama",
    curtidas: 16,
    orando: 22,
    replies: [
      { autor_id: 41, texto: "deus n se perde em fuso horario. to orando pela tua mae e por ti" },
      { autor_id: 3, texto: "q a paz seja o sinal n so a oportunidade. amem" },
    ],
  },
  {
    id: 5,
    autor_id: 26,
    data_relativa: "2026-08-13T00:40:00",
    conteudo: "ansiedade dnv\n\nvoltou forte essa semana. n é falta de fé eu sei mas o corpo n colabora. terapia quinta. ate la orem pra eu conseguir dormir sem o peito disparar. quero viver n so aguentar",
    curtidas: 52,
    orando: 71,
    replies: [
      { autor_id: 9, texto: "fé e terapia juntas. vc ta fazendo o caminho certo. oro por sono e por alivio" },
      { autor_id: 85, texto: "eu te entendo sem precisar explicar. to orando" },
      { autor_id: 14, texto: "deus ta no controle inclusive do teu sistema nervoso. um dia de cada vez" },
    ],
  },
  {
    id: 6,
    autor_id: 47,
    data_relativa: "2026-08-11T21:15:00",
    anonymous: true,
    conteudo: "casamento na corda\n\nn vou colocar meu nome. meu marido e eu mal nos olhamos. tem traição no meio da parte dele tem um ano. tamo em aconselhamento. parte de mim quer ir embora parte ainda ama. orem por milagre e por sabedoria pra n confundir os dois",
    curtidas: 19,
    orando: 48,
    replies: [
      { autor_id: 59, texto: "to orando sem saber seu rosto. deus sabe. ele restaura o q a gente da como morto se for a vontade dele" },
      { autor_id: 2, texto: "conte comigo em oração. q o conselheiro tenha palavra e vcs tenham coragem" },
      { autor_id: 13, texto: "sem julgamento. so intercessão. deus ta no controle" },
    ],
  },
  {
    id: 7,
    autor_id: 32,
    data_relativa: "2026-08-06T07:48:00",
    conteudo: "filho de 16 anos\n\no pedro trancou a porta, largou a igreja, anda com um pessoal q me tira o sono. ontem achei um baseado no bolso da calça suja. n quero perder meu filho gritando. orem por mim pra ter calma e por ele pra lembrar quem ele é",
    curtidas: 33,
    orando: 55,
    replies: [
      { autor_id: 42, texto: "eu fui esse filho. minha mae orou anos. to do outro lado agora. n desiste" },
      { autor_id: 17, texto: "porta fechada n é coração morto. continuamos orando com vc" },
      { autor_id: 100, texto: "pai aki. oro pelo pedro e pela tua boca pra ela ser lenta" },
    ],
  },
  {
    id: 8,
    autor_id: 15,
    data_relativa: "2026-08-04T18:22:00",
    conteudo: "aluguel atrasado\n\nfaltam 11 dias pro vencimento e o dinheiro n fecha. sou mae solo. n quero postar isso por orgulho mas orgulho n paga conta. se puderem orar orem. se deus quiser usar alguem ele sabe meu nome",
    curtidas: 27,
    orando: 44,
    replies: [
      { autor_id: 44, texto: "to orando. deus é provedor n so consolo" },
      { autor_id: 23, texto: "minha irma deus ta no controle. tbm ja passei por mesa vazia" },
    ],
  },
  {
    id: 9,
    autor_id: 81,
    data_relativa: "2026-08-02T20:05:00",
    conteudo: "biopsia na sexta\n\nnodulo na mama. medica foi cuidadosa mas eu entendi o silencio. meu marido ainda n sabe a palavra biopsia. orem pra eu ter coragem de falar com ele hj a noite e pelo resultado",
    curtidas: 38,
    orando: 67,
    replies: [
      { autor_id: 5, texto: "to orando como profissional e como irma. fala com ele. vcs carregam melhor juntos" },
      { autor_id: 59, texto: "deus ta no controle. seguramos vc em oração ate sexta e dps tbm" },
      { autor_id: 1, texto: "intercedo agora. paz pra tua boca hj a noite" },
      { autor_id: 99, texto: "laboratorio tbm é lugar de deus. to orando pelo laudo e por vc" },
    ],
  },
  {
    id: 10,
    autor_id: 86,
    data_relativa: "2026-08-01T09:30:00",
    conteudo: "vocação\n\nsinto chamado pro ministerio pastoral mas tenho medo de ta fugindo de uma vida comum. familia pobre, entrego gas, estudo a noite. orem pra eu n confundir desejo com chamado nem medo com porta fechada",
    curtidas: 22,
    orando: 29,
    replies: [
      { autor_id: 20, texto: "chamado se confirma no tempo e na comunidade filho. n tem pressa santa. to orando" },
      { autor_id: 70, texto: "gas e pulpito n se excluem. continua fiel no q ja tem" },
    ],
  },
  {
    id: 11,
    autor_id: 47,
    data_relativa: "2026-07-28T16:44:00",
    conteudo: "perdão travado\n\npreciso perdoar meu pai. faz 14 anos do q ele fez e eu ainda travo na hora do pai nosso. n quero mais carregar isso. orem pra q o perdão desça do discurso pro peito",
    curtidas: 31,
    orando: 40,
    replies: [
      { autor_id: 36, texto: "perdão as vezes é decisão repetida 400 vezes. to orando" },
      { autor_id: 11, texto: "vc ja deu o passo de pedir ajuda. deus honra isso" },
    ],
  },
  {
    id: 12,
    autor_id: 33,
    data_relativa: "2026-07-24T12:10:00",
    conteudo: "gravidez de risco\n\n24 semanas. pre eclampsia no radar. repouso medo e uma menininha q ja tem nome: clara. orem por nois duas. quero chegar no tempo ou no tempo de deus com ela respirando",
    curtidas: 45,
    orando: 82,
    replies: [
      { autor_id: 83, texto: "ja recebi muita clara neste mundo. to orando pela tua e por ti" },
      { autor_id: 7, texto: "clara. q nome lindo. deus ta no controle minha irma" },
      { autor_id: 45, texto: "mae de gemeos aki. repouso é ministerio agora. oro forte" },
    ],
  },
  {
    id: 13,
    autor_id: 46,
    data_relativa: "2026-07-20T08:25:00",
    conteudo: "pai dps do avc\n\nmeu pai perdeu a fala do lado esquerdo da boca. entende td responde pouco. orem pela fisioterapia e pra ele n desistir. ele sempre foi o forte. agora precisa deixar a gente ser",
    curtidas: 20,
    orando: 36,
    replies: [],
  },
  {
    id: 14,
    autor_id: 18,
    data_relativa: "2026-07-17T14:55:00",
    conteudo: "venda do apartamento\n\nprecisamos vender pra sair de uma divida q eu fiz por orgulho. tres visitas nenhuma proposta. orem por um comprador honesto e por humildade minha no processo",
    curtidas: 11,
    orando: 18,
    replies: [],
  },
  {
    id: 15,
    autor_id: 67,
    data_relativa: "2026-07-14T19:08:00",
    conteudo: "cirurgia do joão\n\nmeu filho autista vai operar o ouvido na segunda. hospital é dificil pra ele. orem pra equipe ter paciencia e pra eu ter corpo pra ficar firme do lado",
    curtidas: 28,
    orando: 41,
    replies: [
      { autor_id: 77, texto: "mae atipica aki. entendo o hospital. to orando pelo joão e por vc" },
      { autor_id: 25, texto: "deus conhece o joão melhor q o centro cirurgico. conte comigo" },
    ],
  },
  {
    id: 16,
    autor_id: 42,
    data_relativa: "2026-07-11T23:30:00",
    conteudo: "meu irmão na recaida\n\nele tinha 11 meses limpo. ontem n tinha. eu sei o buraco pq eu sai dele. orem pra eu n ser juiz e pra ele n achar q acabou",
    curtidas: 36,
    orando: 50,
    replies: [
      { autor_id: 6, texto: "recaida n apaga o caminho. to orando pelos dois" },
      { autor_id: 14, texto: "deus ta no controle inclusive nessa noite. n solta a mao dele" },
    ],
  },
  {
    id: 17,
    autor_id: 21,
    data_relativa: "2026-07-08T10:12:00",
    conteudo: "audiencia quinta\n\ncaso de uma mae q pode perder a guarda injustamente. n posso dar detalhe. orem por justiça q n dependa so da minha argumentação",
    curtidas: 17,
    orando: 25,
    replies: [],
  },
  {
    id: 18,
    autor_id: 13,
    data_relativa: "2026-08-16T08:50:00",
    anonymous: true,
    conteudo: "tentando engravidar\n\ndois anos. todo teste negativo doi de um jeito q eu n conto nem pro meu marido inteiro. orem em silencio comigo. sem conselho de relaxa q acontece. so presença",
    curtidas: 29,
    orando: 58,
    replies: [
      { autor_id: 33, texto: "sem conselho. so oração. deus ve o q o teste n mostra" },
      { autor_id: 59, texto: "to orando em silencio como vc pediu" },
      { autor_id: 1, texto: "intercedo. ele conhece o desejo q n cabe em post" },
    ],
  },
  {
    id: 19,
    autor_id: 70,
    data_relativa: "2026-07-05T15:40:00",
    conteudo: "abrir um ponto de pregação\n\nsurgiu uma sala no bairro. aluguel cabe se tres familias toparem. orem pra n ser projeto da minha cabeça. quero ovelha n palco",
    curtidas: 14,
    orando: 19,
    replies: [],
  },
  {
    id: 20,
    autor_id: 11,
    data_relativa: "2026-07-03T17:20:00",
    conteudo: "solidão de viuva\n\ntres anos. a casa ja n cheira nele. os amigos voltaram pra vida deles é natural. o domingo a tarde é o pior horario do mundo. orem pra eu achar companhia sem trair a memoria e pra deus sentar na cadeira vazia",
    curtidas: 43,
    orando: 61,
    replies: [
      { autor_id: 36, texto: "eu entendo o domingo. to orando. um dia de cada vez irma" },
      { autor_id: 64, texto: "a cadeira vazia tbm é altar. deus senta sim. oro por vc" },
      { autor_id: 87, texto: "viuva tbm. se quiser conversar de velha pra velha to aki" },
    ],
  },
];

const testemunhos: Post[] = [
  {
    id: 1,
    autor_id: 44,
    data_relativa: "2026-08-17T19:40:00",
    conteudo:
      "em 2018 eu tinha empresa, carro e uma arrogancia bem vestida. em 2019 n tinha nenhum dos tres. fali no mesmo ano q meu socio sumiu com o q restava. passei a vender o q tinha em casa. um dia vendi o relogio q eu usava pra parecer alguem.\n\nminha mulher n foi embora. isso ja foi milagre. a igreja pequena da esquina nos sustentou com cesta e com presença, q é mais raro. eu tinha raiva de deus. oro bravo tbm conta, eu descobri.\n\naceitei um emprego q eu achava abaixo de mim. foi ali q aprendi o nome das pessoa da limpeza. foi ali q o orgulho começou a sangrar de um jeito bom.\n\nhj tenho um negocio menor, honesto, q dorme em paz. n sou o homem de 2018. graças a deus. ele me quebrou pra me devolver inteiro, so q outro.\n\nse vc ta no meio da conta no vermelho: ele ve. n é frase. é o q me segurou",
    curtidas: 84,
    replies: [
      { autor_id: 18, texto: "valeu por n romantizar a quebra. isso prega" },
      { autor_id: 4, texto: "precisava ouvir de alguem q voltou. gloria a deus pela tua casa" },
      { autor_id: 81, texto: "negocio q dorme em paz. q meta santa. amem" },
    ],
  },
  {
    id: 2,
    autor_id: 5,
    data_relativa: "2026-08-12T07:15:00",
    conteudo:
      "em 2022 eu enfermeira virei paciente. linfoma. eu q aplicava acesso fui a q estendia o braço. o primeiro dia de quimio eu vomitei de medo antes do remedio.\n\na igreja fez escala de comida e de silencio. tem gente q n sabe o q falar e mesmo assim aparece. isso curou quase tanto quanto o protocolo.\n\nteve uma madrugada q eu pedi pra morrer sem poesia. uma colega de quarto sem cabelo tbm segurou minha mao e orou um pai nosso torto. dormi.\n\nhj to em remissao tem 18 meses. faço exame com o coração na boca. n vivo de garantia medica. vivo de um deus q entrou no quarto 214.\n\nn prometo q toda doença acaba assim. prometo q ele n faltou um dia. isso me basta e n me basta. os dois ao mesmo tempo.\n\nobg senhor pelo cabelo q voltou e pela fé q n voltou igual, voltou mais baixa mais verdadeira",
    curtidas: 112,
    replies: [
      { autor_id: 81, texto: "18 meses. to orando pra serem muitos mais. obg por escrever" },
      { autor_id: 27, texto: "quarto 214. deus mora em lugar com cheiro de alcool. amem" },
      { autor_id: 99, texto: "remissão e reverencia juntas. q testemunho limpo" },
      { autor_id: 1, texto: "chorei no cafe. gloria a deus pela tua vida fernanda" },
    ],
  },
  {
    id: 3,
    autor_id: 2,
    data_relativa: "2026-08-05T21:00:00",
    conteudo:
      "eu e a ju quase nos separamos em 2021. n teve cena de filme. teve silencio de meses, quarto separado, conversa so de boleto. eu era um homem presente na casa e ausente na mesa.\n\num irmao mais velho me chamou pra um cafe e falou: vc quer ter razão ou quer ter mulher?? eu quis ter razão por mais seis semana. dps quebrei.\n\npedimos ajuda. terapia. aconselhamento. eu escrevi uma carta pedindo desculpa sem explicar. ela leu duas vezes. na terceira a gente chorou no chao da sala sem musica sem frase pronta.\n\nn foi um culto. foi um casamento começando atrasado. ainda discutimos. a diferença é q a gente volta pra mesma cama e pro mesmo deus.\n\nhj o ben tem 4 anos e nos ve pedindo desculpa. acho q esse é o legado n o sofa novo.\n\nobg senhor por n deixar eu ganhar aquela briga",
    curtidas: 97,
    replies: [
      { autor_id: 13, texto: "razão ou mulher. vou lembrar disso no proximo silencio" },
      { autor_id: 7, texto: "ben vai lembrar do chao da sala. q bênção" },
      { autor_id: 100, texto: "irmao valeu pela honestidade. meu casamento precisa ouvir isso" },
    ],
  },
  {
    id: 4,
    autor_id: 42,
    data_relativa: "2026-07-27T18:33:00",
    conteudo:
      "eu usei de td q dava pra usar dos 17 aos 29. n vou fazer lista. quem conhece o fundo do poço reconhece o cheiro daqui.\n\nminha mae orou quando eu ja era piada da familia. um culto de sexta, bebado no fundo da igreja, eu levantei a mao sem saber o q tava fazendo. n teve raio. teve um cansaço santo de mim mesmo.\n\na primeira semana limpo foi inferno. a segunda tbm. comunidade terapeutica, grupo, recaida aos 40 dias, recomeço. jesus n pediu curriculo limpo. pediu q eu ficasse.\n\nhj faço 4 anos sem. ainda vou em grupo. ainda evito certas ruas. santidade no meu caso tem endereço.\n\nse vc ta no meio: n é tarde. minha mae vai confirmar. deus me tirou de um buraco q eu mesmo cavei e ainda encheu de terra por cima pra eu n voltar facil.\n\ngratidão é pouco. mas é a palavra q eu tenho",
    curtidas: 128,
    replies: [
      { autor_id: 6, texto: "4 anos. gloria. continua ficando irmao" },
      { autor_id: 32, texto: "sou pai de um pedro de 16. seu texto me deu folego hj" },
      { autor_id: 16, texto: "santidade tem endereço. isso ficou em mim" },
      { autor_id: 68, texto: "obg por falar sem enfeite. me ajuda a ficar" },
    ],
  },
  {
    id: 5,
    autor_id: 14,
    data_relativa: "2026-07-15T09:50:00",
    conteudo:
      "ate os 37 eu ria de quem orava. achava muleta. eu era o tipo q lia um paragrafo de filosofia e se achava imune.\n\nminha filha nasceu com uma malformação q a medicina descreveu com calma demais. no corredor do hospital eu ateu de carteirinha falei: se tem alguem faz alguma coisa. n foi oração bonita. foi barganha de pai desesperado.\n\nela ficou. n 100% como o laudo primeiro ameaçou, n milagre de filme. ficou. e eu fiquei sem argumento.\n\ncomecei a ir na igreja no fundo de braço cruzado. um dia cantei sem perceber. foi constrangedor e verdadeiro.\n\nhj leio a biblia com a mesma desconfiança boa q eu tinha da ciencia facil. jesus aguenta pergunta. o q ele n aguenta é pose.\n\nobg senhor por responder um homem q so te chamou quando precisou e mesmo assim veio",
    curtidas: 76,
    replies: [
      { autor_id: 99, texto: "cetico q ficou. valeu por n jogar a razão fora. so a pose" },
      { autor_id: 88, texto: "jesus aguenta pergunta. precisava desse recado" },
      { autor_id: 8, texto: "isso me deixa menos com vergonha das minhas duvida" },
    ],
  },
  {
    id: 6,
    autor_id: 36,
    data_relativa: "2026-07-07T16:05:00",
    conteudo:
      "perdi a marta em março do ano passado. cancer rapido. da suspeita ao velorio foram 11 semanas. eu ainda lavo duas xicaras de cafe por costume.\n\nno começo eu tava com raiva de td mundo q falava ela ta num lugar melhor. pode ate ser. eu queria ela neste lugar nesta cadeira.\n\na fé n apagou a saudade. a fé sentou do lado. irmaos da igreja me tiraram da cama em abril literalmente. um deles abriu a cortina e falou: hj vc vai andar ate o portão. andei. voltei. ja foi culto.\n\nhj faço 17 meses. ainda choro no supermercado na gondola do cha dela. e ainda oro. as duas coisas cabem no mesmo peito.\n\nse vc perdeu alguem: n tenha pressa de ficar bem. tenha pressa de n ficar sozinho.\n\nobg deus por n ter pedido q eu entendesse. so q eu ficasse. to ficando",
    curtidas: 91,
    replies: [
      { autor_id: 11, texto: "duas xicaras. eu tbm. obg por escrever o q eu n consigo" },
      { autor_id: 64, texto: "andar ate o portão. as vezes o milagre é esse. paz irmao" },
      { autor_id: 87, texto: "saudade e oração no mesmo peito. amem. to orando por vc" },
    ],
  },
];

const estudos: Post[] = [
  {
    id: 1,
    autor_id: 20,
    data_relativa: "2026-08-18T07:05:00",
    conteudo:
      "João 3:16\n\nPorque Deus tanto amou o mundo que deu o seu Filho Unigênito, para que todo o que nele crer não pereça, mas tenha a vida eterna.\n\nse esse versiculo ja ficou velho no ouvido, o q ele ainda exige de vc hj? n no discurso, na terça",
    curtidas: 24,
    replies: [
      { autor_id: 6, texto: "exige q eu olhe pro meu vizinho dificil como mundo amado n como estorvo" },
      { autor_id: 19, texto: "ainda me pega a palavra todo. eu n era obvia na lista" },
      { autor_id: 88, texto: "terça: parar de usar esse versiculo como adesivo e viver como quem foi comprado caro" },
    ],
  },
  {
    id: 2,
    autor_id: 30,
    data_relativa: "2026-08-17T10:20:00",
    conteudo:
      "Salmos 23:1\n\nO Senhor é o meu pastor; nada me faltará.\n\nquando a conta n fecha, como vcs leem \"nada me faltara\" sem achar q a biblia ta mentindo?",
    curtidas: 31,
    replies: [
      { autor_id: 15, texto: "leio como presença n como pix automatico. as vezes falta dinheiro e n falta pastor" },
      { autor_id: 44, texto: "fali e esse versiculo ficou mais verdadeiro n menos. faltou status. n faltou ele" },
    ],
  },
  {
    id: 3,
    autor_id: 50,
    data_relativa: "2026-08-16T15:40:00",
    conteudo:
      "Filipenses 4:13\n\nTudo posso naquele que me fortalece.\n\nesse versiculo foi mt usado pra conquista. e se o \"tudo\" de paulo era aguentar falta n so vencer meta?",
    curtidas: 40,
    replies: [
      { autor_id: 26, texto: "isso. aguentar a madrugada ansiosa tbm é tudo posso" },
      { autor_id: 42, texto: "na cadeia ele escreveu isso. n no podio" },
      { autor_id: 85, texto: "precisava dessa leitura. tava usando como combustivel de desempenho" },
    ],
  },
  {
    id: 4,
    autor_id: 3,
    data_relativa: "2026-08-14T08:12:00",
    conteudo:
      "Jeremias 29:11\n\nPorque sou eu que conheço os planos que tenho para vocês, diz o Senhor, planos de fazê-los prosperar e não de lhes causar dano, planos de dar a vocês esperança e um futuro.\n\nesse texto foi falado pra um povo no exilio n numa formatura. o q muda se vc le do cativeiro n do palco?",
    curtidas: 22,
    replies: [],
  },
  {
    id: 5,
    autor_id: 14,
    data_relativa: "2026-08-13T21:08:00",
    conteudo:
      "Romanos 8:28\n\nSabemos que Deus age em todas as coisas para o bem daqueles que o amam, dos que foram chamados de acordo com o seu propósito.\n\n\"todas as coisas\" inclui a q vc n postaria. como confiar nisso sem chamar o mal de bem?",
    curtidas: 36,
    replies: [
      { autor_id: 36, texto: "deus n chama o cancer de bem. ele age no meio. essa diferença me segura" },
      { autor_id: 9, texto: "proposito n é roteiro fofo. é ele n largar o fio" },
      { autor_id: 5, texto: "no hospital eu recuso teologia barata. esse versiculo lido assim eu aceito" },
    ],
  },
  {
    id: 6,
    autor_id: 17,
    data_relativa: "2026-08-11T09:45:00",
    conteudo:
      "Provérbios 3:5-6\n\nConfie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento; reconheça o Senhor em todos os seus caminhos, e ele endireitará as suas veredas.\n\nem qual decisão dessa semana vc ta se apoiando dms no proprio entendimento?",
    curtidas: 19,
    replies: [
      { autor_id: 8, texto: "no emprego. to calculando dms e orando de menos" },
      { autor_id: 65, texto: "lisboa. esse texto me acertou hj" },
    ],
  },
  {
    id: 7,
    autor_id: 28,
    data_relativa: "2026-08-06T19:22:00",
    conteudo:
      "Isaías 41:10\n\nPor isso não tema, pois estou com você; não tenha medo, pois sou o seu Deus. Eu o fortalecerei e o ajudarei; eu o sustentarei com minha justa mão direita.\n\nmedo n é pecado automatico. o q esse versiculo faz com o medo q ja ta no corpo?",
    curtidas: 27,
    replies: [
      { autor_id: 26, texto: "n manda o medo calar na hora. manda lembrar quem segura" },
      { autor_id: 33, texto: "na gravidez eu leio isso a noite. a mao direita é imagem q o corpo entende" },
    ],
  },
  {
    id: 8,
    autor_id: 11,
    data_relativa: "2026-08-04T22:18:00",
    conteudo:
      "Mateus 11:28\n\nVenham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso.\n\no q em vc ta cansado de vdd e o q ta so ocupado?",
    curtidas: 44,
    replies: [
      { autor_id: 45, texto: "ocupada de mae. cansada de alma. as duas coisas mas n são a mesma" },
      { autor_id: 35, texto: "ocupada de util. cansada de invisivel. vou chegar nele com as duas" },
      { autor_id: 88, texto: "cansado de produzir fé. esse convite é alivio" },
    ],
  },
  {
    id: 9,
    autor_id: 40,
    data_relativa: "2026-08-02T06:40:00",
    conteudo:
      "Salmos 46:1\n\nDeus é o nosso refúgio e a nossa fortaleza, socorro bem presente na angústia.\n\n\"bem presente\" n depois. onde vc ta tentando ser o proprio refugio?",
    curtidas: 18,
    replies: [],
  },
  {
    id: 10,
    autor_id: 6,
    data_relativa: "2026-08-01T14:05:00",
    conteudo:
      "2 Coríntios 5:17\n\nPortanto, se alguém está em Cristo, é nova criação. As coisas antigas já passaram; eis que se fizeram novas.\n\no q ainda parece antigo em vc e como a nova criação lida com isso sem negação?",
    curtidas: 29,
    replies: [
      { autor_id: 42, texto: "o vicio passou. o gatilho as vezes visita. nova criação n é amnesia" },
      { autor_id: 68, texto: "eu ainda falo igual antes. mas o rumo mudou. isso conta?" },
      { autor_id: 19, texto: "conta. eu tbm. nova por dentro, cabelo igual" },
    ],
  },
  {
    id: 11,
    autor_id: 7,
    data_relativa: "2026-07-30T11:33:00",
    conteudo:
      "Gálatas 5:22-23\n\nMas o fruto do Espírito é: amor, alegria, paz, longanimidade, benignidade, bondade, fidelidade, mansidão, domínio próprio. Contra essas coisas não há lei.\n\nqual fruto ta mais verde na tua casa essa semana e o q faria ele amadurecer 2 milimetro?",
    curtidas: 21,
    replies: [
      { autor_id: 13, texto: "mansidão. amadurece se eu perder uma discussão de proposito" },
      { autor_id: 32, texto: "longanimidade com o pedro. dois milimetro: n bater na porta hj" },
    ],
  },
  {
    id: 12,
    autor_id: 4,
    data_relativa: "2026-07-28T08:00:00",
    conteudo:
      "Mateus 6:33\n\nBuscai, pois, em primeiro lugar o seu reino e a sua justiça, e todas estas coisas vos serão acrescentadas.\n\no q na pratica ta em primeiro lugar na tua agenda das 8h e o q isso denuncia?",
    curtidas: 16,
    replies: [],
  },
  {
    id: 13,
    autor_id: 80,
    data_relativa: "2026-07-26T20:15:00",
    conteudo:
      "Josué 1:9\n\nNão fui eu que lhe ordenei? Seja forte e corajoso! Não se apavore nem desanime, pois o Senhor, o seu Deus, estará com você por onde você andar.\n\ncoragem aki n é personalidade. é obediencia com joelho tremendo. onde a sua ta tremendo agora?",
    curtidas: 25,
    replies: [
      { autor_id: 8, texto: "na entrevista. joelho tremendo é o meu curriculo real" },
      { autor_id: 70, texto: "no bairro, na sala q pode virar ponto. tremendo e indo" },
      { autor_id: 21, texto: "na audiencia. forte n é o volume da voz" },
    ],
  },
  {
    id: 14,
    autor_id: 1,
    data_relativa: "2026-07-23T05:50:00",
    conteudo:
      "Salmos 91:1-2\n\nAquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará. Direi do Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.\n\nhabitar é diferente de visitar. o q faria da tua fé um endereço n um ponto turistico?",
    curtidas: 33,
    replies: [
      { autor_id: 27, texto: "mesmo horario, mesmo canto da casa, mesmo livro. endereço" },
      { autor_id: 95, texto: "madrugada. quem habita acorda e ja sabe o caminho do joelho" },
    ],
  },
  {
    id: 15,
    autor_id: 88,
    data_relativa: "2026-07-21T13:27:00",
    conteudo:
      "Romanos 12:2\n\nE não vos conformeis com este mundo, mas transformai-vos pela renovação da vossa mente, para que experimenteis qual seja a boa, agradável e perfeita vontade de Deus.\n\nem q ponto vc ta mais conformado do q imagina? tela, pressa, comparação?",
    curtidas: 38,
    replies: [
      { autor_id: 50, texto: "tela. renovar a mente as vezes é bloquear o app" },
      { autor_id: 31, texto: "comparação na faculdade. td mundo parece mais santo e mais aprovado" },
      { autor_id: 73, texto: "pressa de opinião. quero ter posição antes de ter entendimento" },
    ],
  },
  {
    id: 16,
    autor_id: 59,
    data_relativa: "2026-08-16T20:00:00",
    conteudo:
      "1 Coríntios 13:4-7\n\nO amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha. Não maltrata, não procura seus interesses, não se ira facilmente, não guarda rancor. O amor não se alegra com a injustiça, mas se alegra com a verdade. Tudo sofre, tudo crê, tudo espera, tudo suporta.\n\ntira o \"amor\" e poe teu nome no começo de cada frase. qual linha quebra primeiro?",
    curtidas: 47,
    replies: [
      { autor_id: 2, texto: "n se ira facilmente. quebra cedo aki em casa" },
      { autor_id: 47, texto: "n guarda rancor. essa me denuncia td dia" },
      { autor_id: 13, texto: "n procura seus interesses. casamento novo, aula diaria" },
    ],
  },
  {
    id: 17,
    autor_id: 86,
    data_relativa: "2026-07-18T22:10:00",
    conteudo:
      "Hebreus 11:1\n\nOra, a fé é o firme fundamento das coisas que se esperam e a prova das coisas que se não veem.\n\no q vc espera q ainda n ve e o q ta fazendo enquanto espera alem de esperar?",
    curtidas: 14,
    replies: [],
  },
  {
    id: 18,
    autor_id: 9,
    data_relativa: "2026-07-16T09:05:00",
    conteudo:
      "Tiago 1:2-4\n\nMeus irmãos, tende grande gozo quando cairdes em várias tentações, sabendo que a prova da vossa fé produz a paciência. Tenha, porém, a paciência a sua obra perfeita, para que sejais perfeitos e completos, sem faltar em coisa alguma.\n\ngozo na prova n é sorriso forçado. como isso fica humano na tua semana?",
    curtidas: 20,
    replies: [
      { autor_id: 85, texto: "humano é n fingir alegria e mesmo assim n sair da fila" },
      { autor_id: 26, texto: "paciencia como musculo n como cartão de santo" },
    ],
  },
  {
    id: 19,
    autor_id: 74,
    data_relativa: "2026-07-13T16:48:00",
    conteudo:
      "Efésios 2:8-9\n\nPorque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus. Não vem das obras, para que ninguém se glorie.\n\nonde a tua fé ainda tenta pagar uma conta q ja foi paga?",
    curtidas: 28,
    replies: [
      { autor_id: 6, texto: "quando eu acho q deus gosta mais de mim nos dias q eu oro certo" },
      { autor_id: 39, texto: "nas metas espirituais q eu mesma invento e dps me cobro" },
    ],
  },
  {
    id: 20,
    autor_id: 24,
    data_relativa: "2026-07-10T07:22:00",
    conteudo:
      "Salmos 37:5\n\nEntrega o teu caminho ao Senhor, confia nele, e ele o fará.\n\nentregar é soltar o volante ou é continuar dirigindo sabendo quem é o dono do mapa?",
    curtidas: 17,
    replies: [],
  },
  {
    id: 21,
    autor_id: 70,
    data_relativa: "2026-08-10T18:30:00",
    conteudo:
      "Mateus 5:16\n\nAssim resplandeça a vossa luz diante dos homens, para que vejam as vossas boas obras e glorifiquem a vosso Pai, que está nos céus.\n\na tua luz ta mais pra holofote ou pra abajur? quem precisa dela essa semana sem vc aparecer?",
    curtidas: 23,
    replies: [
      { autor_id: 93, texto: "abajur na rua. marmita sem foto. é o q to tentando" },
      { autor_id: 12, texto: "devolver celular sem story. luz baixa" },
      { autor_id: 61, texto: "secretaria da igreja é abajur por definição. deus ve" },
    ],
  },
  {
    id: 22,
    autor_id: 26,
    data_relativa: "2026-08-17T03:12:00",
    conteudo:
      "1 Pedro 5:7\n\nLançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós.\n\nlançar é verbo de ação. como isso deixa de ser metafora as 3 da manha?",
    curtidas: 35,
    replies: [
      { autor_id: 14, texto: "falo em voz alta. entrego item por item. as vezes durmo no terceiro" },
      { autor_id: 57, texto: "escrevo num papel e fecho a biblia em cima. gesto bobo. ajuda" },
      { autor_id: 9, texto: "e quando n dorme ainda foi lançado. o corpo pode demorar" },
    ],
  },
  {
    id: 23,
    autor_id: 16,
    data_relativa: "2026-07-08T12:40:00",
    conteudo:
      "Isaías 40:31\n\nMas os que esperam no Senhor renovarão as suas forças, subirão com asas como águias, correrão e não se cansarão, andarão e não se fatigarão.\n\ntem temporada de aguia e temporada de andar. qual é a sua agora e vc ta brigando com o ritmo?",
    curtidas: 19,
    replies: [],
  },
  {
    id: 24,
    autor_id: 20,
    data_relativa: "2026-07-06T09:18:00",
    conteudo:
      "João 14:6\n\nDisse-lhe Jesus: Eu sou o caminho, e a verdade, e a vida. Ninguém vem ao Pai senão por mim.\n\ncomo afirmar isso com firmeza e ainda assim tratar com honra quem n crê como vc?",
    curtidas: 30,
    replies: [
      { autor_id: 14, texto: "eu era o q n cria. honra teria me aberto a porta mais cedo q argumento" },
      { autor_id: 99, texto: "firmeza no centro, mansidão na beira. os dois" },
    ],
  },
  {
    id: 25,
    autor_id: 97,
    data_relativa: "2026-08-03T17:55:00",
    conteudo:
      "Miqueias 6:8\n\nEle te declarou, ó homem, o que é bom; e que é o que o Senhor pede de ti, senão que pratiques a justiça, e ames a beneficência, e andes humildemente com o teu Deus?\n\njustiça, misericordia, humildade. qual dos tres ta mais fraco no teu bairro n so no teu feed?",
    curtidas: 22,
    replies: [
      { autor_id: 70, texto: "justiça. a gente piedade muito e estrutura pouco" },
      { autor_id: 35, texto: "humildade de ouvir o pobre sem explicar a vida dele pra ele" },
    ],
  },
  {
    id: 26,
    autor_id: 34,
    data_relativa: "2026-07-04T15:02:00",
    conteudo:
      "Colossenses 3:23\n\nE tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor e não aos homens.\n\nsua obra dessa semana da pra assinar como se fosse pra deus? o q mudaria no acabamento?",
    curtidas: 15,
    replies: [],
  },
  {
    id: 27,
    autor_id: 69,
    data_relativa: "2026-08-07T06:25:00",
    conteudo:
      "Salmos 119:105\n\nLâmpada para os meus pés é tua palavra e luz para o meu caminho.\n\nlampada de pes ilumina o proximo passo n o mapa inteiro. q passo ta claro hj mesmo sem o ano resolvido?",
    curtidas: 26,
    replies: [
      { autor_id: 57, texto: "estudar mais duas horas. o concurso inteiro eu n vejo" },
      { autor_id: 86, texto: "entregar o gas com honra. o chamado maior dps" },
      { autor_id: 39, texto: "ler um capitulo. so isso. ja é luz" },
    ],
  },
  {
    id: 28,
    autor_id: 64,
    data_relativa: "2026-07-02T20:44:00",
    conteudo:
      "Romanos 8:38-39\n\nPorque estou certo de que nem a morte, nem a vida, nem os anjos, nem os principados, nem o presente, nem o porvir, nem o poder, nem a altura, nem a profundidade, nem alguma outra criatura nos poderá separar do amor de Deus, que está em Cristo Jesus, nosso Senhor.\n\no q vc tem deixado te convencer de q ja foi separado?",
    curtidas: 41,
    replies: [
      { autor_id: 11, texto: "a cadeira vazia. esse texto me desmente toda noite" },
      { autor_id: 85, texto: "a secura. achei q sumir o sentimento era sumir ele" },
      { autor_id: 36, texto: "a morte dela. paulo coloca a morte no começo da lista de proposito" },
    ],
  },
  {
    id: 29,
    autor_id: 25,
    data_relativa: "2026-08-05T12:08:00",
    conteudo:
      "Mateus 22:37-39\n\nE Jesus disse-lhe: Amarás o Senhor, teu Deus, de todo o teu coração, e de toda a tua alma, e de todo o teu pensamento. Este é o primeiro e grande mandamento. E o segundo, semelhante a este, é: Amarás o teu próximo como a ti mesmo.\n\nquem é o proximo inconveniente dessa semana e o q \"como a ti mesmo\" pede q vc pare de fazer com ele?",
    curtidas: 18,
    replies: [],
  },
  {
    id: 30,
    autor_id: 51,
    data_relativa: "2026-07-01T08:30:00",
    conteudo:
      "Eclesiastes 3:1\n\nTudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu.\n\nvc ta forçando um tempo q n é esse? qual?",
    curtidas: 32,
    replies: [
      { autor_id: 65, texto: "forçando a certeza sobre a viagem. o tempo ainda é de orar" },
      { autor_id: 13, texto: "forçando um filho q ainda n veio. esse texto doi e acalma" },
      { autor_id: 8, texto: "forçando a vida adulta resolvida. tenho 22. relaxa enzo do futuro kkk" },
    ],
  },
];

function parseRelative(s: string): Date {
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return new Date(s);
  const now = Date.now();
  const min = s.match(/há\s+(\d+)\s+min/);
  if (min) return new Date(now - Number(min[1]) * 60_000);
  const hr = s.match(/há\s+(\d+)\s+horas?/);
  if (hr) return new Date(now - Number(hr[1]) * 3_600_000);
  if (s === "ontem") return new Date(now - 26 * 3_600_000);
  if (s === "anteontem" || s === "antes de ontem") return new Date(now - 50 * 3_600_000);
  const days = s.match(/(\d+)\s+dias?\s+atrás/);
  if (days) return new Date(now - Number(days[1]) * 86_400_000);
  return new Date(now - 3_600_000);
}

function emailOf(id: number) {
  return `c${String(id).padStart(3, "0")}@lumen.community`;
}

async function seedTab(tab: CommunityTab, posts: Post[], ids: Map<number, string>) {
  for (const p of posts) {
    const userId = ids.get(p.autor_id);
    if (!userId) continue;
    const created = await prisma.communityPost.create({
      data: {
        userId,
        tab,
        body: p.conteudo,
        anonymous: Boolean(p.anonymous),
        createdAt: parseRelative(p.data_relativa),
      },
    });

    const likeN = Math.min(p.curtidas ?? 0, 80);
    const likers: number[] = [];
    for (let i = 0; likers.length < likeN; i++) {
      const uid = ((p.autor_id + i * 7) % 100) + 1;
      if (uid !== p.autor_id && !likers.includes(uid)) likers.push(uid);
    }
    if (likers.length) {
      await prisma.communityLike.createMany({
        data: likers.map((n) => ({ userId: ids.get(n)!, kind: "POST" as const, targetId: created.id })),
      });
    }

    if (tab === "PRAYER") {
      const prayN = Math.min(p.orando ?? 0, 80);
      const prayers: number[] = [];
      for (let i = 0; prayers.length < prayN; i++) {
        const uid = ((p.autor_id + i * 11) % 100) + 1;
        if (uid !== p.autor_id && !prayers.includes(uid)) prayers.push(uid);
      }
      if (prayers.length) {
        await prisma.prayerMark.createMany({
          data: prayers.map((n) => ({ postId: created.id, userId: ids.get(n)! })),
        });
      }
    }

    const HOUR = 3_600_000;
    const postT = created.createdAt.getTime();
    const now = Date.now();
    const n = p.replies.length;
    const windowMs = Math.max(now - 15 * 60_000 - postT, n * HOUR);
    const cap = Math.min(windowMs, 36 * HOUR);
    for (let i = 0; i < n; i++) {
      const r = p.replies[i];
      const rid = ids.get(r.autor_id);
      if (!rid) continue;
      const rnd = Math.abs(Math.sin(p.id * 97 + r.autor_id * 13 + i * 19));
      const slot = cap / n;
      const at = postT + slot * i + (0.15 + rnd * 0.7) * slot;
      const reply = await prisma.communityReply.create({
        data: {
          postId: created.id,
          userId: rid,
          body: r.texto,
          anonymous: Boolean(r.anonymous),
          createdAt: new Date(Math.min(at, now - 60_000)),
        },
      });
      const replyLikes = 1 + ((r.autor_id + p.id) % 8);
      const rLikers: number[] = [];
      for (let j = 0; rLikers.length < replyLikes; j++) {
        const uid = ((r.autor_id + j * 13) % 100) + 1;
        if (uid !== r.autor_id && !rLikers.includes(uid)) rLikers.push(uid);
      }
      await prisma.communityLike.createMany({
        data: rLikers.map((n) => ({ userId: ids.get(n)!, kind: "REPLY" as const, targetId: reply.id })),
      });
    }
  }
}

async function main() {
  const passwordHash = await bcrypt.hash("lumen123", 10);
  const ids = new Map<number, string>();

  for (const u of usuarios) {
    const email = emailOf(u.id);
    const row = await prisma.user.upsert({
      where: { email },
      update: { name: u.nome_completo },
      create: { name: u.nome_completo, email, passwordHash, role: "MEMBER" },
    });
    ids.set(u.id, row.id);
  }

  await prisma.communityLike.deleteMany();
  await prisma.prayerMark.deleteMany();
  await prisma.communityReply.deleteMany();
  await prisma.communityPost.deleteMany();

  await seedTab("FEED", feed, ids);
  await seedTab("PRAYER", oracoes, ids);
  await seedTab("TESTIMONY", testemunhos, ids);
  await seedTab("STUDY", estudos, ids);

  const payload = { usuarios, feed, oracoes, testemunhos, estudos };
  writeFileSync(new URL("./community-seed.json", import.meta.url), JSON.stringify(payload, null, 2));

  const counts = await Promise.all([
    prisma.user.count(),
    prisma.communityPost.count(),
    prisma.communityReply.count(),
    prisma.communityLike.count(),
    prisma.prayerMark.count(),
  ]);
  console.log({ users: counts[0], posts: counts[1], replies: counts[2], likes: counts[3], prayers: counts[4] });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
