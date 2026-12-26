import * as ar from "./content";
export type {Article,Category} from "./content";
export {imagePaths,editionKey,tagSlug,videoSources} from "./content";
const categoryNames:Record<string,[string,string]>={
national:["Algérie","L’essentiel de l’actualité nationale et des enjeux algériens."],
regions:["Régions","Au cœur des villes et des wilayas algériennes, de l’est à l’ouest."],
world:["Monde","Un regard sur l’actualité internationale et les grands enjeux mondiaux."],
economy:["Économie","Marchés, investissements, entreprises et transformations économiques."],
sports:["Sport","Football, sélections nationales et sports locaux et internationaux."],
culture:["Culture & arts","Arts, patrimoine et création en Algérie et dans le monde."],
society:["Société","Les histoires humaines, l’éducation et les initiatives sociales."],
tech:["Technologie","Innovation, intelligence artificielle et univers numérique."],
lifestyle:["Art de vivre","Voyages, découvertes et vie quotidienne."]
};
export const categories=ar.categories.map(c=>({...c,name:categoryNames[c.slug][0],description:categoryNames[c.slug][1]}));
export const tags:Record<string,string>={"الجزائر":"Algérie","المدن":"Villes","الاستدامة":"Durabilité","كرة القدم":"Football","اقتصاد":"Économie","الاستثمار":"Investissement","السياحة":"Tourisme","الصحراء":"Sahara","التعليم":"Éducation","الشباب":"Jeunesse","الذكاء الاصطناعي":"Intelligence artificielle","الابتكار":"Innovation","التراث":"Patrimoine","الحرف":"Artisanat","المتوسط":"Méditerranée","البيئة":"Environnement","الإعلام":"Médias","الرقمنة":"Numérique","النقل":"Transport","البطولة":"Championnat","ريادة الأعمال":"Entrepreneuriat","السفر":"Voyage","الثقافة":"Culture","التكنولوجيا":"Technologie","التصميم":"Design","رياضة":"Sport","التصدير":"Exportation","الفن":"Art"};
export const authors=[
{slug:"editorial",name:"La rédaction",role:"Actualités",bio:"La rédaction aborde les enjeux nationaux, sociaux et culturels sous différents angles."},
{slug:"sports-desk",name:"Rédaction sport",role:"Sport",bio:"Analyses du football et des sports locaux et internationaux."},
{slug:"digital-desk",name:"Rédaction innovation",role:"Technologie et économie",bio:"Innovation, transformations numériques, économie et nouvelles technologies."}
];
const translations:Record<string,[string,string]>={
"algiers-tomorrow":["Alger aspire à un avenir plus connecté et durable","Un paysage urbain en mutation, entre mobilité intelligente et aménagement des espaces publics, ouvre de nouvelles perspectives pour la qualité de vie."],
"football-new-generation":["Une nouvelle génération écrit l’avenir du football algérien","Des jeunes talents aux centres de formation, le travail de long terme joue un rôle essentiel dans l’avenir du football."],
"ports-logistics":["Ports et logistique : de nouvelles perspectives pour l’économie","Les infrastructures et les chaînes d’approvisionnement sont au cœur des transformations économiques et ouvrent de nouveaux horizons pour le commerce et les services."],
"sahara-exploration":["Dans le Grand Sud, des destinations racontent le Sahara","Des paysages naturels et un patrimoine culturel invitent à découvrir la diversité géographique et écologique de l’Algérie."],
"smart-campus":["Université intelligente : comment évolue l’avenir de l’éducation ?","Les outils d’apprentissage numérique et les espaces d’étude interactifs redéfinissent la vie universitaire."],
"ai-in-algeria":["L’intelligence artificielle ouvre de nouvelles voies à l’innovation","Les applications se multiplient dans l’enseignement, l’industrie et les services ; le développement des compétences demeure essentiel."],
"artisan-heritage":["Quand l’artisanat traditionnel devient un projet d’avenir","Artisans et créateurs réinventent le patrimoine local avec un esprit contemporain et de nouveaux modes de production."],
"mediterranean-cities":["Les villes méditerranéennes cherchent un nouvel équilibre entre tourisme et environnement","Les relations entre les villes côtières et la mer soulèvent des enjeux communs de planification et de protection des ressources."],
"new-digital-media":["Les médias numériques transforment notre manière de suivre l’actualité","Des journaux vidéo aux plateformes interactives, les attentes du lecteur orientent l’évolution des médias."],
"urban-mobility":["Mobilité urbaine : des solutions quotidiennes pour des villes plus résilientes","Les transports collectifs et l’aménagement des parcours piétons figurent parmi les grandes questions de l’urbanisme."],
"local-league-analysis":["Le championnat local entre attentes du public et défis de développement","Un regard sur la formation, la gestion et l’investissement pour améliorer le niveau des compétitions."],
"small-business":["Petites entreprises : de l’idée à la création de valeur","Les jeunes projets ont besoin d’un écosystème associant financement, formation et accès aux marchés."],
"saharan-routes":["Sur la route du Sahara, une découverte à chaque étape","Les itinéraires alternent oasis, montagnes et dunes dorées, dans le respect des écosystèmes."],
"reading-communities":["La lecture crée des espaces de rencontre et de savoir dans les quartiers","Bibliothèques et clubs locaux peuvent jouer un rôle central dans le développement de la culture de la lecture."],
"cyber-awareness":["La sécurité numérique commence par les habitudes quotidiennes","La sensibilisation aux risques et la gestion des comptes et des données favorisent un usage sûr des technologies."],
"design-heritage":["Le design contemporain s’inspire de la beauté de l’artisanat algérien","Des formes, couleurs et techniques héritées du passé trouvent de nouvelles expressions dans les créations modernes."],
"coastal-public-space":["Villes côtières : redonner à la mer sa place dans les espaces publics","L’aménagement des fronts de mer concilie accès public et préservation des paysages naturels."],
"global-digital-economy":["L’économie numérique transforme le travail dans le monde","L’évolution des services et plateformes numériques apporte de nouveaux défis et opportunités aux entreprises et aux travailleurs."],
"green-public-projects":["Des projets verts pour améliorer l’environnement urbain","La coordination entre urbanisme, transports et ressources renforce la capacité des villes à relever les défis environnementaux."],
"sports-training":["Centres de formation sportive : investir dans les talents","La formation des sportifs associe compétences techniques, accompagnement éducatif et développement personnel."],
"export-opportunities":["Comment les entreprises locales peuvent-elles élargir leur présence sur les marchés ?","Innovation, qualité et logistique sont des éléments complémentaires de la compétitivité."],
"desert-ecology":["La beauté du désert et la responsabilité de préserver ses ressources","Les destinations naturelles nécessitent des pratiques de visite respectueuses de l’environnement et des communautés locales."],
"lifelong-learning":["Apprendre tout au long de la vie, au-delà de la salle de classe","Des méthodes d’apprentissage flexibles offrent de multiples possibilités d’actualiser ses compétences et ses connaissances."],
"makers-innovation":["Les laboratoires d’innovation soutiennent la fabrication et l’apprentissage","Ces espaces aident les porteurs d’idées à développer des solutions concrètes."],
"music-culture":["La musique et les arts, un dialogue entre générations","Festivals et rencontres culturelles offrent aux artistes des occasions de partager leurs expériences et leurs pratiques."],
"mediterranean-travel":["Des escapades pour découvrir la beauté du littoral","Des idées de visites des villes côtières pour apprécier les paysages naturels et architecturaux."],
"global-climate-cities":["Les villes du monde face au changement climatique","Urbanisme, architecture et transports soulignent la nécessité de solutions résilientes et durables."],
"slow-travel":["Voyager autrement : découvrir les lieux sans se presser","Une démarche qui privilégie la culture locale, la marche et le contact avec la nature."],
"studio-story":["Dans une salle de rédaction : de l’idée à l’écran","Un regard sur le rôle de la rédaction, de la préparation et de la production dans la création audiovisuelle."],
"local-artisans":["Des ateliers locaux où se rencontrent savoir-faire et innovation","Les petits projets créatifs illustrent la valeur que les connaissances locales peuvent générer."],
"international-trade":["Le commerce international face aux mutations des chaînes d’approvisionnement","Les entreprises cherchent à comprendre les évolutions logistiques et la diversification des routes commerciales."],
"campus-ideas":["À l’université, les jeunes expérimentent des idées pour l’avenir","Les projets étudiants permettent de relier les connaissances théoriques aux défis concrets."],
"culture-weekend":["Un week-end différent au rythme de l’art et de la culture locale","Des idées pour découvrir les espaces culturels, les ateliers artisanaux et les marchés de proximité."],
"pottery-algeria":["La poterie en Algérie : artisanat et patrimoine","Un reportage sur la fabrication de poteries et les traditions qui font partie du patrimoine algérien."],
"couscous-heritage":["Le couscous, un patrimoine culturel partagé","Un film de l’UNESCO sur les savoir-faire, connaissances et pratiques liés à la préparation et à la consommation du couscous au Maghreb."],
"water-management":["Les ressources en eau en Algérie et l’importance de leur gestion","Un entretien de la FAO sur l’amélioration de l’utilisation de l’eau en Algérie grâce à une approche participative."]
};
export const articles:ar.Article[]=ar.articles.map(a=>{const [title,excerpt]=translations[a.slug];return {...a,title,excerpt,...(a.slug==="football-new-generation"?{youtubeId:"TMxTLxlyZVw",videoAlternative:{id:"iGJlT9yL_aU",source:"France 24 Arabic"}}:{}),videoSource:a.slug==="pottery-algeria"?"Télévision publique algérienne":a.slug==="football-new-generation"?"Walid Merzougui":a.videoSource,body:[excerpt,"Ce sujet mérite une attention particulière en raison des dimensions sociales, économiques et culturelles qui influencent la vie quotidienne. Il importe de comprendre l’ensemble du contexte, sans tirer de conclusions hâtives.","Le dialogue et le partage d’expériences permettent d’explorer des pistes de solution et de s’inspirer d’idées locales et internationales. Les besoins de développement varient selon les domaines, les lieux et les moyens disponibles.","Les initiatives futures gagnent à s’appuyer sur des objectifs clairs, une évaluation continue des résultats et la participation des acteurs concernés. Le développement des connaissances et l’accès à l’information restent essentiels pour comprendre ces transformations."]}});
export const getCategory=(slug:string)=>categories.find(c=>c.slug===slug);
export const getArticle=(slug:string)=>articles.find(a=>a.slug===slug);
export const getAuthor=(slug:string)=>authors.find(a=>a.slug===slug);
export const byCategory=(slug:string)=>articles.filter(a=>a.category===slug);
export const getRelated=(a:ar.Article)=>byCategory(a.category).filter(x=>x.slug!==a.slug).slice(0,3);
export const mostRead=[...articles].sort((a,b)=>b.views-a.views).slice(0,6);
export const formatDate=(iso:string)=>new Intl.DateTimeFormat("fr-FR",{day:"numeric",month:"long",year:"numeric",timeZone:"Africa/Algiers"}).format(new Date(iso));
export const formatTime=(iso:string)=>new Intl.DateTimeFormat("fr-FR",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Africa/Algiers"}).format(new Date(iso));
export const searchArticles=(q:string)=>{const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");const term=normalize(q.trim());return term?articles.filter(a=>normalize([a.title,a.excerpt,...a.tags.map(t=>tags[t]||t),getCategory(a.category)?.name].join(" ")).includes(term)):[]};
export const editions=ar.editions.map(e=>({date:e.date,articles:articles.filter(a=>ar.editionKey(a.publishedAt)===e.date)}));
