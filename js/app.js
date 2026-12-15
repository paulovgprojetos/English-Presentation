(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const screens = $$('.screen');
  const introAudio = $('#introAudio');
  const chapterGrid = $('#chapterGrid');
  const chapterContent = $('#chapterContent');
  const toast = $('#toast');
  let currentChapter = 0;
  let selectedPresenter = 'Paulo';
  let toastTimer = 0;
  let introFallbackTimer = 0;

  const chapters = [
    { number: '01', theme: 'basics', title: 'What Is Streaming?', short: 'The technology behind instant access.', accent: '#e50914', image: 'assets/netflix/stranger-things.webp' },
    { number: '02', theme: 'history', title: 'The History of Streaming', short: 'From early internet media to everyday life.', accent: '#b8b8b8', image: 'assets/youtube/thumb-sobra.webp' },
    { number: '03', theme: 'netflix', title: 'Movies & TV Shows', short: 'Netflix and on-demand entertainment.', accent: '#e50914', image: 'assets/netflix/wednesday.webp' },
    { number: '04', theme: 'youtube', title: 'Video Streaming', short: 'YouTube, creators and live video.', accent: '#ff0033', image: 'assets/youtube/thumb-marvel.webp' },
    { number: '05', theme: 'spotify', title: 'Music Streaming', short: 'Spotify, playlists and music discovery.', accent: '#1ed760', image: 'assets/spotify/jazz-vibes.webp' },
    { number: '06', theme: 'xbox', title: 'Game Streaming', short: 'Xbox Game Pass and Cloud Gaming.', accent: '#107c10', image: 'assets/xbox/forza-horizon-5.webp' },
    { number: '07', theme: 'other', title: 'Other Types of Streaming', short: 'Live, sports, podcasts and free TV.', accent: '#5ca6b8', image: 'assets/youtube/thumb-football.webp' },
    { number: '08', theme: 'insights', title: 'Streaming Today', short: 'Audience data, benefits and challenges.', accent: '#5898ec', image: 'assets/netflix/netflix-home-reference.webp' },
    { number: '09', theme: 'future', title: 'The Future of Streaming', short: 'What may come next?', accent: '#8b70d8', image: 'assets/spotify/night-visions-imagine-dragons.webp' }
  ];

  const rankData = [
    { name: 'YouTube', value: 15.8, color: '#ff0033', note: 'Main YouTube service' },
    { name: 'Netflix', value: 7.7, color: '#e50914', note: 'Netflix' },
    { name: 'Disney Streaming', value: 4.8, color: '#5f75c9', note: 'Disney+, ESPN+ and Hulu SVOD' },
    { name: 'Prime Video', value: 4.2, color: '#20a8e0', note: 'Amazon Prime Video' },
    { name: 'The Roku Channel', value: 2.9, color: '#7d55d9', note: 'The Roku Channel' },
    { name: 'Paramount Streaming', value: 2.3, color: '#3c8bc7', note: 'Paramount+ and Pluto TV' },
    { name: 'Tubi', value: 1.9, color: '#7c36db', note: 'Tubi' },
    { name: 'Peacock', value: 1.6, color: '#e1a43b', note: 'Peacock' },
    { name: 'Warner Bros. Discovery', value: 1.4, color: '#4a75b7', note: 'Discovery+ and HBO Max SVOD' }
  ];

  const sources = {
    rfc: ['RFC 9317 — Operational Considerations for Streaming Media', 'https://www.rfc-editor.org/rfc/rfc9317.html'],
    netflixStory: ['Netflix — The Story of Netflix', 'https://about.netflix.com/en/leadership'],
    netflixLaunch: ['Netflix — Instant watching introduced (January 16, 2007)', 'https://about.netflix.com/en/news/netflix-offers-subscribers-the-option-of-instantly-watching-movies-on-their'],
    netflixRecs: ['Netflix Help — How recommendations work', 'https://help.netflix.com/en/node/100639'],
    youtubeStory: ['YouTube Blog — YouTube at 15', 'https://blog.youtube/news-and-events/youtube-at-15-my-personal-journey/'],
    youtubeMoney: ['YouTube Help — How creators earn money', 'https://support.google.com/youtube/answer/72857?hl=en'],
    youtubeLive: ['YouTube Help — Learn about live streams', 'https://support.google.com/youtube/answer/15270973?hl=en'],
    youtubeRanking: ['vidIQ — Top 10 most subscribed YouTube channels (snapshot: December 14, 2026)', 'https://vidiq.com/youtube-stats/top/10/'],
    spotifyStory: ['Spotify Newsroom — A visual history', 'https://newsroom.spotify.com/spotify-timeline/'],
    spotifyAbout: ['Spotify Support — What is Spotify?', 'https://support.spotify.com/uk/article/what-is-spotify/'],
    spotifyRecs: ['Spotify — Understanding recommendations', 'https://www.spotify.com/to/safetyandprivacy/understanding-recommendations'],
    xboxPass: ['Xbox Wire — Game Pass launches (June 1, 2017)', 'https://news.xbox.com/en-us/2017/05/24/xbox-game-pass-launches-june-1-with-100-games-early-access-for-gold-members-starts-today-3/'],
    xboxCloud: ['Xbox Wire — Cloud Gaming launches with Game Pass Ultimate (September 2020)', 'https://news.xbox.com/en-us/2020/09/14/cloud-gaming-with-xbox-game-pass-ultimate/'],
    xboxBrazil: ['Xbox Wire — Cloud gaming comes to Brazil (2021 launch)', 'https://news.xbox.com/en-us/2021/09/30/xbox-cloud-gaming-launches-in-australia-brazil-japan-and-mexico/'],
    nielsen: ['Nielsen — The Gauge, August 2026', 'https://www.nielsen.com/news-center/2026/tv-viewing-cools-off-in-nielsens-august-gauge-reports-as-sports-take-a-breather-and-school-resumes/'],
    twitchLive: ['Twitch Help — What is live streaming?', 'https://help.twitch.tv/s/article/how-do-i-stream-faq?language=en_US'],
    daznAbout: ['DAZN — About the sports streaming service', 'https://www.dazn.com/pt-BR/help/articles/16173719210909-sobre-o-dazn'],
    plutoAbout: ['Pluto TV — About the free streaming TV service', 'https://pluto.tv/about-us'],
    applePodcasts: ['Apple Podcasts — Listening on the web', 'https://podcasters.apple.com/support/5462-apple-podcasts-available-on-the-web'],
    fastDefinition: ['IAB — TV and video classification guide (FAST definition)', 'https://s3.amazonaws.com/media.mediapost.com/uploads/IAB_2024_video_ad_spend.pdf#page=39']
  };

  const scriptNotes = {
    basics: {
      en: `Streaming is a way of delivering digital content through the internet while we are using it. Instead of downloading the entire file before playing it, our device receives small pieces of data and starts playback as soon as it has enough information. This is why we can press play on a movie, song or live video almost immediately.\n\nThe process has a few steps. First, the content is stored on servers and prepared in different quality levels. Then, the app requests the data. A small amount is temporarily stored in a buffer, which helps playback continue smoothly. If the internet connection becomes slower or faster, adaptive bitrate technology can change the quality of the stream.\n\nStreaming is not the same as downloading. With streaming, we access the content as it arrives. With downloading, we save a copy on the device and can usually use it later without an internet connection. The main idea is simple: streaming gives us access without making us wait for the complete file.`,
      pt: `Streaming é a transmissão progressiva de conteúdo pela internet. O aparelho recebe pequenos trechos e começa a reproduzir antes de receber o arquivo inteiro. O buffer guarda temporariamente alguns segundos para evitar interrupções. A qualidade pode mudar conforme a velocidade da conexão. Download, por outro lado, salva o arquivo para uso posterior.`
    },
    history: {
      en: `Streaming did not appear overnight. It became practical as internet connections, compression, servers and personal devices improved. In 1997, Netflix was created with a different idea: renting DVDs by mail. Its online DVD store opened in 1998.\n\nIn 2005, YouTube made it easier for ordinary people to upload and share videos. The first video, called “Me at the zoo”, was uploaded on April 23, 2005. In January 2007, Netflix introduced instant viewing on computers. In October 2008, Spotify launched in several European countries and changed the way many people accessed recorded music.\n\nGaming followed another path. Xbox Game Pass became available to the public in June 2017 as a game subscription. In September 2020, Xbox Cloud Gaming began to roll out with Game Pass Ultimate in selected markets. These milestones show how streaming expanded from media playback to a broader entertainment model. Faster broadband and connected devices made the change possible.`,
      pt: `A linha do tempo mostra diferentes etapas: Netflix começou com aluguel de DVDs; YouTube popularizou o compartilhamento de vídeos; Netflix passou a transmitir filmes em 2007; Spotify chegou ao mercado em 2008; e o Game Pass trouxe a assinatura de jogos em 2017. O cloud gaming ampliou esse modelo em 2020.`
    },
    netflix: {
      en: `Netflix is a subscription-based video streaming service. It offers movies, television series, documentaries and original productions that people can watch on connected devices. The company was founded in 1997 by Reed Hastings and Marc Randolph. At first, it focused on renting DVDs by mail. Its online DVD rental store opened in 1998.\n\nA major transformation happened on January 16, 2007, when Netflix introduced instant viewing on computers. This changed the service from a physical rental business into an internet entertainment platform. Later, Netflix invested in original productions and expanded internationally.\n\nHow does it work? Netflix stores and delivers video through internet-connected servers. When a member chooses a title, the app requests the video and playback begins while more data continues to arrive. The service also personalizes its home page. According to Netflix, its recommendation system can consider viewing history, ratings, similar members’ tastes and information about titles.\n\nThe business is based mainly on subscriptions. Available titles and features can vary by country and plan. Netflix shows how streaming changed television: viewers choose the title and the time, instead of following a fixed broadcast schedule.`,
      pt: `A Netflix surgiu em 1997 como aluguel de DVDs pelo correio. Em 2007, lançou a reprodução instantânea pela internet. Hoje oferece filmes, séries e produções próprias por assinatura. A plataforma usa dados de visualização e informações dos títulos para personalizar recomendações. O catálogo e alguns recursos variam por região e plano.`
    },
    youtube: {
      en: `YouTube is a video-sharing and streaming platform. It is different from a traditional television channel because people, companies, journalists, musicians and creators can upload their own videos. Users can watch long videos, short-form videos called Shorts, and live broadcasts.\n\nYouTube was registered as a website on February 14, 2005. Its founders wanted to make it easier for people to share videos online. The first video, “Me at the zoo”, was uploaded on April 23, 2005. It was a short recording made by co-founder Jawed Karim at the San Diego Zoo.\n\nThe platform works in two directions. Creators upload a video, and YouTube processes it so it can be played on different devices and connection speeds. Viewers discover content through search, subscriptions, recommendations and shared links. Live streaming adds real-time video and chat.\n\nYouTube also created an economy for creators. Eligible channels can earn money through advertising, channel memberships, viewer payments during live streams, shopping and revenue connected to YouTube Premium. This makes YouTube both an entertainment service and a place where people build communities and businesses.\n\nA subscriber ranking shows the size of a channel's subscribed audience, but it is not the same as monthly views or watch time. In this December 14, 2026 snapshot, MrBeast is first, followed by T-Series and Cocomelon. The list also shows that YouTube is used by individual creators, music companies, television brands and children's entertainment channels. Subscriber figures are rounded and can change every day.`,
      pt: `O YouTube é uma plataforma de compartilhamento e transmissão de vídeos. Foi registrado em fevereiro de 2005 e o primeiro vídeo, “Me at the zoo”, foi publicado em abril daquele ano. Além de vídeos tradicionais, oferece Shorts e lives. Criadores podem monetizar conteúdo por anúncios, membros, recursos ao vivo e outras ferramentas quando atendem aos requisitos. O ranking de inscritos mostra o tamanho da audiência inscrita, não visualizações mensais nem tempo assistido. O retrato de 14 de dezembro de 2026 coloca MrBeast, T-Series e Cocomelon nas três primeiras posições. Os números são arredondados e mudam diariamente.`
    },
    spotify: {
      en: `Spotify is an audio streaming service for music, podcasts and other audio content. The company was founded in April 2006 by Daniel Ek and Martin Lorentzon. It launched in October 2008 in Finland, France, Norway, Spain, Sweden and the United Kingdom.\n\nInstead of buying each song separately, listeners can access a large catalogue through an app. Spotify's service is based on music and content licensing agreements. The free experience is supported by advertising, while Premium plans offer additional features. Exact features can vary by country and plan.\n\nSpotify is also about discovery. People can create playlists, follow artists and save albums. Recommendations use a combination of editorial choices and technology that looks at listening preferences. Spotify is available on phones, computers, tablets, speakers, cars and smart TVs. Spotify Connect can move playback between compatible devices.\n\nThe player below is a demonstration using a local audio file. It shows the basic idea of pressing play, pausing, moving through a track and continuing to listen without downloading a new file during the presentation.`,
      pt: `O Spotify foi fundado em 2006 e lançado em outubro de 2008 em seis países europeus. É um serviço de áudio que reúne músicas e podcasts. Seu modelo combina uma versão gratuita com anúncios e planos Premium. Playlists e recomendações ajudam o usuário a descobrir conteúdo. O player da apresentação demonstra a reprodução de uma faixa local.`
    },
    xbox: {
      en: `Xbox Game Pass is a gaming subscription. Instead of buying every game separately, members can access a changing library of titles while their subscription and the relevant game availability allow it. The service launched to the public on June 1, 2017, with more than 100 games in its initial catalogue.\n\nIt is important to understand the difference between Game Pass and cloud gaming. Game Pass is the subscription and catalogue. Many games can be downloaded and run directly on a console or PC. Cloud gaming is a way to play selected games that are running on powerful remote servers. The server sends video and audio to the player, while the player's controller inputs travel back through the internet.\n\nXbox announced a public preview of Project xCloud in 2019. Cloud gaming with Game Pass Ultimate began rolling out in selected markets in September 2020. It later expanded to Brazil. Cloud gaming can make games available on more devices, but it depends on a stable connection. Network delay, image quality and input response are important because games are interactive.`,
      pt: `Game Pass é uma assinatura que dá acesso a uma biblioteca de jogos. O serviço foi lançado em junho de 2017 com mais de 100 títulos. Cloud Gaming é diferente: o jogo roda em um servidor remoto, que transmite imagem e som enquanto os comandos do controle voltam pela internet. Isso amplia os dispositivos possíveis, mas exige conexão estável e baixa latência.`
    },
    other: {
      en: `Streaming is not limited to films, series, music and games. There are several other formats, and each one is designed for a different kind of experience.

The first example is live streaming. Platforms such as Twitch and YouTube Live transmit audio and video in real time. Viewers can watch an event as it happens and interact through live chat. This is common for gaming, concerts, news, classes and online communities. Unlike on-demand video, the audience does not choose any point in a finished programme at the start; people join a broadcast that is happening now.

Sports streaming is another important category. Services such as DAZN offer live matches and events as well as replays and highlights. Sports are especially interesting because broadcasting rights can change from one country to another. A service may show a competition in one territory but not in another.

There is also FAST, which means Free Ad-Supported Streaming Television. Services such as Pluto TV offer internet television channels for free, supported by advertising. The experience can feel similar to traditional television because viewers can select a channel and watch a programme that is already in progress. Many FAST services also include movies and shows on demand.

Finally, podcasts and audiobooks are streamed as spoken-audio content. Apps such as Apple Podcasts let listeners browse shows and play episodes on the web or on mobile devices. Some podcasts are episodic, which means they can be heard in almost any order. Others are serial and are designed to be followed from the first episode to the last. These examples show that streaming is a delivery method used across many areas of digital life.`,
      pt: `Além de filmes, vídeos, músicas e jogos, existem outras modalidades. Live streaming transmite áudio e vídeo em tempo real, como lives na Twitch. Streaming esportivo oferece partidas ao vivo, reprises e melhores momentos, com direitos de transmissão que variam por país. FAST significa Free Ad-Supported Streaming Television: canais de TV gratuitos pela internet, financiados por anúncios, como Pluto TV. Podcasts e audiobooks também podem ser reproduzidos por streaming sob demanda. Podcasts podem ser episódicos (ouvidos em qualquer ordem) ou seriados (com sequência).`
    },
    insights: {
      en: `Streaming has changed entertainment because it is convenient, flexible and available on many devices. People can watch, listen or play at home or while travelling. They can discover new content through recommendations and access large catalogues without collecting physical media. For creators, streaming platforms can provide a global audience and new ways to earn money.\n\nThere are also disadvantages. Several subscriptions can become expensive. A stable internet connection is important, and mobile streaming can use a lot of data. A title may disappear when a licence ends or a catalogue changes. In cloud gaming, network delay can affect how quickly a game responds.\n\nThe chart uses Nielsen's August 2026 measurement of total U.S. television viewing. It is not a global ranking and it does not count subscribers. It shows the percentage of all TV viewing time attributed to each service or service group. YouTube reached 15.8%, while Netflix reached 7.7%. This is one useful way to compare viewing on television sets, but it does not describe every device or every country.`,
      pt: `Streaming oferece praticidade, variedade e acesso em vários dispositivos, mas pode gerar várias assinaturas, exigir boa internet e consumir dados. Catálogos podem mudar por licenças. O gráfico usa dados Nielsen de agosto de 2026 sobre participação no tempo total de TV nos EUA, não número de assinantes nem audiência mundial.`
    },
    future: {
      en: `Streaming will probably continue to change as technology and audience habits evolve. Recommendation systems may become more personal, while artificial intelligence can help people search, summarize and discover content. Live events, sports, podcasts and interactive formats may become more important.\n\nCloud gaming may also expand the idea of what a device can do. A television, tablet or phone could become a screen for a game running somewhere else. At the same time, services will need to improve network performance, protect personal information and create fair ways to support artists and creators.\n\nThe future is not only about higher video quality or more content. It is also about choice, access, cost and control. Streaming changed the way we watch, listen and play because it moved entertainment closer to the internet and closer to our daily routines. Thank you for listening to my presentation.`,
      pt: `O futuro pode trazer recomendações mais personalizadas, IA para busca e descoberta, mais eventos ao vivo e evolução do cloud gaming. Os serviços também precisarão lidar com desempenho de rede, privacidade, custos e remuneração de criadores. A ideia central é que streaming ampliou a escolha de quando, onde e como consumir entretenimento.`
    }
  };

  function showScreen(id) {
    screens.forEach(screen => {
      const active = screen.id === id;
      screen.classList.toggle('is-active', active);
      screen.setAttribute('aria-hidden', String(!active));
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function notify(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  function enterProfiles() {
    const button = $('#titleContinue');
    button.disabled = true;
    button.innerHTML = '<span class="loading-dot"></span> OPENING…';
    introAudio.pause();
    introAudio.currentTime = 0;
    introAudio.muted = false;
    const continueToProfiles = () => {
      clearTimeout(introFallbackTimer);
      showScreen('profileScreen');
      button.disabled = false;
      button.innerHTML = 'START EXPERIENCE <span>→</span>';
      introAudio.removeEventListener('ended', continueToProfiles);
    };
    introAudio.addEventListener('ended', continueToProfiles, { once: true });
    introAudio.play().then(() => {
      introFallbackTimer = setTimeout(continueToProfiles, 5200);
    }).catch(() => {
      notify('Sound was blocked. You can continue without it.');
      setTimeout(continueToProfiles, 450);
    });
  }

  function sourceLinks(keys) {
    if (!keys || keys.length === 0) return '';
    return `<div class="source-list"><span class="source-label">SOURCES</span>${keys.map(key => `<a href="${sources[key][1]}" target="_blank" rel="noopener noreferrer">${sources[key][0]} ↗</a>`).join('')}</div>`;
  }

  function speakerNotes(theme) {
    const notes = scriptNotes[theme];
    return `<details class="speaker-notes"><summary><span class="notes-icon">✎</span><span><b>Presenter notes</b><small>English speaking script + Portuguese study guide</small></span><span class="notes-chevron">＋</span></summary><div class="notes-content"><section><h4>WHAT TO SAY IN ENGLISH</h4>${notes.en.split('\n\n').map(p => `<p>${p}</p>`).join('')}</section><section class="translation"><h4>PORTUGUESE STUDY GUIDE</h4><p>${notes.pt}</p></section></div></details>`;
  }

  function vocabulary(items) {
    return `<section class="vocabulary-section"><div class="section-kicker">ENGLISH VOCABULARY</div><div class="vocabulary-list">${items.map(([term, meaning]) => `<span class="vocab-item"><b>${term}</b><small>${meaning}</small></span>`).join('')}</div></section>`;
  }

  function learningFooter(theme, keys, words) {
    return `${vocabulary(words)}${speakerNotes(theme)}${sourceLinks(keys)}`;
  }

  function chapterHeading(kicker, title, text, badge = '') {
    return `<div class="lesson-heading"><p class="lesson-eyebrow">${kicker}</p><h1>${title}</h1><p>${text}</p>${badge ? `<span class="lesson-badge">${badge}</span>` : ''}</div>`;
  }

  function renderBasics() {
    return `<div class="learning-page basics-page">
      ${chapterHeading('CHAPTER 01 · THE BASICS', 'What exactly is <em>streaming?</em>', 'Streaming is the continuous delivery of digital audio or video over the internet. Playback can begin before the complete file arrives.')}
      <section class="process-card"><div class="process-title"><span>WHAT HAPPENS WHEN YOU PRESS PLAY?</span><small>SIMPLIFIED STREAMING PROCESS</small></div><div class="process-steps"><article><i>01</i><b>CONTENT SERVER</b><p>The movie, song or game is stored and prepared for delivery.</p></article><span class="process-arrow">→</span><article><i>02</i><b>DATA IN SMALL PARTS</b><p>Your app requests short segments through the internet.</p></article><span class="process-arrow">→</span><article><i>03</i><b>BUFFER</b><p>Your device temporarily holds a little data to keep playback smooth.</p></article><span class="process-arrow">→</span><article><i>04</i><b>PLAYBACK</b><p>You watch or listen while the next segments continue to arrive.</p></article></div></section>
      <div class="content-grid two-col"><article class="info-card"><span class="card-index">A · THE DEFINITION</span><h2>Access, not ownership</h2><p>Streaming gives you access to content through a service. The media is delivered as you use it, instead of requiring a full download before playback.</p><p>Examples include watching a series on Netflix, listening to a song on Spotify or watching a live event on YouTube.</p></article><article class="info-card"><span class="card-index">B · THE TECHNOLOGY</span><h2>Buffering and quality</h2><p>A <b>buffer</b> stores a small amount of upcoming media. <b>Adaptive bitrate streaming</b> can select a higher or lower quality depending on available bandwidth and device conditions.</p><p>This helps reduce interruptions, but a weak connection can still cause buffering or lower image quality.</p></article></div>
      <section class="compare-section"><div><p class="section-kicker">STREAMING VS. DOWNLOADING</p><h2>Two ways to access digital media</h2></div><div class="compare-grid"><article class="compare-card streaming"><span class="compare-symbol">▶</span><h3>Streaming</h3><p>Playback starts while data is arriving. An internet connection is normally needed during playback.</p><b>PLAY AS IT ARRIVES</b></article><article class="compare-card download"><span class="compare-symbol">↓</span><h3>Downloading</h3><p>The file is saved to your device. Once downloaded, it can usually be played offline.</p><b>SAVE BEFORE PLAYING</b></article></div></section>
      <div class="takeaway-band"><b>KEY IDEA</b><p>Streaming does not mean “no data is downloaded”. It means the content is transferred progressively and played before the entire file is received.</p></div>
      ${learningFooter('basics', ['rfc'], [['on demand','sob demanda'],['buffer','armazenamento temporário'],['bandwidth','largura de banda'],['bitrate','taxa de bits'],['latency','latência']])}
    </div>`;
  }

  function renderHistory() {
    const events = [
      ['1997–1998', 'Netflix begins with DVDs', 'Netflix is founded in 1997. Its online DVD rental store opens in April 1998.'],
      ['2005', 'YouTube is born', 'The website is registered in February. “Me at the zoo”, the first video, is uploaded in April.'],
      ['2007', 'Netflix starts streaming', 'Netflix introduces instant movie and TV viewing on computers on January 16.'],
      ['2008', 'Spotify launches', 'Spotify launches in six European markets in October, after being founded in 2006.'],
      ['2017', 'Game Pass arrives', 'Xbox Game Pass becomes generally available on June 1 with more than 100 games.'],
      ['2020–2021', 'Cloud gaming expands', 'Xbox Cloud Gaming rolls out with Game Pass Ultimate, then reaches Brazil.']
    ];
    return `<div class="learning-page history-page">
      ${chapterHeading('CHAPTER 02 · THE EVOLUTION', 'From physical media to <em>instant access.</em>', 'Streaming grew as broadband internet, smartphones, smart TVs and cloud infrastructure became more common.')}
      <section class="history-timeline">${events.map((e, i) => `<article class="history-event"><div class="timeline-year">${e[0]}</div><div class="timeline-dot"><i></i></div><div class="timeline-copy"><span>0${i + 1}</span><h3>${e[1]}</h3><p>${e[2]}</p></div></article>`).join('')}</section>
      <div class="content-grid three-col"><article class="info-card"><span class="card-index">THE NETWORK</span><h2>Faster connections</h2><p>Broadband and Wi-Fi made it easier to receive larger media files continuously, with less waiting than older dial-up connections.</p></article><article class="info-card"><span class="card-index">THE DEVICE</span><h2>More screens</h2><p>Smartphones, connected televisions, tablets and consoles made streaming available in more places.</p></article><article class="info-card"><span class="card-index">THE BUSINESS</span><h2>New models</h2><p>Subscriptions, advertising, creator monetization and digital game libraries changed how entertainment is sold.</p></article></div>
      <div class="takeaway-band"><b>THE BIG TRANSFORMATION</b><p>Entertainment moved from physical media and fixed schedules toward on-demand services that work across connected devices.</p></div>
      ${learningFooter('history', ['netflixStory','netflixLaunch','youtubeStory','spotifyStory','xboxPass','xboxCloud'], [['broadband','internet de banda larga'],['milestone','marco histórico'],['on-demand','sob demanda'],['connected device','dispositivo conectado'],['cloud','nuvem']])}
    </div>`;
  }

  function platformNav(logo, items, variant) {
    return `<header class="platform-nav ${variant}-nav"><img class="platform-nav-logo" src="${logo}" alt="${variant} logo"><nav>${items.map((it, i) => `<span class="${i === 0 ? 'selected' : ''}">${it}</span>`).join('')}</nav><div class="platform-nav-actions"><span class="nav-search">⌕</span><span class="nav-bell">◉</span><span class="nav-profile">P</span></div></header>`;
  }

  function renderNetflix() {
    return `<div class="platform-experience netflix-experience">
      <div class="netflix-app">
        ${platformNav('assets/branding/netflix-wordmark-transparent.png', ['Home','TV Shows','Movies','New & Popular','My List'], 'netflix')}
        <section class="netflix-hero" aria-label="Featured Netflix series: Cobra Kai"><img class="netflix-hero-image" src="assets/netflix/cobra-kai-hero.webp" alt="Cobra Kai cast and karate tournament"><div class="netflix-hero-overlay"></div><div class="netflix-hero-copy"><span class="netflix-series-label">N <b>NETFLIX SERIES</b></span><p>FEATURED SERIES</p><h1>Cobra Kai</h1><p class="netflix-hero-desc">A new generation discovers karate, rivalry and the lessons behind the fight.</p><div><span class="netflix-play-chip">▶ Play</span><span class="netflix-info-chip">ⓘ More info</span></div></div><span class="netflix-age">HD · 4K · SUBTITLES</span></section>
        <section class="netflix-rows"><h2>Popular examples</h2><div class="netflix-poster-row"><article><img src="assets/netflix/stranger-things.webp" alt="Stranger Things"><b>Stranger Things</b></article><article><img src="assets/netflix/wednesday.webp" alt="Wednesday"><b>Wednesday</b></article><article><img src="assets/netflix/squid-game.webp" alt="Squid Game"><b>Squid Game</b></article></div></section>
      </div>
      <div class="platform-learning netflix-learning">
        <div class="platform-learning-head"><span class="platform-dot"></span><span>NETFLIX · MOVIES & TV SHOWS</span><small>THE VIDEO-ON-DEMAND MODEL</small></div>
        <h2>From DVD rentals to <em>global streaming.</em></h2>
        <p class="platform-lead">Netflix is a subscription-based service where people watch films, series and documentaries on internet-connected devices.</p>
        <div class="content-grid three-col"><article class="info-card"><span class="card-index">01 · WHAT IS IT?</span><h3>On-demand video</h3><p>Members choose a title from a catalogue and play it when they want. They can pause, resume and watch on supported screens.</p></article><article class="info-card"><span class="card-index">02 · HOW DID IT START?</span><h3>1997 → 2007</h3><p>Founded in 1997, Netflix first rented DVDs by mail. Its online DVD store opened in 1998. In January 2007, it introduced instant viewing on computers.</p></article><article class="info-card"><span class="card-index">03 · HOW DOES IT WORK?</span><h3>Servers + recommendations</h3><p>Video is delivered over the internet. Netflix also ranks titles and personalizes rows using signals such as viewing history, ratings and information about each title.</p></article></div>
        <section class="platform-fact-row"><div><b>BUSINESS MODEL</b><p>Subscription plans fund access to licensed titles and Netflix productions. Available titles and features can differ by region and plan.</p></div><div><b>WHY IT CHANGED TV</b><p>Viewers are no longer limited to a fixed broadcast schedule. They choose what to watch and when to watch it.</p></div></section>
        ${learningFooter('netflix', ['netflixStory','netflixLaunch','netflixRecs'], [['subscription','assinatura'],['catalogue','catálogo'],['on-demand','sob demanda'],['recommendation','recomendação'],['licensed content','conteúdo licenciado']])}
      </div>
    </div>`;
  }

  function renderYouTube() {
    const videos = [
      ['assets/youtube/thumb-sobra.webp', 'A story everyone is talking about', 'Entertainment · Video essay'],
      ['assets/youtube/thumb-football.webp', 'Football, analysis and live reactions', 'Sports · Live and replay'],
      ['assets/youtube/thumb-marvel.webp', 'Movie reviews and creator opinions', 'Movies · Creator channel']
    ];
    return `<div class="platform-experience youtube-experience">
      <div class="youtube-app">
        <header class="youtube-topbar"><button class="yt-menu-button" aria-label="Menu">☰</button><div class="youtube-logo"><img src="assets/logos/youtube.webp" alt=""><b>YouTube</b><sup>BR</sup></div><div class="yt-searchbox"><span>Search</span><b>⌕</b></div><span class="yt-mic">●</span><div class="yt-top-icons"><span>＋ Create</span><span>♧</span><span class="nav-profile">P</span></div></header>
        <div class="youtube-app-layout"><aside class="youtube-sidebar"><div class="yt-side-active">⌂ <span>Home</span></div><div>▣ <span>Shorts</span></div><div>▤ <span>Subscriptions</span></div><hr><b>You <span>›</span></b><div>◷ <span>History</span></div><div>▤ <span>Playlists</span></div><div>◉ <span>Your videos</span></div><div>◉ <span>Liked videos</span></div><hr><small>EXPLORE</small><div>♬ <span>Music</span></div><div>🎮 <span>Gaming</span></div><div>⌁ <span>Live</span></div></aside>
          <main class="youtube-feed"><div class="yt-filter-row"><b>All</b><span>Music</span><span>Gaming</span><span>Live</span><span>News</span><span>Sports</span><span>Recently uploaded</span></div><div class="yt-feed-heading"><div><p>VIDEO STREAMING</p><h1>Watch. Create. Share.</h1><span>From personal videos to global live events.</span></div><span class="yt-live-tag">● LIVE + ON DEMAND</span></div><div class="yt-video-grid">${videos.map(v => `<article><img src="${v[0]}" alt="${v[1]}"><h3>${v[1]}</h3><p>${v[2]}</p></article>`).join('')}</div></main>
        </div>
      </div>
      <div class="platform-learning youtube-learning">
        <div class="platform-learning-head"><span class="platform-dot"></span><span>YOUTUBE · VIDEO STREAMING</span><small>USER-GENERATED CONTENT + LIVE VIDEO</small></div>
        <h2>A platform where <em>everyone can publish.</em></h2>
        <p class="platform-lead">YouTube combines video-on-demand, short videos, live streaming and social interaction in one platform.</p>
        <div class="content-grid three-col"><article class="info-card"><span class="card-index">01 · WHAT IS IT?</span><h3>Video sharing</h3><p>Users watch, upload, comment on and share videos. The platform includes professional productions and content made by individuals.</p></article><article class="info-card"><span class="card-index">02 · HOW DID IT START?</span><h3>2005 · “Me at the zoo”</h3><p>YouTube was registered in February 2005. Its first video was uploaded on April 23, 2005, by co-founder Jawed Karim at the San Diego Zoo.</p></article><article class="info-card"><span class="card-index">03 · HOW DOES IT WORK?</span><h3>Upload → process → play</h3><p>Creators upload videos. YouTube processes them for different devices and connection speeds. Viewers discover them through search, subscriptions and recommendations.</p></article></div>
        <section class="platform-fact-row"><div><b>LIVE STREAMING</b><p>Live broadcasts send video in real time. Viewers can interact through live chat, reactions and other features.</p></div><div><b>CREATOR ECONOMY</b><p>Eligible creators can earn through ads, channel memberships, Super Chat, shopping and YouTube Premium revenue.</p></div></section>
        <section class="youtube-top-ranking" aria-labelledby="ytTopTitle">
          <div class="yt-ranking-heading"><div><p class="yt-ranking-kicker">GLOBAL SNAPSHOT · DECEMBER 14, 2026</p><h2 id="ytTopTitle">The world's <em>Top 10</em> YouTube channels</h2><p>Ranked by public subscriber count. The first three use the images supplied for this presentation.</p></div><span class="yt-ranking-badge">MOST SUBSCRIBED</span></div>
          <div class="yt-top-three">
            <article class="yt-top-card yt-first"><div class="yt-top-photo"><img src="assets/youtube/top-mrbeast.webp" alt="MrBeast at The Tonight Show" loading="lazy"></div><span class="yt-top-rank">#1</span><div class="yt-top-info"><small>UNITED STATES · ENTERTAINMENT</small><h3>MrBeast</h3><b>530M <small>subscribers</small></b></div></article>
            <article class="yt-top-card yt-second"><div class="yt-top-photo yt-tseries-photo"><img src="assets/youtube/top-tseries.webp" alt="T-Series logo" loading="lazy"></div><span class="yt-top-rank">#2</span><div class="yt-top-info"><small>INDIA · MUSIC</small><h3>T-Series</h3><b>317M <small>subscribers</small></b></div></article>
            <article class="yt-top-card yt-third"><div class="yt-top-photo yt-cocomelon-photo"><img src="assets/youtube/top-cocomelon.webp" alt="Cocomelon logo" loading="lazy"></div><span class="yt-top-rank">#3</span><div class="yt-top-info"><small>UNITED STATES · CHILDREN'S MUSIC</small><h3>Cocomelon</h3><b>203M <small>subscribers</small></b></div></article>
          </div>
          <div class="yt-rest-heading"><h3>Places 4–10</h3><span>CHANNEL · SUBSCRIBERS</span></div>
          <div class="yt-top-list">
            <div><span>04</span><b>SET India</b><strong>190M</strong></div>
            <div><span>05</span><b>Vlad and Niki</b><strong>151M</strong></div>
            <div><span>06</span><b>Stokes Twins</b><strong>151M</strong></div>
            <div><span>07</span><b>Kids Diana Show</b><strong>139M</strong></div>
            <div><span>08</span><b>KIMPRO</b><strong>135M</strong></div>
            <div><span>09</span><b>Like Nastya</b><strong>134M</strong></div>
            <div><span>10</span><b>Alejo Igoa</b><strong>127M</strong></div>
          </div>
          <p class="yt-ranking-note">Source: vidIQ, daily ranking snapshot from December 14, 2026. Subscriber counts are rounded public figures and may change. This is a ranking of channels, not individual people; it is not a ranking of monthly views or watch time.</p>
        </section>
        ${learningFooter('youtube', ['youtubeStory','youtubeMoney','youtubeLive','youtubeRanking'], [['creator','criador de conteúdo'],['upload','enviar arquivo'],['livestream','transmissão ao vivo'],['channel','canal'],['monetization','monetização'],['subscriber','inscrito'],['watch time','tempo assistido']])}
      </div>
    </div>`;
  }

  function renderSpotify() {
    return `<div class="platform-experience spotify-experience">
      <div class="spotify-app">
        <aside class="spotify-sidebar">
          <img class="spotify-sidebar-logo" src="assets/branding/spotify-wordmark-transparent.png" alt="Spotify">
          <div class="spotify-sidebar-links"><b>⌂ Home</b><span>⌕ Search</span></div>
          <div class="spotify-library">
            <div><b>Your Library</b><span>＋</span></div>
            <small>Playlists · Artists · Albums</small>
            <article><img src="assets/spotify/jazz-vibes.webp" alt="Jazz Vibes playlist cover"><div><b>Jazz Vibes</b><small>Playlist · Relax & focus</small></div></article>
          </div>
        </aside>
        <main class="spotify-main">
          <header class="spotify-topbar"><span>‹</span><span>›</span><div class="spotify-search">⌕ <small>What do you want to play?</small></div><span class="spotify-install">Install app</span><span class="spotify-avatar">P</span></header>
          <section class="spotify-feature spotify-album-feature"><img src="assets/spotify/californication-red-hot-chili-peppers.webp" alt="Californication by Red Hot Chili Peppers album cover"><div><p>ALBUM SPOTLIGHT</p><h1>Californication</h1><span>Red Hot Chili Peppers · 1999</span></div></section>
          <div class="spotify-main-actions"><button class="spotify-big-play" id="spotifyHeroPlay" type="button" aria-label="Play Sweet Child O' Mine">▶</button><span>Discover albums and playlists</span></div>
          <h2>Albums & playlists</h2>
          <div class="spotify-playlist-grid spotify-album-grid">
            <article><img src="assets/spotify/californication-red-hot-chili-peppers.webp" alt="Californication album cover"><b>Californication</b><small>Red Hot Chili Peppers · 1999</small></article>
            <article><img src="assets/spotify/new-jersey-bon-jovi.webp" alt="New Jersey album cover"><b>New Jersey</b><small>Bon Jovi · 1988</small></article>
            <article><img src="assets/spotify/mtv-unplugged-nirvana.webp" alt="MTV Unplugged in New York album cover"><b>MTV Unplugged in New York</b><small>Nirvana · 1994</small></article>
            <article><img src="assets/spotify/night-visions-imagine-dragons.webp" alt="Night Visions album cover"><b>Night Visions</b><small>Imagine Dragons · 2012</small></article>
            <article><img src="assets/spotify/jazz-vibes.webp" alt="Jazz Vibes playlist cover"><b>Jazz Vibes</b><small>Playlist · Relax and focus</small></article>
          </div>
          <div class="spotify-track-list"><div class="track-list-heading"><span>#</span><span>Title</span><span>Album / collection</span><span>◷</span></div><div class="track-row"><span>1</span><span class="track-title-cell"><img src="assets/spotify/appetite-for-destruction-cover.webp" alt="Appetite for Destruction album cover"><span><b>Sweet Child O' Mine</b><small>Guns N' Roses</small></span></span><span>Appetite for Destruction · 1987</span><span>5:03</span><button id="spotifyTrackPlay" type="button" aria-label="Play Sweet Child O' Mine">▶</button></div></div>
        </main>
        <div class="spotify-now-playing">
          <div class="spotify-current-track"><img src="assets/spotify/appetite-for-destruction-cover.webp" alt="Appetite for Destruction album cover"><div class="now-playing-title"><b>Sweet Child O' Mine</b><small>Guns N' Roses</small></div><button class="now-playing-like" id="spotifyLike" type="button" aria-label="Save Sweet Child O' Mine" aria-pressed="false">♡</button></div>
          <div class="spotify-center-player"><div class="spotify-controls"><button id="spotifyPlay" type="button" aria-label="Play or pause">▶</button></div><div class="spotify-track-progress"><span id="spotifyElapsed">0:00</span><input id="spotifySeek" type="range" min="0" max="303" value="0" aria-label="Track progress" style="--progress:0%"><span id="spotifyDuration">5:03</span></div></div>
          <div class="spotify-volume-control"><span aria-hidden="true">◖))</span><input id="spotifyVolume" type="range" min="0" max="1" step="0.01" value="0.72" aria-label="Volume" style="--progress:72%"></div>
        </div>
        <audio id="spotifyAudio" preload="metadata" src="assets/audio/sweet-child-o-mine.mp3"></audio>
      </div>
      <div class="platform-learning spotify-learning">
        <div class="platform-learning-head"><span class="platform-dot"></span><span>SPOTIFY · MUSIC & AUDIO STREAMING</span><small>PRESS PLAY IN THE PLAYER ABOVE</small></div>
        <h2>Music without <em>the physical collection.</em></h2>
        <p class="platform-lead">Spotify gives listeners access to a large catalogue of music, podcasts and other audio content through connected devices.</p>
        <div class="content-grid three-col"><article class="info-card"><span class="card-index">01 · WHAT IS IT?</span><h3>Audio on demand</h3><p>Listeners can search for songs, albums, artists and podcasts. They can create playlists, save favourites and move playback between compatible devices.</p></article><article class="info-card"><span class="card-index">02 · HOW DID IT START?</span><h3>2006 → 2008</h3><p>Spotify was founded in April 2006 by Daniel Ek and Martin Lorentzon. It launched in October 2008 in six European markets.</p></article><article class="info-card"><span class="card-index">03 · HOW DOES IT WORK?</span><h3>Licences + discovery</h3><p>Spotify offers licensed audio through apps. Recommendations combine editorial curation and technology that learns from listening preferences.</p></article></div>
        <section class="platform-fact-row"><div><b>BUSINESS MODEL</b><p>A free, advertising-supported experience and paid Premium plans. Features can vary by country and plan.</p></div><div><b>WHY PLAYLISTS MATTER</b><p>Playlists organise music by mood, activity, artist or personal taste. They also help listeners discover new tracks.</p></div></section>
        ${learningFooter('spotify', ['spotifyStory','spotifyAbout','spotifyRecs'], [['playlist','lista de reprodução'],['catalogue','catálogo'],['licensing','licenciamento'],['recommendation','recomendação'],['ad-supported','com suporte de anúncios']])}
      </div>
    </div>`;
  }

  function renderXbox() {
    return `<div class="platform-experience xbox-experience">
      <div class="xbox-app">
        <aside class="xbox-sidebar"><img src="assets/logos/game-pass-square.webp" alt="Game Pass" class="xbox-sidebar-logo"><div class="xbox-side-active">⌂ <span>Home</span></div><div>▣ <span>Game Pass</span></div><div>▤ <span>My Library</span></div><div>☁ <span>Cloud Gaming</span></div><div>▧ <span>Store</span></div><div class="xbox-sidebar-bottom">RECENTLY PLAYED</div><small>Forza Horizon 5</small><small>Halo Infinite</small></aside>
        <main class="xbox-main"><header class="xbox-topbar"><span>‹</span><div>⌕ <small>Search games, add-ons and more</small></div><span class="xbox-mode">▣ XBOX MODE</span><span class="xbox-profile">P</span></header><section class="xbox-hero"><div><p>GAME PASS · DISCOVER</p><h1>Find your<br>next game.</h1><span>A growing library of games to explore with a membership.</span><button type="button">EXPLORE THE LIBRARY</button></div><img src="assets/xbox/forza-horizon-5.webp" alt="Forza Horizon 5 cover"></section><div class="xbox-library-title"><div><small>YOUR NEXT ADVENTURE</small><h2>Explore the library</h2></div><span>VIEW ALL GAMES →</span></div><div class="xbox-game-grid"><article><img src="assets/xbox/forza-horizon-5.webp" alt="Forza Horizon 5"><b>Forza Horizon 5</b><small>Racing</small></article><article><img src="assets/xbox/halo-infinite.webp" alt="Halo Infinite"><b>Halo Infinite</b><small>Action</small></article><article><img src="assets/xbox/game-pass-catalog-reference.webp" alt="Game Pass catalogue"><b>More from Game Pass</b><small>Game library</small></article></div><section class="xbox-cloud-banner"><span>☁</span><div><b>CLOUD GAMING</b><p>Selected games can be streamed from remote servers to compatible devices.</p></div><strong>PLAY FROM THE CLOUD</strong></section></main>
      </div>
      <div class="platform-learning xbox-learning">
        <div class="platform-learning-head"><span class="platform-dot"></span><span>XBOX GAME PASS · GAMING</span><small>SUBSCRIPTION VS. CLOUD GAMING</small></div>
        <h2>More games. More ways <em>to play.</em></h2>
        <p class="platform-lead">Game Pass is a gaming subscription. Cloud Gaming is a delivery technology that lets selected games run on remote servers and stream to a device.</p>
        <div class="content-grid three-col"><article class="info-card"><span class="card-index">01 · WHAT IS IT?</span><h3>A game library</h3><p>Members can access a changing library of games while their plan and each title's availability allow it. The catalogue can include console and PC games.</p></article><article class="info-card"><span class="card-index">02 · HOW DID IT START?</span><h3>June 1, 2017</h3><p>Xbox Game Pass became generally available with more than 100 games. It introduced a subscription model for a library of console titles.</p></article><article class="info-card"><span class="card-index">03 · HOW DOES CLOUD PLAY WORK?</span><h3>Server → screen → controller</h3><p>The game runs on a remote server. Video and audio are sent to the player, while controller inputs travel back through the internet.</p></article></div>
        <section class="gamepass-vs-cloud"><article><b>GAME PASS</b><h3>The subscription</h3><p>Provides access to a catalogue of games. Many titles can be downloaded and run locally on a supported console or PC.</p></article><span>≠</span><article><b>CLOUD GAMING</b><h3>The delivery method</h3><p>The game runs remotely and is streamed to a compatible device. A stable connection and low latency are important.</p></article></section>
        <section class="platform-fact-row"><div><b>KEY ADVANTAGE</b><p>Cloud gaming can make selected games accessible on more devices without installing the full game locally.</p></div><div><b>MAIN LIMITATION</b><p>Network delay can affect control response. Image quality and performance depend on connection, device and location.</p></div></section>
        ${learningFooter('xbox', ['xboxPass','xboxCloud','xboxBrazil'], [['subscription','assinatura'],['game library','biblioteca de jogos'],['cloud gaming','jogos na nuvem'],['remote server','servidor remoto'],['latency','latência']])}
      </div>
    </div>`;
  }

  function renderRankingBars(target, compact = false) {
    if (!target) return;
    const rows = compact ? rankData.slice(0, 4) : rankData;
    target.innerHTML = rows.map((item, i) => `<div class="rank-row"><div class="rank-row-heading"><span class="rank-num">${String(i + 1).padStart(2, '0')}</span><b>${item.name}</b><strong>${item.value.toFixed(1)}%</strong></div><div class="rank-track"><i style="width:${(item.value / 15.8) * 100}%;background:${item.color}"></i></div>${compact ? '' : `<small>${item.note}</small>`}</div>`).join('');
  }

  function renderOtherTypes() {
    return `<div class="learning-page other-types-page">
      ${chapterHeading('CHAPTER 07 · BEYOND THE MAIN PLATFORMS', 'Streaming has <em>many formats.</em>', 'The same delivery technology can support live communities, sports, free television channels and spoken-audio content.')}
      <div class="other-types-intro"><span class="other-types-intro-mark">MORE THAN ON-DEMAND</span><p>Some services let us choose a finished title. Others connect us to something happening right now, or recreate the channel-surfing experience of traditional TV.</p></div>
      <div class="other-type-grid">
        <article class="other-type-card live-type"><div class="other-type-top"><span class="other-type-icon">●</span><span class="other-type-tag">REAL TIME</span></div><p class="other-type-label">01 · LIVE STREAMING</p><h2>Watch it <em>as it happens.</em></h2><p>Live streaming sends audio and video over the internet in real time. Viewers can join a broadcast, write in chat and react while the event is happening.</p><div class="other-examples"><b>EXAMPLES</b><span>Twitch</span><span>YouTube Live</span><span>Instagram Live</span></div><small class="other-note">Common for gaming, concerts, news, classes and community events.</small></article>
        <article class="other-type-card sports-type"><div class="other-type-top"><span class="other-type-icon">◉</span><span class="other-type-tag">LIVE + REPLAY</span></div><p class="other-type-label">02 · SPORTS & EVENTS</p><h2>Every moment, <em>from anywhere.</em></h2><p>Sports streaming delivers matches and events live, with replays, highlights and related programmes. Access depends on broadcasting rights, which can differ by country.</p><div class="other-examples"><b>EXAMPLES</b><span>DAZN</span><span>ESPN</span><span>F1 TV</span></div><small class="other-note">A service may offer a competition in one territory but not in another.</small></article>
        <article class="other-type-card fast-type"><div class="other-type-top"><span class="other-type-icon">▤</span><span class="other-type-tag">FREE + ADS</span></div><p class="other-type-label">03 · FAST TELEVISION</p><h2>TV channels, <em>online.</em></h2><p>FAST means Free Ad-Supported Streaming Television. It offers internet-based channels at no subscription cost to viewers; advertising helps pay for the service.</p><div class="other-examples"><b>EXAMPLES</b><span>Pluto TV</span><span>Tubi</span><span>Samsung TV Plus</span></div><small class="other-note">Many services combine scheduled channels with movies and shows on demand.</small></article>
        <article class="other-type-card audio-type"><div class="other-type-top"><span class="other-type-icon">♫</span><span class="other-type-tag">SPOKEN AUDIO</span></div><p class="other-type-label">04 · PODCASTS & AUDIOBOOKS</p><h2>Stories you can <em>listen to.</em></h2><p>Spoken-audio platforms stream interviews, news, educational programmes and narrated books. Listeners can play episodes on demand and continue across devices.</p><div class="other-examples"><b>EXAMPLES</b><span>Apple Podcasts</span><span>Audible</span><span>Amazon Music</span></div><small class="other-note">Podcasts may be episodic or serial, depending on how each show is organised.</small></article>
      </div>
      <section class="other-models"><div><p class="section-kicker">HOW ARE THESE SERVICES FUNDED?</p><h2>Different formats, <em>different business models.</em></h2><p>Streaming describes how content is delivered. It does not automatically tell us whether a service is free or paid.</p></div><div class="other-model-list"><article><b>SVOD</b><span>Subscription Video on Demand</span><small>Pay a recurring fee to access a catalogue.</small></article><article><b>AVOD / FAST</b><span>Advertising-supported video</span><small>Watch free or lower-cost content with ads.</small></article><article><b>PPV</b><span>Pay-per-view</span><small>Pay separately for a specific event or programme.</small></article></div></section>
      <div class="takeaway-band"><b>KEY IDEA</b><p>Streaming can be live or on demand, visual or audio, free with advertising or paid by subscription. The format and business model are two different things.</p></div>
      ${learningFooter('other', ['twitchLive','daznAbout','plutoAbout','fastDefinition','applePodcasts'], [['live stream','transmissão ao vivo'],['real time','tempo real'],['broadcasting rights','direitos de transmissão'],['ad-supported','financiado por anúncios'],['on demand','sob demanda'],['episodic','episódico'],['serial','em sequência']])}
    </div>`;
  }

  function renderInsights() {
    return `<div class="learning-page insights-page">
      ${chapterHeading('CHAPTER 08 · AUDIENCE & IMPACT', 'Which platforms do people <em>watch most?</em>', 'A real audience snapshot helps us understand the scale of streaming — but the metric and region matter.')}
      <section class="nielsen-card"><div class="nielsen-heading"><div><span class="nielsen-brand">NIELSEN · THE GAUGE</span><h2>Share of total U.S. TV viewing</h2><p>August 2026 · Total day · Persons 2+</p></div><div class="nielsen-month">AUG<br><b>2026</b></div></div><div class="nielsen-chart" id="fullRanking"></div><div class="chart-axis"><span>0%</span><span>4%</span><span>8%</span><span>12%</span><span>16%</span></div><p class="chart-footnote">This is a U.S. television viewing share, not a worldwide ranking, subscriber count or total viewing across phones and computers. Disney includes Disney+, ESPN+ and Hulu SVOD; Paramount includes Paramount+ and Pluto TV; Warner Bros. Discovery includes Discovery+ and HBO Max SVOD.</p><a class="nielsen-source" href="${sources.nielsen[1]}" target="_blank" rel="noopener">SOURCE: NIELSEN, THE GAUGE — AUGUST 2026 ↗</a></section>
      <div class="content-grid two-col impact-grid"><article class="info-card positive"><span class="card-index">THE BENEFITS</span><h3>What streaming makes easier</h3><ul><li>On-demand access across devices.</li><li>Large catalogues and content discovery.</li><li>New opportunities for creators and publishers.</li><li>Flexible ways to watch, listen and play.</li></ul></article><article class="info-card caution"><span class="card-index">THE CHALLENGES</span><h3>What users should consider</h3><ul><li>Several subscriptions can add up.</li><li>A reliable internet connection is important.</li><li>Licensed content can leave a catalogue.</li><li>Cloud gaming is sensitive to latency.</li></ul></article></div>
      <div class="takeaway-band"><b>HOW TO READ THE CHART</b><p>YouTube accounts for 15.8% of U.S. TV viewing in this measurement, while Netflix accounts for 7.7%. This does not mean YouTube has twice as many subscribers. It means its measured share of television viewing time was larger in this period.</p></div>
      ${learningFooter('insights', ['nielsen'], [['viewing share','participação no tempo de audiência'],['measurement','medição'],['subscription cost','custo de assinatura'],['licence','licença'],['trade-off','vantagem e desvantagem']])}
    </div>`;
  }

  function renderFuture() {
    return `<div class="learning-page future-page">
      ${chapterHeading('CHAPTER 09 · WHAT COMES NEXT', 'Streaming is still <em>evolving.</em>', 'The next stage will be shaped by smarter software, changing business models and more connected devices.')}
      <div class="future-feature-grid"><article><span>✦</span><small>01 · DISCOVERY</small><h3>AI and personalization</h3><p>Artificial intelligence may make search and recommendations more conversational and relevant to each user.</p></article><article><span>☁</span><small>02 · ACCESS</small><h3>Cloud experiences</h3><p>More computing tasks may run remotely, allowing lightweight devices to access demanding experiences.</p></article><article><span>◉</span><small>03 · FORMATS</small><h3>Live and interactive</h3><p>Sports, concerts, interactive stories and real-time communities may become even more important.</p></article><article><span>↗</span><small>04 · BUSINESS</small><h3>New combinations</h3><p>Services may combine subscriptions, advertising, bundles and one-time purchases to reach different audiences.</p></article></div>
      <section class="future-question"><p>ONE QUESTION TO TAKE AWAY</p><h2>Will we still think of entertainment as separate apps — or as one connected experience?</h2><span>WATCH · LISTEN · PLAY</span></section>
      <div class="takeaway-band"><b>FINAL MESSAGE</b><p>Streaming changed not only where content is delivered, but also how we discover it, pay for it and interact with it.</p></div>
      ${learningFooter('future', [], [['personalization','personalização'],['interactive','interativo'],['emerging technology','tecnologia emergente'],['business model','modelo de negócio'],['access','acesso']])}
      <div class="thank-you">THANK YOU FOR LISTENING <span>●</span></div>
    </div>`;
  }

  function renderChapter(theme) {
    const renderers = {
      basics: renderBasics,
      history: renderHistory,
      netflix: renderNetflix,
      youtube: renderYouTube,
      spotify: renderSpotify,
      xbox: renderXbox,
      other: renderOtherTypes,
      insights: renderInsights,
      future: renderFuture
    };
    return (renderers[theme] || renderBasics)();
  }

  function renderChapterMenu() {
    chapterGrid.innerHTML = chapters.map((chapter, index) => `<button class="chapter-card" type="button" data-chapter="${index}" style="--card-accent:${chapter.accent};--card-image:url('${chapter.image}')"><span class="chapter-card-top"><small>CHAPTER ${chapter.number}</small><span>↗</span></span><span class="chapter-card-bottom"><b>${chapter.title}</b><small>${chapter.short}</small></span></button>`).join('');
    renderRankingBars($('#miniRanking'), true);
  }

  function updateChapterChrome(chapter) {
    // The exact lockup supplied as "Trocar esse.webp" is used on the welcome/menu
    // and on generic chapters 01, 02, 07, 08 and 09. The four platform chapters
    // keep their own official platform wordmarks in the centered chapter header.
    const streamingPlatformsLockup = '<img class="streaming-brand-v10" src="assets/branding/streaming-platforms-lockup-v10.webp?v=11" alt="Streaming Platforms">';
    const brandMap = {
      basics: streamingPlatformsLockup,
      history: streamingPlatformsLockup,
      netflix: '<img src="assets/branding/netflix-wordmark-transparent.png" alt="Netflix">',
      youtube: '<span class="chapter-youtube-logo"><img src="assets/logos/youtube.webp" alt=""><b>YouTube</b></span>',
      spotify: '<img src="assets/branding/spotify-wordmark-transparent.png" alt="Spotify">',
      xbox: '<img src="assets/branding/game-pass-transparent.png" alt="Xbox Game Pass">',
      other: streamingPlatformsLockup,
      insights: streamingPlatformsLockup,
      future: streamingPlatformsLockup
    };
    const brand = $('#chapterBrand');
    brand.innerHTML = brandMap[chapter.theme] || streamingPlatformsLockup;
    $('#chapterCounter').textContent = `${chapter.number} / 09`;
    $('#chapterProgress').innerHTML = chapters.map((c, i) => `<span class="progress-segment ${i < currentChapter ? 'done' : ''} ${i === currentChapter ? 'current' : ''}"></span>`).join('');
    $('#previousChapter').disabled = currentChapter === 0;
    $('#nextChapter').textContent = currentChapter === chapters.length - 1 ? 'Finish presentation →' : 'Next chapter →';
    $('#chapterScreen').dataset.theme = chapter.theme;
  }

  function openChapter(index) {
    if (index < 0 || index >= chapters.length) return;
    const oldAudio = $('#spotifyAudio');
    if (oldAudio) oldAudio.pause();
    currentChapter = index;
    const chapter = chapters[index];
    chapterContent.innerHTML = renderChapter(chapter.theme);
    updateChapterChrome(chapter);
    showScreen('chapterScreen');
    if (chapter.theme === 'insights') renderRankingBars($('#fullRanking'));
    if (chapter.theme === 'spotify') initializeSpotifyPlayer();
  }

  function nextChapter() {
    if (currentChapter < chapters.length - 1) openChapter(currentChapter + 1);
    else showScreen('menuScreen');
  }

  function previousChapter() {
    if (currentChapter > 0) openChapter(currentChapter - 1);
  }

  function formatTime(seconds) {
    const safe = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
    const minutes = Math.floor(safe / 60);
    const secs = Math.floor(safe % 60).toString().padStart(2, '0');
    return `${minutes}:${secs}`;
  }

  function initializeSpotifyPlayer() {
    const audio = $('#spotifyAudio');
    if (!audio) return;
    const playButton = $('#spotifyPlay');
    const heroButton = $('#spotifyHeroPlay');
    const trackButton = $('#spotifyTrackPlay');
    const seek = $('#spotifySeek');
    const elapsed = $('#spotifyElapsed');
    const duration = $('#spotifyDuration');
    const volume = $('#spotifyVolume');
    const likeButton = $('#spotifyLike');

    const paintState = () => {
      const symbol = audio.paused ? '▶' : 'Ⅱ';
      playButton.textContent = symbol;
      heroButton.textContent = audio.paused ? '▶' : 'Ⅱ';
      trackButton.textContent = symbol;
      playButton.setAttribute('aria-label', audio.paused ? 'Play' : 'Pause');
    };
    const togglePlayback = async () => {
      if (audio.paused) {
        try {
          await audio.play();
          notify('Now playing: Sweet Child O’ Mine — Guns N’ Roses');
        } catch (error) {
          notify('The browser could not play this audio file.');
        }
      } else {
        audio.pause();
      }
      paintState();
    };
    [playButton, heroButton, trackButton].forEach(button => button.addEventListener('click', togglePlayback));
    audio.addEventListener('loadedmetadata', () => {
      seek.max = String(Math.floor(audio.duration || 303));
      duration.textContent = formatTime(audio.duration);
    });
    const paintProgress = () => {
      const percent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      seek.style.setProperty('--progress', `${percent}%`);
    };
    audio.addEventListener('timeupdate', () => {
      seek.value = String(Math.floor(audio.currentTime));
      elapsed.textContent = formatTime(audio.currentTime);
      paintProgress();
    });
    audio.addEventListener('play', paintState);
    audio.addEventListener('pause', paintState);
    audio.addEventListener('ended', paintState);
    seek.addEventListener('input', () => {
      audio.currentTime = Number(seek.value);
      elapsed.textContent = formatTime(audio.currentTime);
      paintProgress();
    });
    if (volume) {
      audio.volume = Number(volume.value);
      volume.addEventListener('input', () => {
        audio.volume = Number(volume.value);
        volume.style.setProperty('--progress', `${Number(volume.value) * 100}%`);
      });
    }
    if (likeButton) {
      likeButton.addEventListener('click', () => {
        const saved = likeButton.getAttribute('aria-pressed') !== 'true';
        likeButton.setAttribute('aria-pressed', String(saved));
        likeButton.textContent = saved ? '♥' : '♡';
        notify(saved ? 'Added to your liked songs.' : 'Removed from your liked songs.');
      });
    }
    paintProgress();
    paintState();
  }

  // Entry and profile selection
  $('#titleContinue').addEventListener('click', enterProfiles);
  $('#backToCover').addEventListener('click', () => {
    introAudio.pause();
    showScreen('titleScreen');
  });
  $$('.profile-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedPresenter = card.dataset.profile || 'Paulo';
      $$('.profile-card').forEach(other => other.classList.toggle('is-selected', other === card));
      $('.menu-user span').textContent = selectedPresenter.toUpperCase();
      $('.menu-welcome h2').innerHTML = `Welcome, <em>${selectedPresenter}.</em>`;
      $('.menu-footer span:last-child').textContent = `PRESENTED BY ${selectedPresenter.toUpperCase()}`;
      showScreen('menuScreen');
    });
  });

  chapterGrid.addEventListener('click', event => {
    const button = event.target.closest('[data-chapter]');
    if (button) openChapter(Number(button.dataset.chapter));
  });
  $$('[data-open-chapter]').forEach(button => button.addEventListener('click', () => openChapter(Number(button.dataset.openChapter))));
  $('#backToMenu').addEventListener('click', () => {
    const audio = $('#spotifyAudio');
    if (audio) audio.pause();
    showScreen('menuScreen');
  });
  $('#previousChapter').addEventListener('click', previousChapter);
  $('#nextChapter').addEventListener('click', nextChapter);
  document.addEventListener('keydown', event => {
    if (!$('#chapterScreen').classList.contains('is-active')) return;
    if (event.key === 'Escape') showScreen('menuScreen');
    if (event.key === 'ArrowRight') nextChapter();
    if (event.key === 'ArrowLeft') previousChapter();
  });

  renderChapterMenu();
})();
