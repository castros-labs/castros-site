// Every text of the site, in both languages. The English version has the type of the Portuguese one,
// so a missing translation fails the typecheck (RF-SITE-42).
// In S1 the headline, intro, steps, services and area come from the version published by the Hub.
import { area, ownerName } from '../config/contacts';
import type { Lang, Page } from '../i18n';

/** The device categories of the contracts that the site shows. */
export type DeviceId = 'phone' | 'laptop' | 'tablet' | 'console' | 'smartwatch' | 'other';

interface Item {
  title: string;
  text: string;
}

interface Service {
  id: DeviceId;
  /** Anchor in the services page. */
  slug: string;
  name: string;
  summary: string;
  faults: string[];
}

interface Content {
  nav: Record<Page, string>;
  meta: Record<Page, { title: string; description: string }>;
  ui: {
    skip: string;
    mainNav: string;
    language: string;
    homeLink: string;
    askQuote: string;
    askFreeQuote: string;
    call: string;
    talk: string;
    openChat: string;
    email: string;
    pages: string;
  };
  tagline: string;
  home: {
    headline: [string, string];
    intro: string;
    facts: Item[];
    servicesTitle: string;
    allServices: string;
    stepsTitle: string;
    aboutTitle: string;
    aboutText: string;
    aboutLink: string;
    toolsAlt: string;
  };
  services: { title: string; intro: string; list: Service[] };
  process: { title: string; intro: string; steps: Item[]; faqTitle: string; faq: Item[] };
  about: {
    title: string;
    intro: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    photoAlt: string;
    promisesTitle: string;
    promises: Item[];
  };
  contacts: {
    title: string;
    intro: string;
    delivery: string;
    helpTitle: string;
    help: string;
  };
  form: {
    title: string;
    intro: string;
    name: string;
    contact: string;
    message: string;
    messageHelp: string;
    /** Followed by the link to the privacy page. */
    consent: string;
    consentLink: string;
    send: string;
    sending: string;
    errors: { name: string; contact: string; message: string; consent: string };
    sentTitle: string;
    sentText: string;
    /** Closed, or the day is full. */
    refused: string;
    /** No connection. */
    failed: string;
    /** An answer was lost: the message may have arrived. */
    unsure: string;
    whatsapp: string;
  };
  privacy: { title: string; intro: string; sections: { title: string; paragraphs: string[] }[]; updated: string };
  closing: Item;
}

const pt = (area: string): Content => ({
  nav: {
    home: 'Início',
    services: 'Serviços',
    process: 'Como funciona',
    about: 'Sobre',
    contacts: 'Contactos',
    privacy: 'Privacidade',
  },
  meta: {
    home: {
      title: 'castro’s · Reparação de equipamentos eletrónicos',
      description:
        `Reparação de telemóveis, portáteis, tablets, consolas e outros equipamentos eletrónicos em ${area}. Orçamentos gratuitos.`,
    },
    services: {
      title: 'Serviços · castro’s',
      description:
        'O que reparamos: ecrãs, baterias, conectores de carga, aquecimento, lentidão e muito mais, em todo o tipo de equipamentos eletrónicos.',
    },
    process: {
      title: 'Como funciona · castro’s',
      description:
        'Do primeiro contacto à entrega: diagnóstico e orçamento gratuitos, reparação e 90 dias de garantia.',
    },
    about: {
      title: 'Sobre · castro’s',
      description: 'O que é o castro’s e como trabalhamos: gosto por eletrónica e conversa clara.',
    },
    contacts: {
      title: 'Contactos · castro’s',
      description: `Fale connosco por WhatsApp, telefone ou e-mail. Recolha e entrega em ${area}.`,
    },
    privacy: {
      title: 'Privacidade · castro’s',
      description: 'Que dados guardamos quando nos envia uma mensagem, para quê e durante quanto tempo.',
    },
  },
  ui: {
    skip: 'Saltar para o conteúdo',
    mainNav: 'Principal',
    language: 'Língua',
    homeLink: 'castro’s, página inicial',
    askQuote: 'Pedir orçamento',
    askFreeQuote: 'Pedir orçamento gratuito',
    call: 'Ligar',
    talk: 'Falar no WhatsApp',
    openChat: 'Abrir conversa',
    email: 'E-mail',
    pages: 'Páginas',
  },
  tagline: 'Reparação de equipamentos eletrónicos',
  home: {
    headline: ['Avariou?', 'Nós reparamos.'],
    intro:
      'Telemóveis, portáteis, tablets, consolas e todo o tipo de equipamentos eletrónicos. Os orçamentos são sempre gratuitos.',
    facts: [
      { title: 'Orçamento gratuito', text: 'Sem compromisso' },
      { title: '90 dias de garantia', text: 'Na reparação feita' },
      { title: 'Preço antes de reparar', text: 'Só avançamos com o seu sim' },
      { title: 'Recolha e entrega', text: `${area}` },
    ],
    servicesTitle: 'O que reparamos',
    allServices: 'Ver todos os serviços',
    stepsTitle: 'Do primeiro contacto à entrega',
    aboutTitle: 'Reparar antes de deitar fora',
    aboutText:
      'O castro’s nasceu do gosto por eletrónica e por dar mais anos de vida às coisas.',
    aboutLink: 'Conhecer o castro’s',
    toolsAlt: 'Pontas de precisão para abrir equipamentos eletrónicos',
  },
  services: {
    title: 'Serviços',
    intro:
      'Reparamos todo o tipo de equipamentos eletrónicos. Estes são os pedidos mais comuns: se o seu não estiver aqui, pergunte na mesma.',
    list: [
      {
        id: 'phone',
        slug: 'telemoveis',
        name: 'Telemóveis',
        summary: 'Ecrã, bateria, conector de carga',
        faults: [
          'Ecrã partido ou sem imagem',
          'Bateria que dura pouco',
          'Não carrega',
          'Câmara, som ou microfone',
          'Tampa traseira',
          'Contacto com água',
        ],
      },
      {
        id: 'laptop',
        slug: 'portateis',
        name: 'Portáteis',
        summary: 'Lentidão, aquecimento, ecrã, teclado',
        faults: [
          'Aquecimento e ventoinha',
          'Limpeza e pasta térmica',
          'Ecrã, teclado ou bateria',
          'Troca para SSD e memória',
          'Não liga ou não arranca',
          'Conector de carga',
        ],
      },
      {
        id: 'tablet',
        slug: 'tablets',
        name: 'Tablets',
        summary: 'Vidro, ecrã, bateria',
        faults: ['Vidro ou ecrã partido', 'Bateria', 'Conector de carga', 'Botões e som'],
      },
      {
        id: 'console',
        slug: 'consolas',
        name: 'Consolas e comandos',
        summary: 'Leitura, aquecimento, analógicos',
        faults: [
          'Aquecimento e ruído',
          'Entrada HDMI',
          'Comandos com analógicos a falhar',
          'Não liga ou não lê jogos',
        ],
      },
      {
        id: 'smartwatch',
        slug: 'smartwatches',
        name: 'Smartwatches',
        summary: 'Vidro, bateria',
        faults: ['Vidro partido', 'Bateria', 'Não carrega ou não liga'],
      },
      {
        id: 'other',
        slug: 'outros',
        name: 'Outros equipamentos',
        summary: 'Computadores, som e muito mais',
        faults: [
          'Computadores de secretária',
          'Colunas e auscultadores',
          'Pequenos equipamentos eletrónicos',
          'Não está na lista? Pergunte',
        ],
      },
    ],
  },
  process: {
    title: 'Como funciona',
    intro: 'Sabe sempre o que tem o equipamento e quanto custa, antes de decidir.',
    steps: [
      {
        title: 'Conte-nos a avaria',
        text: 'Por WhatsApp, telefone ou e-mail. Uma fotografia ajuda.',
      },
      {
        title: 'Diagnóstico gratuito',
        text: 'Quando a avaria não é evidente, vemos o equipamento antes de dar um valor.',
      },
      {
        title: 'Orçamento sem compromisso',
        text: 'Só avançamos depois de aceitar o preço.',
      },
      {
        title: 'Reparação e garantia',
        text: 'Recebe o equipamento reparado, com 90 dias de garantia.',
      },
    ],
    faqTitle: 'Perguntas frequentes',
    faq: [
      {
        title: 'O orçamento paga-se?',
        text: 'Não. O diagnóstico e o orçamento são sempre gratuitos, mesmo que decida não reparar.',
      },
      {
        title: 'Dizem-me logo o preço?',
        text: 'Quando a avaria é fácil de identificar, podemos dar-lhe um valor no primeiro contacto. Nos outros casos, precisamos de fazer primeiro o diagnóstico.',
      },
      {
        title: 'E se não tiver reparação?',
        text: 'Explicamos porquê e devolvemos o equipamento, sem custos.',
      },
      {
        title: 'Como entrego o equipamento?',
        text: `Pode trazê-lo ou combinar a recolha e a entrega em ${area}. Conforme a distância, pode haver uma taxa de deslocação, que lhe dizemos antes.`,
      },
      {
        title: 'Tenho de fazer cópia de segurança?',
        text: 'Sim, se o equipamento ainda ligar. Guarde os seus dados antes de o entregar.',
      },
      {
        title: 'O que cobre a garantia?',
        text: 'A reparação feita, durante 90 dias depois da entrega. Se a mesma avaria voltar, vemos o equipamento e, confirmada a garantia, tratamos dela sem custos.',
      },
    ],
  },
  about: {
    title: 'Sobre o castro’s',
    intro: 'Gosto por eletrónica, trabalho cuidado e conversa clara.',
    heading: 'Reparar é quase sempre melhor do que trocar',
    lead: 'Muitos equipamentos são postos de lado por causa de uma única peça.',
    paragraphs: [
      'O castro’s repara equipamentos eletrónicos por gosto. Cada um é aberto, visto com calma e tratado como se fosse nosso.',
      'Explicamos o que encontrámos em palavras simples, dizemos o preço antes de começar e, quando não vale a pena reparar, também o dizemos.',
    ],
    photoAlt: 'Mãos a reparar o interior de um portátil',
    promisesTitle: 'Com o que pode contar',
    promises: [
      { title: 'Clareza', text: 'Recebe um diagnóstico de antes e outro de depois da reparação.' },
      { title: 'Garantia', text: '90 dias na reparação feita.' },
      { title: 'Recolha e entrega', text: `Em ${area}, a combinar.` },
    ],
  },
  contacts: {
    title: 'Fale connosco',
    intro: 'O WhatsApp é a forma mais rápida. Pode enviar logo fotografias da avaria.',
    delivery:
      'Traga o equipamento ou combine connosco a recolha e a entrega. Se houver taxa de deslocação, dizemos-lhe antes.',
    helpTitle: 'O que ajuda no primeiro contacto',
    help: 'Marca e modelo, o que deixou de funcionar e quando começou. Se houver danos visíveis, uma fotografia.',
  },
  form: {
    title: 'Envie-nos uma mensagem',
    intro: 'Respondemos para o contacto que deixar. Se for urgente, use o WhatsApp ou ligue.',
    name: 'Nome',
    contact: 'E-mail ou telemóvel',
    message: 'Mensagem',
    messageHelp: 'Até 1000 caracteres. Não escreva palavras-passe nem códigos de desbloqueio.',
    consent: 'Li e aceito a',
    consentLink: 'política de privacidade',
    send: 'Enviar mensagem',
    sending: 'A enviar…',
    errors: {
      name: 'Escreva o seu nome.',
      contact: 'Escreva um e-mail ou um número de telefone válido. Se o número não for português, comece por + e o indicativo.',
      message: 'Escreva a sua mensagem.',
      consent: 'Para enviar, tem de aceitar a política de privacidade.',
    },
    sentTitle: 'Mensagem enviada',
    sentText: 'Obrigado. Respondemos assim que possível.',
    refused: 'Neste momento não conseguimos receber mensagens por aqui. O seu texto não se perdeu: pode enviá-lo por WhatsApp.',
    failed: 'Não foi possível enviar. Verifique a ligação à Internet e tente de novo, ou envie por WhatsApp.',
    unsure: 'Não conseguimos confirmar o envio, mas a mensagem pode já ter chegado. Se quiser ter a certeza, envie-a também por WhatsApp.',
    whatsapp: 'Enviar por WhatsApp',
  },
  privacy: {
    title: 'Privacidade',
    intro: 'Este site não usa cookies nem segue as suas visitas. Só guardamos o que nos envia pelo formulário de contacto.',
    sections: [
      {
        title: 'Quem é o responsável',
        paragraphs: [`${ownerName}, que faz as reparações da castro’s. O contacto está no fim desta página.`],
      },
      {
        title: 'Que dados guardamos',
        paragraphs: [
          'Quando envia uma mensagem, guardamos o nome, o e-mail ou o número de telefone, o texto, a língua da página e a data.',
        ],
      },
      {
        title: 'Para que servem',
        paragraphs: [
          'Só para responder à sua mensagem, com o consentimento que dá ao assinalar a caixa do formulário. Pode retirá-lo a qualquer momento.',
          'Não enviamos publicidade, nem vendemos ou cedemos os seus dados.',
        ],
      },
      {
        title: 'Onde ficam',
        paragraphs: [
          'As mensagens ficam no Firebase, um serviço da Google, em servidores na União Europeia, e só o responsável as pode ler. A Google pode registar dados técnicos, como o endereço IP, para manter o serviço seguro.',
          'Se respondermos por e-mail ou WhatsApp, ou se nos contactar por aí, a conversa fica também nesse serviço.',
        ],
      },
      {
        title: 'Durante quanto tempo',
        paragraphs: ['Apagamos as mensagens do formulário ao fim de 90 dias, ou antes, se nos pedir.'],
      },
      {
        title: 'Os seus direitos',
        paragraphs: [
          'Pode pedir para ver, corrigir ou apagar os seus dados. Basta escrever para o e-mail abaixo.',
          'Se achar que não os tratámos bem, pode apresentar queixa à Comissão Nacional de Proteção de Dados (cnpd.pt).',
        ],
      },
    ],
    updated: 'Atualizado em 22/12/2026.',
  },
  closing: {
    title: 'Tem um equipamento avariado?',
    text: 'Diga-nos o que se passa. O orçamento é gratuito e, se não for possível reparar, informamos sem custos.',
  },
});

const en = (area: string): Content => ({
  nav: {
    home: 'Home',
    services: 'Services',
    process: 'How it works',
    about: 'About',
    contacts: 'Contact',
    privacy: 'Privacy',
  },
  meta: {
    home: {
      title: 'castro’s · Electronics repair',
      description:
        `Repair of phones, laptops, tablets, consoles and other electronic devices in ${area}. Free quotes.`,
    },
    services: {
      title: 'Services · castro’s',
      description:
        'What we repair: screens, batteries, charging ports, overheating, slow computers and much more, in all kinds of electronic devices.',
    },
    process: {
      title: 'How it works · castro’s',
      description:
        'From first contact to delivery: free diagnosis and quote, repair and a 90-day guarantee.',
    },
    about: {
      title: 'About · castro’s',
      description: 'What castro’s is and how we work: a love of electronics and plain talking.',
    },
    contacts: {
      title: 'Contact · castro’s',
      description:
        `Talk to us on WhatsApp, by phone or by e-mail. Pick-up and delivery in ${area}.`,
    },
    privacy: {
      title: 'Privacy · castro’s',
      description: 'What we keep when you send us a message, what for and for how long.',
    },
  },
  ui: {
    skip: 'Skip to content',
    mainNav: 'Main',
    language: 'Language',
    homeLink: 'castro’s, home page',
    askQuote: 'Get a quote',
    askFreeQuote: 'Get a free quote',
    call: 'Call',
    talk: 'Chat on WhatsApp',
    openChat: 'Open chat',
    email: 'E-mail',
    pages: 'Pages',
  },
  tagline: 'Electronics repair',
  home: {
    headline: ['Broken?', 'We fix it.'],
    intro:
      'Phones, laptops, tablets, consoles and all kinds of electronic devices. Quotes are always free.',
    facts: [
      { title: 'Free quote', text: 'No obligation' },
      { title: '90-day guarantee', text: 'On the repair we made' },
      { title: 'Price before repair', text: 'We only start when you say yes' },
      { title: 'Pick-up and delivery', text: `${area}` },
    ],
    servicesTitle: 'What we repair',
    allServices: 'See all services',
    stepsTitle: 'From first contact to delivery',
    aboutTitle: 'Repair it before you bin it',
    aboutText: 'castro’s grew out of a love of electronics and of making things last longer.',
    aboutLink: 'Meet castro’s',
    toolsAlt: 'Precision bits for opening electronic devices',
  },
  services: {
    title: 'Services',
    intro:
      'We repair all kinds of electronic devices. These are the most common requests: if yours is not here, ask us anyway.',
    list: [
      {
        id: 'phone',
        slug: 'phones',
        name: 'Phones',
        summary: 'Screen, battery, charging port',
        faults: [
          'Broken or blank screen',
          'Battery drains quickly',
          'Does not charge',
          'Camera, sound or microphone',
          'Back cover',
          'Water damage',
        ],
      },
      {
        id: 'laptop',
        slug: 'laptops',
        name: 'Laptops',
        summary: 'Slowness, overheating, screen, keyboard',
        faults: [
          'Overheating and fan noise',
          'Cleaning and thermal paste',
          'Screen, keyboard or battery',
          'SSD and memory upgrades',
          'Does not turn on or start',
          'Charging port',
        ],
      },
      {
        id: 'tablet',
        slug: 'tablets',
        name: 'Tablets',
        summary: 'Glass, screen, battery',
        faults: ['Broken glass or screen', 'Battery', 'Charging port', 'Buttons and sound'],
      },
      {
        id: 'console',
        slug: 'consoles',
        name: 'Consoles and controllers',
        summary: 'Discs, overheating, sticks',
        faults: [
          'Overheating and noise',
          'HDMI port',
          'Controllers with stick drift',
          'Does not turn on or read games',
        ],
      },
      {
        id: 'smartwatch',
        slug: 'smartwatches',
        name: 'Smartwatches',
        summary: 'Glass, battery',
        faults: ['Broken glass', 'Battery', 'Does not charge or turn on'],
      },
      {
        id: 'other',
        slug: 'other',
        name: 'Other devices',
        summary: 'Computers, audio and much more',
        faults: [
          'Desktop computers',
          'Speakers and headphones',
          'Small electronic devices',
          'Not on the list? Ask us',
        ],
      },
    ],
  },
  process: {
    title: 'How it works',
    intro: 'You always know what is wrong and how much it costs before you decide.',
    steps: [
      {
        title: 'Tell us what is wrong',
        text: 'On WhatsApp, by phone or by e-mail. A photo helps.',
      },
      {
        title: 'Free diagnosis',
        text: 'When the fault is not obvious, we look at the device before giving a price.',
      },
      { title: 'Quote with no obligation', text: 'We only start after you accept the price.' },
      {
        title: 'Repair and guarantee',
        text: 'You get your device back repaired, with a 90-day guarantee.',
      },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        title: 'Do I pay for the quote?',
        text: 'No. The diagnosis and the quote are always free, even if you decide not to repair.',
      },
      {
        title: 'Will you tell me the price right away?',
        text: 'When the fault is easy to identify, we can give you a price at first contact. Otherwise, we need to do the diagnosis first.',
      },
      {
        title: 'What if it cannot be repaired?',
        text: 'We explain why and return the device, at no cost.',
      },
      {
        title: 'How do I hand over the device?',
        text: `You can bring it or arrange pick-up and delivery in ${area}. Depending on the distance there may be a travel fee, which we tell you beforehand.`,
      },
      {
        title: 'Do I need to make a backup?',
        text: 'Yes, if the device still turns on. Save your data before handing it over.',
      },
      {
        title: 'What does the guarantee cover?',
        text: 'The repair we made, for 90 days after delivery. If the same fault comes back, we check the device and, once the guarantee is confirmed, fix it at no cost.',
      },
    ],
  },
  about: {
    title: 'About castro’s',
    intro: 'A love of electronics, careful work and plain talking.',
    heading: 'Repairing is almost always better than replacing',
    lead: 'Many devices are put aside because of a single part.',
    paragraphs: [
      'castro’s repairs electronic devices for the love of it. Each one is opened, looked at calmly and treated as if it were our own.',
      'We explain what we found in simple words, give you the price before we start and, when a repair is not worth it, we say so too.',
    ],
    photoAlt: 'Hands repairing the inside of a laptop',
    promisesTitle: 'What you can count on',
    promises: [
      { title: 'Clarity', text: 'You get a diagnosis from before and another from after the repair.' },
      { title: 'Guarantee', text: '90 days on the repair we made.' },
      { title: 'Pick-up and delivery', text: `In ${area}, by arrangement.` },
    ],
  },
  contacts: {
    title: 'Talk to us',
    intro: 'WhatsApp is the fastest way. You can send photos of the fault straight away.',
    delivery:
      'Bring the device or arrange pick-up and delivery with us. If there is a travel fee, we tell you beforehand.',
    helpTitle: 'What helps at first contact',
    help: 'Brand and model, what stopped working and when it started. If there is visible damage, a photo.',
  },
  form: {
    title: 'Send us a message',
    intro: 'We reply to the contact you leave. If it is urgent, use WhatsApp or call.',
    name: 'Name',
    contact: 'E-mail or phone',
    message: 'Message',
    messageHelp: 'Up to 1000 characters. Do not write passwords or unlock codes.',
    consent: 'I have read and accept the',
    consentLink: 'privacy policy',
    send: 'Send message',
    sending: 'Sending…',
    errors: {
      name: 'Write your name.',
      contact: 'Write a valid e-mail or phone number. If the number is not Portuguese, start with + and the country code.',
      message: 'Write your message.',
      consent: 'To send, you need to accept the privacy policy.',
    },
    sentTitle: 'Message sent',
    sentText: 'Thank you. We will reply as soon as we can.',
    refused: 'We cannot receive messages here right now. Your text is not lost: you can send it on WhatsApp.',
    failed: 'It was not possible to send. Check your Internet connection and try again, or send it on WhatsApp.',
    unsure: 'We could not confirm that it was sent, but the message may have arrived. To be sure, send it on WhatsApp too.',
    whatsapp: 'Send on WhatsApp',
  },
  privacy: {
    title: 'Privacy',
    intro: 'This site uses no cookies and does not track your visits. We only keep what you send us with the contact form.',
    sections: [
      {
        title: 'Who is responsible',
        paragraphs: [`${ownerName}, who does the repairs at castro’s. The contact is at the end of this page.`],
      },
      {
        title: 'What we keep',
        paragraphs: [
          'When you send a message, we keep your name, your e-mail or phone number, the text, the language of the page and the date.',
        ],
      },
      {
        title: 'What it is for',
        paragraphs: [
          'Only to reply to your message, with the consent you give by ticking the box in the form. You can withdraw it at any time.',
          'We send no advertising, and we do not sell or give away your data.',
        ],
      },
      {
        title: 'Where it is kept',
        paragraphs: [
          'Messages are kept in Firebase, a Google service, on servers in the European Union, and only the person responsible can read them. Google may record technical data, such as the IP address, to keep the service secure.',
          'If we reply by e-mail or WhatsApp, or if you contact us there, the conversation also stays in that service.',
        ],
      },
      {
        title: 'For how long',
        paragraphs: ['We delete the messages of the form after 90 days, or sooner if you ask us.'],
      },
      {
        title: 'Your rights',
        paragraphs: [
          'You can ask to see, correct or delete your data. Just write to the e-mail below.',
          'If you think we did not handle it well, you can complain to the Portuguese data protection authority, CNPD (cnpd.pt).',
        ],
      },
    ],
    updated: 'Updated on 22/12/2026.',
  },
  closing: {
    title: 'Got a broken device?',
    text: 'Tell us what is going on. The quote is free and, if it cannot be repaired, we let you know at no cost.',
  },
});

export const content: Record<Lang, Content> = { pt: pt(area.pt), en: en(area.en) };
