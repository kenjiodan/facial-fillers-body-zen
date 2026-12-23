// Treatments from the clinic's service catalog. Photos are CDN pointers in
// src/assets/services, matched to a treatment by its slug.
const pointers = import.meta.glob<{ url: string }>("../assets/services/*.asset.json", {
  eager: true,
  import: "default",
});

const imageBySlug = new Map<string, string>();
for (const [path, pointer] of Object.entries(pointers)) {
  const slug = path.split("/").pop()?.replace(".jpg.asset.json", "");
  if (slug) imageBySlug.set(slug, pointer.url);
}

export type CategoryId = "facial" | "preenchimentos" | "corporal" | "ozonioterapia";

export interface Service {
  slug: string;
  /** Handwritten word of the title, as in the catalog. */
  script: string;
  /** Uppercase word of the title, as in the catalog. */
  caps: string;
  description: string;
  category: CategoryId;
  image: string | undefined;
}

export const categories: { id: CategoryId; label: string; intro: string }[] = [
  {
    id: "facial",
    label: "Tratamentos Faciais",
    intro: "Cuidados para renovar, hidratar e rejuvenescer a pele do rosto.",
  },
  {
    id: "preenchimentos",
    label: "Preenchimentos",
    intro: "Mais volume, contorno e harmonia, com resultado natural e personalizado.",
  },
  {
    id: "corporal",
    label: "Estética Corporal",
    intro: "Protocolos para gordura localizada, flacidez, celulite e bem-estar.",
  },
  {
    id: "ozonioterapia",
    label: "Ozonioterapia",
    intro: "Terapias complementares com ozônio, indicadas após avaliação profissional.",
  },
];

type Entry = [slug: string, script: string, caps: string, description: string];

const facial: Entry[] = [
  ["limpeza-de-pele", "Limpeza de", "Pele", "Procedimento completo para higienizar profundamente a pele, remover cravos e impurezas, controlar a oleosidade e deixar a pele mais limpa, renovada e saudável. Ideal para manter a pele bem cuidada e preparada para outros tratamentos."],
  ["botox-facial", "Botox", "Facial", "Procedimento que ajuda a suavizar linhas de expressão e rugas, proporcionando uma aparência mais descansada e rejuvenescida, com resultado natural e personalizado."],
  ["skinbooster", "Skinbooster", "Facial", "Tratamento injetável que promove hidratação profunda da pele, melhora a textura, luminosidade e viço, deixando a pele mais macia, uniforme e revitalizada."],
  ["microagulhamento", "Microagulhamento", "Facial", "Procedimento que utiliza microperfurações controladas para estimular a produção de colágeno, melhorar a textura da pele, suavizar poros, linhas finas e marcas de acne, deixando a pele mais uniforme e revitalizada."],
  ["bioestimulador-colageno", "Bioestimulador", "Colágeno", "Procedimento que estimula a produção natural de colágeno, auxiliando na melhora da firmeza, sustentação e qualidade da pele. Pode contribuir para um aspecto mais uniforme e rejuvenescido."],
  ["fios-de-pdo", "Fios de", "PDO Facial", "Procedimento minimamente invasivo que promove efeito de sustentação e melhora da firmeza da pele, estimulando a produção de colágeno e proporcionando um contorno facial mais definido e rejuvenescido."],
  ["peeling-quimico", "Peeling químico", "Facial", "Procedimento que promove a renovação da pele, ajudando a melhorar manchas, textura, oleosidade e marcas, deixando a pele mais uniforme, iluminada e rejuvenescida."],
  ["peeling-diamante", "Peeling diamante", "Facial", "Esfoliação superficial que remove células mortas, promove renovação da pele e ajuda a melhorar a textura, luminosidade e uniformidade do rosto, deixando a pele mais macia e revitalizada."],
  ["melasma", "Melasma", "Tratamento facial", "Protocolo personalizado para clarear manchas, uniformizar o tom da pele e controlar a hiperpigmentação, com técnicas e ativos escolhidos de acordo com a avaliação da pele."],
  ["blefaroplastia-plasma", "Blefaroplastia", "Não invasiva com jato de plasma", "Procedimento estético que utiliza o jato de plasma para promover retração e estímulo de colágeno na região das pálpebras, ajudando a melhorar a aparência da flacidez, linhas finas e excesso de pele. Resultado progressivo, com aspecto mais firme e rejuvenescido."],
  ["jato-de-plasma", "Jato de plasma", "Flacidez · Rejuvenescimento · Estrias", "Procedimento que auxilia no rejuvenescimento e melhora da flacidez, estimulando a renovação da pele e contribuindo para suavizar a aparência de estrias e linhas de expressão, deixando a pele mais firme e uniforme."],
  ["lipo-de-papada", "Lipo de papada", "Enzimática", "Procedimento estético realizado com aplicação de ativos na região abaixo do queixo, auxiliando na redução da gordura localizada e na melhora do contorno facial. O protocolo é personalizado de acordo com a avaliação."],
  ["millium", "Millium", "Remoção", "Procedimento estético para remoção de pequenas bolinhas de queratina que aparecem na pele, deixando a região mais uniforme e com aspecto mais limpo e saudável."],
  ["remocao-de-sinais", "Remoção de", "Sinais", "Procedimento realizado para remoção de sinais, verrugas ou pequenas alterações na pele, sempre após avaliação profissional. O método e o valor são definidos de acordo com cada caso e as características da lesão."],
];

const preenchimentos: Entry[] = [
  ["preenchimento-labial", "Preenchimento", "Labial", "Procedimento realizado com ácido hialurônico para proporcionar mais volume, definição e hidratação aos lábios, valorizando o contorno e mantendo a harmonia e naturalidade do rosto."],
  ["preenchimento-mento", "Preenchimento", "Mento", "Procedimento realizado com ácido hialurônico para melhorar a projeção e o contorno do queixo, proporcionando mais harmonia e equilíbrio ao perfil facial, com resultado natural e personalizado."],
  ["preenchimento-bigodes", "Preenchimento", "Bigodes", "Procedimento realizado com ácido hialurônico para suavizar as linhas ao redor da boca, proporcionando uma aparência mais uniforme, rejuvenescida e natural ao rosto. O objetivo é melhorar o contorno facial e devolver volume à região, respeitando a harmonia e as características de cada pessoa."],
  ["preenchimento-gluteo", "Preenchimento", "Glúteo", "Procedimento realizado com produto injetável para proporcionar mais volume, projeção e contorno aos glúteos, de forma personalizada e de acordo com a avaliação e necessidade de cada pessoa."],
];

const corporal: Entry[] = [
  ["hidrolipoclasia", "Hidrolipoclasia", "Corporal", "Procedimento estético que utiliza aplicação de solução na região tratada, associado ao ultrassom, como parte de protocolos voltados para gordura localizada e definição do contorno corporal."],
  ["lipo-enzimatica", "Lipo enzimática", "Gordura localizada", "Procedimento estético realizado com aplicações localizadas, utilizando ativos específicos para auxiliar na redução de gordura localizada e na melhora do contorno corporal. O protocolo é personalizado de acordo com a região e a avaliação de cada cliente."],
  ["radiofrequencia", "Radiofrequência", "Flacidez · Gordura · Celulite", "Procedimento que utiliza ondas de radiofrequência para promover aquecimento profundo dos tecidos, auxiliando no tratamento da flacidez, celulite e gordura localizada, além de estimular a produção de colágeno e melhorar a aparência e firmeza da pele."],
  ["drenagem-linfatica", "Drenagem", "Linfática", "Massagem suave e direcionada que estimula a circulação linfática, auxilia na redução do inchaço e da retenção de líquidos, proporcionando uma sensação de leveza, relaxamento e bem-estar."],
  ["massagem-modeladora", "Massagem", "Modeladora", "Procedimento realizado com movimentos firmes e direcionados, auxiliando na circulação, redução do inchaço e definição do contorno corporal."],
  ["pumpup", "PumpUp", "Modela · Empina", "Procedimento corporal que utiliza sucção e estímulos mecânicos para auxiliar na modelagem, tonificação e firmeza dos glúteos, proporcionando um efeito de bumbum mais empinado e definido."],
  ["corrente-russa", "Corrente russa", "Flacidez · Contorno corporal", "Procedimento com estímulos elétricos que promove contrações musculares, auxiliando na tonificação e firmeza da pele, além de contribuir para a melhora do aspecto da celulite, gordura localizada e flacidez."],
  ["endermoterapia", "Endermoterapia", "Gordura · Flacidez · Celulite", "Procedimento realizado com aparelho de sucção e massagem mecânica que auxilia na melhora da celulite, gordura localizada e flacidez, favorecendo a circulação e deixando a pele com aspecto mais uniforme e firme."],
  ["crio-em-placas", "Crio em placas", "Gordura · Flacidez · Celulite", "Procedimento que utiliza resfriamento controlado para auxiliar no tratamento da gordura localizada, além de contribuir para a melhora do aspecto da celulite e da flacidez, promovendo uma aparência corporal mais uniforme."],
  ["ultrassom-estetico", "Ultrassom estético", "Gordura · Flacidez", "Procedimento que utiliza ondas ultrassônicas para auxiliar no tratamento de gordura localizada e flacidez, contribuindo para melhorar o contorno corporal e a aparência da pele."],
  ["carboxiterapia", "Carboxiterapia", "Gordura · Estrias · Flacidez · Celulite", "Procedimento que utiliza a aplicação de CO₂ para auxiliar no tratamento de gordura localizada, celulite, estrias e flacidez, promovendo melhora da circulação e da aparência da pele."],
  ["ozonio-gordura-localizada", "Ozônio", "Gordura localizada", "Procedimento estético que utiliza ozônio em protocolo localizado, com objetivo de auxiliar na melhora do contorno corporal e da aparência da região tratada. O tratamento é personalizado conforme avaliação individual."],
  ["microvasos-peim", "Microvasos", "PEIM", "Tratamento indicado para reduzir e eliminar microvasos aparentes, os famosos “vasinhos”, principalmente nas pernas. É realizado com aplicação de substância esclerosante diretamente nos pequenos vasos, promovendo seu fechamento gradual e melhorando a aparência da pele."],
  ["detox-corporal", "Detox", "Corporal", "Procedimento que promove uma sensação de renovação e bem-estar, auxiliando na circulação, retenção de líquidos e aparência da pele."],
  ["ventosaterapia", "Ventosa", "Terapia", "Procedimento realizado com ventosas que promove estímulo da circulação, auxilia no relaxamento muscular e proporciona sensação de alívio e bem-estar."],
  ["botox-sudorese", "Botox", "Sudorese", "Aplicação de toxina botulínica em regiões estratégicas para reduzir a transpiração excessiva, ajudando no controle do suor e proporcionando mais conforto e segurança no dia a dia."],
  ["botox-enxaqueca", "Botox", "Enxaqueca", "Tratamento com aplicação de toxina botulínica em pontos estratégicos, auxiliando na redução da frequência e intensidade das crises de enxaqueca crônica."],
  ["bcaa-injetavel", "Bcaa", "Injetável", "Aplicação de BCAA realizada por via intramuscular, podendo ser aplicada na região da coxa, conforme avaliação e indicação profissional. O protocolo busca auxiliar na recuperação e no suporte à massa muscular."],
];

const ozonioterapia: Entry[] = [
  ["ozonio-olheiras", "Olheiras", "Tratamento com ozônio", "Procedimento que auxilia na melhora da circulação e oxigenação da região, contribuindo para uma aparência mais uniforme, descansada e revitalizada. O protocolo é personalizado de acordo com a avaliação da pele e do tipo de olheira."],
  ["ozonio-linhas-de-expressao", "Linhas de expressão", "Tratamento com ozônio", "Pode ser utilizada como tratamento complementar para melhorar a aparência da pele, promovendo hidratação, viço e aspecto mais uniforme, auxiliando na suavização das linhas finas e na revitalização facial."],
  ["ozonio-maos", "Ozonioterapia", "Nas mãos", "Terapia complementar com ação anti-inflamatória, que pode auxiliar no alívio de desconfortos e na revitalização da pele, contribuindo para uma aparência mais hidratada, uniforme e rejuvenescida."],
  ["ozonio-articular", "Ozônio articular", "Tratamento", "Terapia complementar que pode auxiliar no cuidado das articulações, contribuindo para o alívio de desconfortos, melhora da mobilidade e bem-estar. A indicação é individualizada conforme avaliação profissional."],
  ["ozonio-joelho", "Ozonioterapia", "No joelho", "Terapia complementar que pode auxiliar no alívio de dores e desconfortos nos joelhos, favorecendo a mobilidade e o bem-estar. A indicação deve ser feita após avaliação profissional."],
  ["ozonio-ombro", "Ozônio", "Dores no ombro", "Tratamento complementar que pode auxiliar no alívio de dores e tensões musculares, favorecendo o conforto, a mobilidade e o bem-estar da região dos ombros."],
  ["ozonio-hernia-de-disco", "Ozonioterapia", "Na hérnia de disco", "Terapia complementar que pode auxiliar no controle da dor e inflamação associadas à hérnia de disco, buscando melhorar a mobilidade e o bem-estar do paciente. Deve ser indicada após avaliação profissional."],
  ["ozonio-vaginal", "Ozônio vaginal", "Saúde íntima", "Terapia complementar utilizada em protocolos de saúde íntima e bem-estar vaginal, podendo ser associada ao cuidado de alterações como candidíase e vaginose. A indicação é individualizada após avaliação profissional."],
];

function build(category: CategoryId, entries: Entry[]): Service[] {
  return entries.map(([slug, script, caps, description]) => ({
    slug,
    script,
    caps,
    description,
    category,
    image: imageBySlug.get(slug),
  }));
}

export const services: Service[] = [
  ...build("facial", facial),
  ...build("preenchimentos", preenchimentos),
  ...build("corporal", corporal),
  ...build("ozonioterapia", ozonioterapia),
];

export function servicesByCategory(category: CategoryId): Service[] {
  return services.filter((service) => service.category === category);
}
