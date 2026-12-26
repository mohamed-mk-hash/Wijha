export type Category = { slug: string; name: string; description: string; color: string };
export type Article = {
  id: string; slug: string; title: string; excerpt: string; category: string;
  image: number; publishedAt: string; author: string; readTime: number; views: number;
  featured?: boolean; video?: boolean; youtubeId?: string; videoSource?: string; videoAlternative?: {id:string;source:string}; tags: string[]; body: string[];
};
export const categories: Category[] = [
  { slug: "national", name: "الوطني", description: "أبرز المستجدات والقضايا الوطنية في الجزائر.", color: "#00b49b" },
  { slug: "regions", name: "الولايات", description: "نبض المدن والولايات الجزائرية من أقصى الشرق إلى أقصى الغرب.", color: "#e7a936" },
  { slug: "world", name: "العالم", description: "قراءة واسعة في المشهد الدولي والقضايا العالمية.", color: "#6587ff" },
  { slug: "economy", name: "اقتصاد", description: "الأسواق، الاستثمار، الأعمال وتحولات الاقتصاد.", color: "#00bc80" },
  { slug: "sports", name: "رياضة", description: "كرة القدم، المنتخبات والرياضات المحلية والعالمية.", color: "#ff657b" },
  { slug: "culture", name: "ثقافة وفنون", description: "الفن والتراث والإبداع في الجزائر والعالم.", color: "#b976f3" },
  { slug: "society", name: "مجتمع", description: "قصص الناس والتعليم والمبادرات الاجتماعية.", color: "#ee9666" },
  { slug: "tech", name: "تكنولوجيا", description: "الابتكار، الذكاء الاصطناعي والعالم الرقمي.", color: "#39afd0" },
  { slug: "lifestyle", name: "حياة", description: "السفر والأسلوب والحياة اليومية.", color: "#d6bf43" },
];
export const authors = [
  {slug:"editorial", name:"فريق التحرير", role:"قسم الأخبار", bio:"يتناول فريق التحرير القضايا الوطنية والاجتماعية والثقافية من زوايا متعددة."},
  {slug:"sports-desk", name:"قسم الرياضة", role:"رياضة", bio:"قراءات وتحليلات في كرة القدم والرياضات المحلية والعالمية."},
  {slug:"digital-desk", name:"فريق الابتكار", role:"تكنولوجيا واقتصاد", bio:"يتناول الابتكار والتحولات الرقمية والاقتصاد والتقنيات الحديثة."},
];
type Seed = [slug:string, title:string, excerpt:string, category:string, image:number, tags:string[], video?:boolean];
const seeds: Seed[] = [
  ["algiers-tomorrow","العاصمة تتطلع إلى مستقبل أكثر اتصالًا واستدامة","مشهد حضري متجدد يجمع بين حلول النقل الذكية وتطوير المساحات العامة، ويطرح فرصًا جديدة لتحسين جودة الحياة.", "national",0,["الجزائر","المدن","الاستدامة"]],
  ["football-new-generation","جيل جديد يكتب فصولًا مختلفة في كرة القدم الجزائرية","بين المواهب الواعدة ومراكز التكوين، تبرز أهمية العمل طويل الأمد في بناء مستقبل الكرة.", "sports",1,["كرة القدم","الجزائر"],true],
  ["ports-logistics","الموانئ والخدمات اللوجستية.. فرص جديدة أمام الاقتصاد","البنية التحتية وسلاسل الإمداد في قلب التحولات الاقتصادية، مع آفاق أوسع للتجارة والخدمات.", "economy",2,["اقتصاد","الاستثمار"]],
  ["sahara-exploration","من الجنوب الكبير: وجهات تروي حكاية الصحراء","مسارات طبيعية وملامح ثقافية تمنح الزائر فرصة لاكتشاف التنوع الجغرافي والبيئي للجزائر.", "regions",3,["السياحة","الصحراء"],true],
  ["smart-campus","الجامعة الذكية.. كيف يتغير مستقبل التعليم؟","أدوات التعلم الرقمي ومساحات الدراسة التفاعلية تعيد تشكيل الحياة الجامعية.", "society",4,["التعليم","الشباب"]],
  ["ai-in-algeria","الذكاء الاصطناعي يفتح مسارات جديدة للابتكار","تتعدد تطبيقات التقنية في التعليم والصناعة والخدمات، ويبقى تطوير المهارات أساس الاستفادة منها.", "tech",5,["الذكاء الاصطناعي","الابتكار"]],
  ["artisan-heritage","حين تتحول الحرفة التقليدية إلى مشروع للمستقبل","حرفيون ومبدعون يعيدون تقديم التراث المحلي بروح معاصرة وأساليب إنتاج جديدة.", "culture",6,["التراث","الحرف"]],
  ["mediterranean-cities","مدن المتوسط تبحث عن توازن جديد بين السياحة والبيئة","علاقة المدن الساحلية بالبحر تطرح تحديات مشتركة في التخطيط وحماية الموارد.", "world",7,["المتوسط","البيئة"]],
  ["new-digital-media","الإعلام الرقمي يعيد تشكيل طرق متابعة الأخبار","من النشرات المصورة إلى المنصات التفاعلية، باتت احتياجات القارئ محورًا لتطوير الإعلام.", "tech",8,["الإعلام","الرقمنة"],true],
  ["urban-mobility","النقل الحضري.. حلول يومية لمدن أكثر مرونة","تطوير وسائل التنقل العام وتحسين مسارات المشاة من أبرز موضوعات التخطيط الحضري.", "national",0,["النقل","المدن"]],
  ["local-league-analysis","الدوري المحلي بين تطلعات الجمهور وتحديات التطوير","قراءة في دور التكوين والإدارة والاستثمار في رفع مستوى المنافسة الرياضية.", "sports",1,["كرة القدم","البطولة"]],
  ["small-business","المؤسسات الصغيرة.. من الفكرة إلى خلق القيمة","تحتاج الأفكار الناشئة إلى بيئة تجمع التمويل والتدريب والوصول إلى الأسواق.", "economy",2,["الاستثمار","ريادة الأعمال"]],
  ["saharan-routes","الطريق إلى الصحراء: اكتشاف مختلف في كل محطة","تتنوع المسارات بين الواحات والجبال والرمال الذهبية، مع أهمية احترام النظام البيئي.", "lifestyle",3,["السفر","الصحراء"]],
  ["reading-communities","مبادرات القراءة تمنح الأحياء فضاءات للقاء والمعرفة","يمكن للمكتبات والنوادي المحلية أن تؤدي دورًا محوريًا في تعزيز ثقافة القراءة.", "society",4,["التعليم","الثقافة"]],
  ["cyber-awareness","الأمن الرقمي يبدأ من العادات اليومية","التوعية بالمخاطر وإدارة الحسابات والبيانات خطوة مهمة في الاستخدام الآمن للتكنولوجيا.", "tech",5,["الرقمنة","التكنولوجيا"]],
  ["design-heritage","التصميم المعاصر يستلهم جمال الحرف الجزائرية","أشكال وألوان وتقنيات متوارثة تجد تعبيرات جديدة في المنتجات الإبداعية.", "culture",6,["التراث","التصميم"]],
  ["coastal-public-space","المدن الساحلية ومساحات عامة تعيد للبحر مكانته","تخطيط الواجهات البحرية يوازن بين الوصول العام والحفاظ على المشهد الطبيعي.", "regions",7,["المدن","المتوسط"]],
  ["global-digital-economy","الاقتصاد الرقمي يغير طرق العمل حول العالم","تطور الخدمات والمنصات الرقمية يفتح تحديات وفرصًا أمام المؤسسات والعاملين.", "world",5,["اقتصاد","الرقمنة"]],
  ["green-public-projects","مشاريع خضراء وأفكار لتطوير البيئة الحضرية","التنسيق بين التخطيط والنقل والموارد يعزز قدرة المدن على مواجهة التحديات البيئية.", "national",7,["البيئة","الاستدامة"]],
  ["sports-training","مراكز التكوين الرياضية.. الاستثمار في المواهب","تكوين الرياضيين يجمع بين المهارات الفنية والرعاية التعليمية والتطوير الشخصي.", "sports",1,["الشباب","رياضة"]],
  ["export-opportunities","كيف توسع الشركات المحلية حضورها في الأسواق؟","الابتكار والجودة والخدمات اللوجستية عناصر مترابطة في تطوير القدرة التنافسية.", "economy",2,["التصدير","الاستثمار"]],
  ["desert-ecology","جمال الصحراء ومسؤولية الحفاظ على مواردها","تحتاج الوجهات الطبيعية إلى أساليب زيارة تحترم البيئة والمجتمعات المحلية.", "regions",3,["البيئة","الصحراء"]],
  ["lifelong-learning","التعلّم مدى الحياة يتجاوز حدود القاعة الدراسية","أساليب التعلم المرنة تتيح فرصًا متعددة لتحديث المهارات والمعارف.", "society",4,["التعليم","الشباب"]],
  ["makers-innovation","مختبرات الابتكار تدعم التصنيع والتعلم","فضاءات الابتكار تساعد أصحاب الأفكار على تطوير حلول عملية.", "tech",5,["الابتكار","ريادة الأعمال"],true],
  ["music-culture","الموسيقى والفنون مساحة للحوار بين الأجيال","المهرجانات واللقاءات الثقافية تمنح الفنانين فرصًا لتبادل الخبرات والأساليب.", "culture",6,["الثقافة","الفن"]],
  ["mediterranean-travel","رحلات قصيرة لاكتشاف جمال الساحل","أفكار لزيارة المدن الساحلية والاستمتاع بالمشهد الطبيعي والمعماري.", "lifestyle",7,["السفر","المتوسط"]],
  ["global-climate-cities","المدن العالمية أمام تحدي التغير المناخي","خبرات التخطيط والعمارة والنقل تلقي الضوء على الحاجة إلى حلول مرنة ومستدامة.", "world",0,["البيئة","الاستدامة"]],
  ["slow-travel","السفر الهادئ.. اكتشاف المكان بعيدًا عن الاستعجال","رحلة تضع الثقافة المحلية والمشي والتواصل مع الطبيعة في صميمها.", "lifestyle",3,["السفر","الثقافة"]],
  ["studio-story","داخل غرفة الأخبار: من الفكرة إلى الشاشة","نظرة على دور التحرير والإعداد والإنتاج في صناعة المحتوى المرئي.", "national",8,["الإعلام","الرقمنة"],true],
  ["local-artisans","ورش محلية تجمع بين المهارة والابتكار","المشاريع الإبداعية الصغيرة مثال على القيمة التي يمكن أن تولدها المعرفة المحلية.", "regions",6,["الحرف","ريادة الأعمال"]],
  ["international-trade","التجارة الدولية أمام تحولات سلاسل الإمداد","تسعى الشركات إلى فهم التغيرات في الخدمات اللوجستية وتنوع مسارات التبادل.", "world",2,["اقتصاد","التصدير"]],
  ["campus-ideas","شباب الجامعة يختبرون أفكارًا عملية للمستقبل","المشروعات الطلابية تساعد على ربط المعرفة النظرية بالتحديات العملية.", "society",4,["الشباب","الابتكار"]],
  ["culture-weekend","نهاية أسبوع مختلفة مع الفن والثقافة المحلية","اقتراحات عامة لاكتشاف الفضاءات الثقافية والحرف والأسواق المحلية.", "lifestyle",6,["الثقافة","السفر"]],
  ["pottery-algeria","صناعة الفخار في الجزائر.. حرفة وتراث","تقرير عن صناعة الفخار والتقاليد المرتبطة بها في التراث الجزائري.","culture",6,["التراث","الحرف"],true],
  ["couscous-heritage","الكسكس.. موروث ثقافي مشترك","فيلم من اليونسكو حول المعارف والمهارات والعادات المرتبطة بتحضير الكسكس واستهلاكه في بلدان المغرب العربي.","culture",6,["التراث","الثقافة"],true],
  ["water-management","الموارد المائية في الجزائر وأهمية إدارتها","لقاء لمنظمة الأغذية والزراعة حول تحسين استخدام المياه بالجزائر من خلال المقاربة التشاركية.","economy",3,["البيئة","الاستدامة"],true],
];
export const videoSources: Record<string,{youtubeId:string;videoSource:string;videoAlternative?:{id:string;source:string}}> = {
  "football-new-generation":{youtubeId:"iGJlT9yL_aU",videoSource:"France 24 Arabic",videoAlternative:{id:"TMxTLxlyZVw",source:"Walid Merzougui"}},
  "sahara-exploration":{youtubeId:"7R_fy3UQOWw",videoSource:"SLICE Travel"},
  "new-digital-media":{youtubeId:"jNyIupj7OGA",videoSource:"UNESCO"},
  "makers-innovation":{youtubeId:"g5wqvNawzVQ",videoSource:"Fab Lab Maker Hub"},
  "studio-story":{youtubeId:"zoavUvDfAj4",videoSource:"BBC"},
  "pottery-algeria":{youtubeId:"74EUimbAavg",videoSource:"المؤسسة العمومية للتلفزيون الجزائري"},
  "couscous-heritage":{youtubeId:"8q3DFyrljSo",videoSource:"UNESCO"},
  "water-management":{youtubeId:"RZVE_DOQF3U",videoSource:"FAO"},
};
export const articles: Article[] = seeds.map((s,i)=>({
  id: String(i+1), slug:s[0], title:s[1], excerpt:s[2], category:s[3], image:s[4], tags:s[5], video:s[6] ?? false, ...videoSources[s[0]],
  publishedAt: new Date(Date.UTC(2026,11,26,14,30-i*62)).toISOString(), author:s[3]==="sports"?"sports-desk":s[3]==="tech"||s[3]==="economy"?"digital-desk":"editorial",
  readTime: 3+(i%5), views: 500+((i*613+2311)%9600), featured:i<4,
  body:[
    s[2],
    "تُعد هذه القضية من الموضوعات التي تستحق تسليط الضوء عليها، بالنظر إلى تداخل الجوانب الاجتماعية والاقتصادية والثقافية التي تؤثر في حياة الناس. وفي هذا السياق، تبرز الحاجة إلى فهم الصورة بصورة متكاملة، بعيدًا عن الأحكام السريعة.",
    "يتيح النقاش المفتوح وتبادل الخبرات فرصًا للتعرف إلى الحلول الممكنة، والاستفادة من الأفكار المحلية والدولية. وتختلف متطلبات التطوير بحسب طبيعة المجال والمكان والإمكانات المتاحة.",
    "ومن المهم أن تستند المبادرات المستقبلية إلى أهداف واضحة، وتقييم مستمر للنتائج، ومشاركة المعنيين. ويظل بناء المعرفة وتحسين الوصول إلى المعلومة عنصرين أساسيين لفهم التحولات المتسارعة.",
  ]
}));
export const getCategory = (slug:string) => categories.find(c=>c.slug===slug);
export const getArticle = (slug:string) => articles.find(a=>a.slug===slug);
export const byCategory = (slug:string) => articles.filter(a=>a.category===slug);
export const getAuthor = (slug:string) => authors.find(a=>a.slug===slug);
export const getRelated = (article:Article) => articles.filter(a=>a.slug!==article.slug && a.category===article.category).slice(0,3);
export const mostRead = [...articles].sort((a,b)=>b.views-a.views).slice(0,6);
export const tagSlug = (tag:string)=>encodeURIComponent(tag);
export const formatDate = (iso:string)=> new Intl.DateTimeFormat("ar-DZ",{day:"numeric",month:"long",year:"numeric",timeZone:"Africa/Algiers"}).format(new Date(iso));
export const formatTime = (iso:string)=>new Intl.DateTimeFormat("ar-DZ",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Africa/Algiers"}).format(new Date(iso));
export const imagePaths = Array.from({length:9},(_,i)=>"/images/editorial-"+i+".webp");
export const searchArticles=(q:string)=>{const term=q.trim().toLowerCase();return term?articles.filter(a=>[a.title,a.excerpt,...a.tags,getCategory(a.category)?.name].join(" ").toLowerCase().includes(term)):[]};

// Editions are daily collections of the articles that are available in the archive.
export const editionKey=(iso:string)=>{
  const p=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"Africa/Algiers"}).formatToParts(new Date(iso));
  return ["year","month","day"].map(k=>p.find(part=>part.type===k)?.value).join("-");
};
export const editions=Array.from(new Set(articles.map(a=>editionKey(a.publishedAt)))).sort().reverse().map(date=>({
  date, articles:articles.filter(a=>editionKey(a.publishedAt)===date)
}));
