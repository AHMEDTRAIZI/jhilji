export interface RouteMeta {
  path: string;
  view: string;
  slug?: string;
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  h1: string;
  noIndex?: boolean;
  ogType?: 'website' | 'article';
  ogImage?: string;
  imageAlt?: string;
  schemas: any[];
}

export const SITE_URL = 'https://iptvkaufendeutsch.de';

const baseOrgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': 'IPTV Kaufen Deutsch',
  'url': SITE_URL,
  'logo': {
    '@type': 'ImageObject',
    'url': `${SITE_URL}/logo.png`,
    'width': 512,
    'height': 512
  },
  'contactPoint': [
    {
      '@type': 'ContactPoint',
      'telephone': '+447473953983',
      'email': 'support@iptvkaufendeutsch.de',
      'contactType': 'customer service',
      'availableLanguage': ['German', 'English']
    },
    {
      '@type': 'ContactPoint',
      'telephone': '+447446427612',
      'email': 'support@iptvkaufendeutsch.de',
      'contactType': 'customer service',
      'availableLanguage': ['German', 'English']
    }
  ],
  'sameAs': [
    'https://wa.me/447473953983',
    'https://wa.me/447446427612'
  ]
};

const baseWebSiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  'name': 'IPTV kaufen Deutschland 2026',
  'url': SITE_URL,
  'potentialAction': {
    '@type': 'SearchAction',
    'target': {
      '@type': 'EntryPoint',
      'urlTemplate': `${SITE_URL}/senderliste?q={search_term_string}`
    },
    'query-input': 'required name=search_term_string'
  }
};

const productOfferSchema = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  'name': 'IPTV kaufen Deutschland 2026 Premium Abonnement',
  'image': `${SITE_URL}/logo.png`,
  'description': 'Jetzt bestes IPTV kaufen in Deutschland 2026 mit über 25.000 Live-Sendern in 4K/FHD, Sky Sport, DAZN, VOD-Bibliothek und deutscher Anti-Freeze Server-Technologie.',
  'brand': {
    '@type': 'Brand',
    'name': 'IPTV Kaufen Deutsch'
  },
  'aggregateRating': {
    '@type': 'AggregateRating',
    'ratingValue': '4.9',
    'reviewCount': '1250',
    'bestRating': '5',
    'worstRating': '1'
  },
  'offers': {
    '@type': 'AggregateOffer',
    'priceCurrency': 'EUR',
    'lowPrice': '14.99',
    'highPrice': '59.99',
    'offerCount': '3',
    'priceValidUntil': '2026-12-31',
    'availability': 'https://schema.org/InStock',
    'seller': {
      '@type': 'Organization',
      'name': 'IPTV Kaufen Deutsch'
    },
    'offers': [
      {
        '@type': 'Offer',
        'name': '1 Monat Premium IPTV',
        'price': '14.99',
        'priceCurrency': 'EUR',
        'priceValidUntil': '2026-12-31',
        'availability': 'https://schema.org/InStock',
        'itemCondition': 'https://schema.org/NewCondition',
        'url': `${SITE_URL}/preise`
      },
      {
        '@type': 'Offer',
        'name': '6 Monate Premium IPTV',
        'price': '44.49',
        'priceCurrency': 'EUR',
        'priceValidUntil': '2026-12-31',
        'availability': 'https://schema.org/InStock',
        'itemCondition': 'https://schema.org/NewCondition',
        'url': `${SITE_URL}/preise`
      },
      {
        '@type': 'Offer',
        'name': '12 Monate Premium IPTV (Bestseller)',
        'price': '59.99',
        'priceCurrency': 'EUR',
        'priceValidUntil': '2026-12-31',
        'availability': 'https://schema.org/InStock',
        'itemCondition': 'https://schema.org/NewCondition',
        'url': `${SITE_URL}/preise`
      }
    ]
  },
  'review': [
    {
      '@type': 'Review',
      'author': {
        '@type': 'Person',
        'name': 'Stefan Becker'
      },
      'datePublished': '2026-03-18',
      'reviewBody': 'Ich streame seit 5 Monaten alle Samstags-Konferenzen und Champions-League-Spiele in nativer 4K-Qualität mit 60 FPS. Absolut kein Buffering in der 90. Minute wie bei billigen Anbietern.',
      'reviewRating': {
        '@type': 'Rating',
        'ratingValue': '5',
        'bestRating': '5',
        'worstRating': '1'
      }
    },
    {
      '@type': 'Review',
      'author': {
        '@type': 'Person',
        'name': 'Laura Weidmann'
      },
      'datePublished': '2026-03-02',
      'reviewBody': 'Die Mediathek ist der absolute Wahnsinn – über 90.000 Filme und Serien auf Deutsch und in Originalsprache. Alle aktuellen Blockbuster in Dolby Vision & HDR.',
      'reviewRating': {
        '@type': 'Rating',
        'ratingValue': '5',
        'bestRating': '5',
        'worstRating': '1'
      }
    },
    {
      '@type': 'Review',
      'author': {
        '@type': 'Person',
        'name': 'Markus Steiner'
      },
      'datePublished': '2026-02-22',
      'reviewBody': 'Für die Schweiz sind Blue Sport, Teleclub und SRF unverzichtbar. Alles läuft in kristallklarer HD/4K Qualität. Auch der WhatsApp-Kundenservice antwortet immer innerhalb von wenigen Minuten.',
      'reviewRating': {
        '@type': 'Rating',
        'ratingValue': '5',
        'bestRating': '5',
        'worstRating': '1'
      }
    }
  ]
};

const pricingCatalogSchema = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  'name': 'IPTV Preise, Tarife & Kosten Vergleich 2026',
  'description': 'Offizielle IPTV Preisliste und Tarifübersicht für 1, 6 und 12 Monate ohne Vertragsbindung mit 4K Streaming und 25.000+ Sendern.',
  'url': `${SITE_URL}/preise`,
  'numberOfItems': 3,
  'itemListElement': [
    {
      '@type': 'Offer',
      'name': '1 Monat IPTV Tarif',
      'price': '14.99',
      'priceCurrency': 'EUR',
      'priceValidUntil': '2026-12-31',
      'availability': 'https://schema.org/InStock',
      'url': `${SITE_URL}/preise`
    },
    {
      '@type': 'Offer',
      'name': '6 Monate IPTV Tarif (50% Ersparnis)',
      'price': '44.49',
      'priceCurrency': 'EUR',
      'priceValidUntil': '2026-12-31',
      'availability': 'https://schema.org/InStock',
      'url': `${SITE_URL}/preise`
    },
    {
      '@type': 'Offer',
      'name': '12 Monate IPTV Jahrestarif (Beliebtester Tarif)',
      'price': '59.99',
      'priceCurrency': 'EUR',
      'priceValidUntil': '2026-12-31',
      'availability': 'https://schema.org/InStock',
      'url': `${SITE_URL}/preise`
    }
  ]
};

const installationHowToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  'name': 'IPTV einrichten auf Smart TV, Fire TV Stick und Smartphone 2026',
  'description': 'Schritt-für-Schritt Anleitung zur Einrichtung Ihres IPTV Abonnements mit M3U-Playlist oder Xtream Codes API auf allen Geräten.',
  'totalTime': 'PT5M',
  'supply': [
    { '@type': 'HowToSupply', 'name': 'Aktives IPTV Abonnement oder 24h Testzugang' },
    { '@type': 'HowToSupply', 'name': 'Internetanschluss ab 25-50 Mbit/s' }
  ],
  'tool': [
    { '@type': 'HowToTool', 'name': 'Amazon Fire TV Stick, Samsung/LG Smart TV oder Android Box' },
    { '@type': 'HowToTool', 'name': 'IPTV Smarters Pro, TiviMate oder IBO Player App' }
  ],
  'step': [
    {
      '@type': 'HowToStep',
      'position': 1,
      'name': 'IPTV Player App herunterladen',
      'text': 'Laden Sie IPTV Smarters Pro oder TiviMate über den App Store oder die Downloader App auf Ihr Gerät herunter.',
      'url': `${SITE_URL}/installation`
    },
    {
      '@type': 'HowToStep',
      'position': 2,
      'name': 'Xtream Codes API Zugangsdaten eingeben',
      'text': 'Wählen Sie "Login with Xtream Codes" und tragen Sie Server-URL, Benutzername und Passwort ein.',
      'url': `${SITE_URL}/installation`
    },
    {
      '@type': 'HowToStep',
      'position': 3,
      'name': 'EPG und Kanäle laden',
      'text': 'Klicken Sie auf Login. Die App lädt über 25.000 Live-Sender und den aktuellen elektronischen Programmführer (EPG).',
      'url': `${SITE_URL}/installation`
    },
    {
      '@type': 'HowToStep',
      'position': 4,
      'name': 'Ruckelfreies 4K Streaming starten',
      'text': 'Wählen Sie Ihre gewünschte Sendergruppe und genießen Sie Bundesliga, Sky Sport, DAZN und VODs in 4K 60FPS.',
      'url': `${SITE_URL}/installation`
    }
  ]
};

export const ROUTES_METADATA: Record<string, RouteMeta> = {
  '/': {
    path: '/',
    ogImage: `${SITE_URL}/images/iptv-kaufen-deutschland-preview.webp`,
    imageAlt: 'IPTV kaufen Deutschland 2026 - Bestes 4K IPTV Abonnement mit 25.000+ Live Sendern, Sky Sport und DAZN',
    view: 'landing',
    title: 'IPTV kaufen Deutschland 2026 | Beste IPTV Abonnement',
    description: 'Jetzt bestes IPTV kaufen in Deutschland 2026: Über 25.000 4K Sender, Sky Sport, DAZN & 90.000 VODs mit Anti-Freeze 10.0. Sofortige WhatsApp-Freischaltung!',
    keywords: 'iptv kaufen, iptv kaufen deutschland, iptv deutschland 2026, iptv kaufen 2026, bestes iptv kaufen, 4k iptv kaufen, iptv anbieter deutschland, iptv abo kaufen, iptv abonnement 2026, iptv smarters pro, tivimate, m3u playlist',
    canonicalUrl: `${SITE_URL}/`,
    h1: 'IPTV kaufen Deutschland 2026 – Bester 4K IPTV Anbieter',
    schemas: [
      baseOrgSchema,
      baseWebSiteSchema,
      productOfferSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Ist für dieses IPTV Abonnement ein VPN erforderlich?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein, ein zusätzlicher VPN ist für Ihr IPTV Abonnement nicht zwingend erforderlich, da unsere Streams direkt gesichert übertragen werden. Sie können jedoch bei Bedarf jeden beliebigen VPN-Dienst nutzen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Internetgeschwindigkeit ist für das 4K IPTV Abonnement nötig?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Für flüssiges 4K UHD Streaming empfehlen wir eine stabile Internetverbindung von mindestens 40-50 Mbit/s. Für Full HD Sender genügen 15-20 Mbit/s.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Kann ich das IPTV Abonnement auf mehreren Geräten nutzen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, Sie können die Zugangsdaten auf all Ihren Geräten (Smart TV, Firestick, Smartphone, Tablet) einrichten. Die gleichzeitige Wiedergabe hängt vom gebuchten Multi-Device-Tarif ab (1, 2 oder 3 Geräte).'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Zahlungsmethoden gibt es beim IPTV Abonnement?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Wir akzeptieren sichere Zahlungen via PayPal, Kreditkarte und Krypto. Alle Transaktionen sind SSL-verschlüsselt.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie schnell erhalte ich die Zugangsdaten nach dem IPTV Abo Kauf?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ihre M3U Playlist-Links und Xtream Codes Zugangsdaten werden innerhalb von 2 bis 5 Minuten nach Zahlungseingang automatisch per E-Mail und WhatsApp zugestellt.'
            }
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        'name': 'Hauptnavigation IPTV Kaufen Deutsch',
        'itemListElement': [
          { '@type': 'SiteNavigationElement', 'position': 1, 'name': 'Startseite', 'url': `${SITE_URL}/` },
          { '@type': 'SiteNavigationElement', 'position': 2, 'name': 'IPTV Test 24h', 'url': `${SITE_URL}/iptv-test` },
          { '@type': 'SiteNavigationElement', 'position': 3, 'name': 'Preise', 'url': `${SITE_URL}/preise` },
          { '@type': 'SiteNavigationElement', 'position': 4, 'name': 'Funktionen', 'url': `${SITE_URL}/funktionen` },
          { '@type': 'SiteNavigationElement', 'position': 5, 'name': 'Bewertungen', 'url': `${SITE_URL}/bewertungen` },
          { '@type': 'SiteNavigationElement', 'position': 6, 'name': 'Kompatibilität', 'url': `${SITE_URL}/kompatibilitaet` },
          { '@type': 'SiteNavigationElement', 'position': 7, 'name': 'FAQ', 'url': `${SITE_URL}/faq` },
          { '@type': 'SiteNavigationElement', 'position': 8, 'name': 'Senderliste', 'url': `${SITE_URL}/senderliste` },
          { '@type': 'SiteNavigationElement', 'position': 9, 'name': 'Installation', 'url': `${SITE_URL}/installation` },
          { '@type': 'SiteNavigationElement', 'position': 10, 'name': 'Blog', 'url': `${SITE_URL}/blog` }
        ]
      }
    ]
  },
  '/iptv-test': {
    path: '/iptv-test',
    ogImage: `${SITE_URL}/images/iptv-test-preview.webp`,
    imageAlt: 'IPTV Test 24 Stunden kostenlos - 4K UHD Live-Sport und Sender unverbindlich gratis testen',
    view: 'iptv-test',
    title: 'IPTV Test 24 Stunden | Kostenlos & Sofort Freischalten 2026',
    description: 'Jetzt 24 Stunden IPTV Test anfordern: Über 25.000 Sender in 4K, Sky Sport, DAZN & VOD testen ohne Risiko. Sofortige WhatsApp-Freischaltung!',
    keywords: 'iptv test, iptv test 24 stunden, iptv test kostenlos, iptv testzugang, iptv 24h test, iptv probeabo, iptv deutschland test',
    canonicalUrl: `${SITE_URL}/iptv-test`,
    h1: 'IPTV Test 24 Stunden – Kostenlos & Sofort Freischalten',
    schemas: [
      baseOrgSchema,
      baseWebSiteSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        'name': '24 Stunden IPTV Testzugang Kostenlos',
        'image': `${SITE_URL}/logo.png`,
        'description': 'Kostenloser 24-Stunden IPTV Testzugang für Deutschland, Österreich und die Schweiz. Über 25.000 Sender, 4K Sport und 90.000 VODs.',
        'brand': { '@type': 'Brand', 'name': 'IPTV Kaufen Deutsch' },
        'offers': {
          '@type': 'Offer',
          'price': '0.00',
          'priceCurrency': 'EUR',
          'priceValidUntil': '2026-12-31',
          'availability': 'https://schema.org/InStock',
          'itemCondition': 'https://schema.org/NewCondition',
          'url': `${SITE_URL}/iptv-test`
        },
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': '4.95',
          'reviewCount': '3120',
          'bestRating': '5',
          'worstRating': '1'
        }
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'IPTV Test 24 Stunden', 'item': `${SITE_URL}/iptv-test` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Kostet der 24-Stunden IPTV Test wirklich nichts?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, der 24h IPTV Test ist zu 100% kostenlos und unverbindlich. Es werden keine Zahlungsdaten wie Kreditkarte oder Bankverbindung benötigt. Nach Ablauf der 24 Stunden endet der Testzugang automatisch.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie schnell erhalte ich meinen IPTV Testzugang?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nach Absenden Ihrer Anfrage über WhatsApp oder E-Mail erhalten Sie Ihre Zugangsdaten (M3U-Playlist und Xtream Codes) meist innerhalb von 5 bis 15 Minuten direkt auf Ihr Smartphone.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Sender sind im 24h IPTV Test enthalten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sie erhalten den vollen Funktionsumfang unseres Premium-Pakets: über 25.000 Live-Sender inklusive Sky Sport, Bundesliga, DAZN, Formel 1 und internationalen Sendern, plus Zugriff auf 90.000+ VOD-Filme und Serien in 4K UHD.'
            }
          }
        ]
      }
    ]
  },
  '/preise': {
    path: '/preise',
    ogImage: `${SITE_URL}/images/iptv-preise-preview.webp`,
    imageAlt: 'IPTV Preise Deutschland 2026 - Günstige 4K IPTV Tarife und Abonnement Kosten im Vergleich',
    view: 'preise',
    title: 'IPTV Preise & Kosten 2026 | Alle Tarife im Vergleich ab 4,99 €',
    description: 'Aktuelle IPTV Preise & Kosten 2026 im Überblick: 1, 6 & 12 Monate Tarife ab 4,99 €/Monat im Vergleich. Keine versteckten Gebühren, ohne Vertrag & mit Sofort-Freischaltung.',
    keywords: 'iptv preise, iptv kosten, iptv preise deutschland, iptv kosten vergleich, was kostet iptv, iptv abonnement kosten, iptv tarife',
    canonicalUrl: `${SITE_URL}/preise`,
    h1: 'IPTV Preise & Kosten',
    schemas: [
      baseOrgSchema,
      pricingCatalogSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'IPTV kaufen Deutschland', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Preise & Kosten', 'item': `${SITE_URL}/preise` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Wie viel kostet IPTV?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Die IPTV Preise bei IPTV Kaufen Deutsch beginnen bereits ab 14,99 € für ein 1-Monats-Paket ohne Vertragsbindung. Bei längeren Laufzeiten wie dem 6-Monats-Paket (44,49 €) oder dem 12-Monats-Jahrespaket (59,99 €) sinken die effektiven IPTV Kosten auf nur 4,99 € pro Monat.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Was kostet ein IPTV Abonnement pro Monat?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Im flexiblen Monatsabo beträgt der Preis 14,99 €/Monat. Bei einem 6-Monats-Paket zahlen Sie effektiv ca. 7,41 €/Monat und im 12-Monats-Jahresabonnement nur 4,99 €/Monat.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Gibt es einen günstigeren Jahrespreis?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, das 12-Monats-Jahresabonnement ist mit 59,99 € unser günstigstes Gesamtangebot. Sie sparen über 66 % gegenüber dem Einzelmonatspreis.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Laufzeit ist am günstigsten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Das 12-Monate-Paket bietet das beste Preis-Leistungs-Verhältnis mit effektiven Kosten von nur 4,99 € pro Monat.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Was ist im IPTV Preis enthalten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'In allen IPTV Preisen sind über 25.000 Live-TV-Sender, alle Premium-Sportkanäle (Sky Sport, DAZN), über 90.000 VOD-Filme und Serien, 4K UHD Streaming, Anti-Freeze 10.0 Technologie und 24/7 Support enthalten.'
            }
          }
        ]
      }
    ]
  },
  '/funktionen': {
    path: '/funktionen',
    ogImage: `${SITE_URL}/images/iptv-funktionen-preview.webp`,
    imageAlt: 'IPTV Funktionen - 4K Ultra HD Streaming ohne Freeze, 90.000 VOD Filme und 7 Tage Catch-Up',
    view: 'funktionen',
    title: 'IPTV Premium Funktionen: 4K UHD, Anti-Freeze | IPTV Deutschland',
    description: 'Entdecken Sie unsere Premium IPTV Funktionen: Anti-Freeze Technologie 10.0, 4K UHD Streaming, EPG Guide und Multi-Device Support für alle Geräte.',
    keywords: 'iptv funktionen, iptv vorteile, anti-freeze iptv, 4k streaming iptv',
    canonicalUrl: `${SITE_URL}/funktionen`,
    h1: 'Warum unser IPTV Abonnement die beste Wahl ist',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Funktionen', 'item': `${SITE_URL}/funktionen` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Welche Vorteile bietet die deutsche Anti-Freeze 10.0 Technologie?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Die Anti-Freeze 10.0 Technologie verhindert Pufferung und Ladezeiten durch dynamische Lastverteilung über redundante Hochleistungsserver, selbst bei extrem nachgefragten Live-Sport-Events mit Millionen gleichzeitigen Zuschauern.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Werden Sportübertragungen und Live-TV in echtem 4K UHD mit 60 FPS übertragen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, unsere Premium-Streams bieten native 4K UHD sowie Full HD Auflösung bei stabilen 50 bis 60 Bildern pro Sekunde (FPS) für gestochen scharfe und flüssige Bildabläufe bei Fußball, Formel 1 und US-Sport.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Ist ein elektronischer Programmführer (EPG) im IPTV Abonnement integriert?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, ein vollständiger 7-Tage-EPG Programmführer mit Senderlogos, Sendungsbeschreibungen und automatischer Zeitzonenanpassung ist in allen Paketen kostenfrei enthalten.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Unterstützt der Service Timeshift, Catch-up und Replay?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, verpasste Sendungen können über unsere Replay- und Catch-up-Funktion der letzten 7 Tage jederzeit nachträglich abgespielt, pausiert oder zurückgespult werden.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie funktioniert die Multi-Device Unterstützung?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sie können das IPTV Abonnement auf all Ihren Geräten (Smart TV, Fire TV, Smartphone, Tablet, PC) einrichten und je nach Tarif auf 1, 2 oder 3 Geräten parallel streamen.'
            }
          }
        ]
      }
    ]
  },
  '/bewertungen': {
    path: '/bewertungen',
    ogImage: `${SITE_URL}/images/iptv-erfahrungen-preview.webp`,
    imageAlt: 'IPTV Erfahrungen und Kundenbewertungen - Bestes IPTV Abonnement im Test 2026',
    view: 'bewertungen',
    title: 'IPTV Erfahrungen & Echte Kundenbewertungen | IPTV Deutschland',
    description: 'Echte IPTV Erfahrungen und Bewertungen. Lesen Sie, warum über 1.250 Kunden uns als besten IPTV Anbieter in Deutschland bewerten. 4.9/5 Sterne.',
    keywords: 'iptv erfahrungen, iptv bewertungen, iptv testbericht, bester iptv anbieter erfahrungen',
    canonicalUrl: `${SITE_URL}/bewertungen`,
    h1: 'Was unsere Kunden über uns sagen: Echte IPTV Erfahrungen',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Bewertungen', 'item': `${SITE_URL}/bewertungen` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Sind die Kundenbewertungen auf IPTV Kaufen Deutsch verifiziert?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, alle Kundenbewertungen stammen von verifizierten Käufern mit aktiver Abonnement-Aktivierung in Deutschland, Österreich und der Schweiz.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie bewerten Kunden die 4K Streaming-Stabilität bei Live-Sport?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Unsere Kunden bewerten die Serverstabilität und Bildqualität bei Bundesliga, Champions League und Formel 1 mit durchschnittlich 4.9 von 5.0 Sternen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie schnell antwortet der WhatsApp Support bei technischen Fragen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Unser WhatsApp Kundenservice antwortet im Durchschnitt innerhalb von 2 bis 5 Minuten rund um die Uhr.'
            }
          }
        ]
      }
    ]
  },
  '/kompatibilitaet': {
    path: '/kompatibilitaet',
    ogImage: `${SITE_URL}/images/iptv-kompatibilitaet-preview.webp`,
    imageAlt: 'IPTV Kompatibilität - Fire TV Stick, Samsung & LG Smart TV, Apple TV und Android Streaming',
    view: 'kompatibilitaet',
    title: 'IPTV Kompatibilität: Firestick, Smart TV, Android | IPTV Deutschland',
    description: 'IPTV Kompatibilität auf allen Geräten: Firestick, Smart TV, Android, iOS, Mag Box und PC. Einfache IPTV Einrichtung auf jedem Endgerät.',
    keywords: 'iptv kompatibilität, iptv firestick, iptv smart tv, iptv android, iptv ios',
    canonicalUrl: `${SITE_URL}/kompatibilitaet`,
    h1: 'Kompatibel mit all Ihren Lieblingsgeräten',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Kompatibilität', 'item': `${SITE_URL}/kompatibilitaet` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Mit welchen Geräten ist das IPTV Abonnement kompatibel?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Unser IPTV Abonnement unterstützt alle gängigen Endgeräte: Amazon Fire TV Stick & Cube, Samsung Tizen Smart TVs, LG WebOS Smart TVs, Android TV, Apple TV, MAG Receiver, Formuler Boxen, Enigma2, Windows, Mac sowie iOS- und Android-Smartphones.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche IPTV Player App ist für Smart TVs am besten geeignet?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Für Samsung und LG Smart TVs empfehlen wir IPTV Smarters Pro, IBO Player Pro oder Flix IPTV. Auf Android-Geräten und Fire TV Sticks bietet TiviMate das beste Benutzererlebnis.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Kann ich das IPTV Abonnement auf mehreren Geräten gleichzeitig nutzen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, mit unseren Multi-Room-Optionen können Sie je nach gebuchtem Paket auf 1 bis 3 Geräten im selben oder verschiedenen Räumen zeitgleich schauen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Benötige ich spezielle Receiver-Hardware für IPTV?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein, ein moderner Smart TV oder ein gewöhnlicher Streaming-Stick wie der Amazon Fire TV Stick 4K genügen vollkommen.'
            }
          }
        ]
      }
    ]
  },
  '/faq': {
    path: '/faq',
    ogImage: `${SITE_URL}/images/iptv-faq-preview.webp`,
    imageAlt: 'IPTV FAQ & Hilfe - Häufige Fragen zu IPTV kaufen, Test und Einrichtung',
    view: 'faq',
    title: 'IPTV FAQ: Hilfe & Häufig gestellte Fragen | IPTV Deutschland',
    description: 'Häufig gestellte Fragen zu IPTV Deutschland: Antworten zu Installation, Zahlung, Senderauswahl und technischem Support für Ihr Abonnement.',
    keywords: 'iptv faq, iptv fragen, iptv hilfe, iptv support',
    canonicalUrl: `${SITE_URL}/faq`,
    h1: 'FAQ: Häufig gestellte Fragen zu Ihrem IPTV Kauf',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'FAQ', 'item': `${SITE_URL}/faq` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Ist für dieses IPTV Abo ein VPN erforderlich?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein, ein zusätzlicher VPN ist nicht zwingend erforderlich, da unser Service bereits über integrierte Sicherheitsfeatures verfügt. Wenn Sie jedoch maximale Anonymität wünschen, können Sie problemlos einen eigenen VPN nutzen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Internetgeschwindigkeit ist für 4K Streaming nötig?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Für flüssiges 4K UHD Streaming empfehlen wir eine stabile Internetverbindung von mindestens 40-50 Mbit/s. Für HD-Inhalte reichen bereits 20 Mbit/s aus. Schauen Sie in unsere Senderliste, um alle verfügbaren 4K-Kanäle zu sehen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Kann ich die IPTV Listen auf mehreren Geräten nutzen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, Sie können Ihre IPTV Listen auf beliebig vielen Geräten installieren. Die Anzahl der gleichzeitig nutzbaren Streams hängt jedoch von Ihrem gewählten Paket ab (1, 2 oder 3 Geräte gleichzeitig).'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Zahlungsmethoden akzeptieren Sie?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Wir akzeptieren PayPal, Kreditkarte und Krypto. Alle Zahlungen werden über sicher verschlüsselte Gateways abgewickelt.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie schnell erhalte ich meine Zugangsdaten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'In der Regel erhalten Sie Ihre M3U Playlisten und Xtream Codes innerhalb von 2 bis 5 Minuten nach Zahlungseingang per E-Mail.'
            }
          }
        ]
      }
    ]
  },
  '/senderliste': {
    path: '/senderliste',
    ogImage: `${SITE_URL}/images/iptv-senderliste-preview.webp`,
    imageAlt: 'IPTV Senderliste Deutschland 2026 - Alle 25.000+ TV Sender, DAZN und Sky Sportkanäle in 4K',
    view: 'senderliste',
    title: 'Vollständige IPTV Senderliste 2026 | Alle Kanäle & VOD',
    description: 'Vollständige IPTV Senderliste 2026. Über 25.000 Kanäle inkl. Sky Sport, DAZN, Cinema und internationale Sender in HD & 4K.',
    keywords: 'iptv senderliste, iptv kanäle, iptv deutschland sender, sky sport iptv, dazn iptv',
    canonicalUrl: `${SITE_URL}/senderliste`,
    h1: 'Premium Senderliste 2026: Über 25.000 Kanäle & VOD',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Senderliste', 'item': `${SITE_URL}/senderliste` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Welche TV-Sender sind in der IPTV Senderliste 2026 enthalten?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Die Liste umfasst über 25.000 internationale Live-Sender, darunter über 1.200 deutsche Kanäle in 4K, FHD und HD (öffentlich-rechtliche Sender, Privatsender, Pay-TV, Sky Sport, DAZN, MagentaSport).'
            }
          },
          {
            '@type': 'Question',
            'name': 'Sind Filme und Serien auf Abruf (VOD) in der Senderliste inklusive?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, über 90.000 VOD-Titel (aktuelle Kinofilme, Blockbuster, Serien & Dokumentationen) in deutscher und mehrsprachiger Tonspur mit wöchentlichen Updates sind ohne Zusatzkosten enthalten.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie oft werden Sender und Playlisten aktualisiert?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Unsere Server synchronisieren Senderlisten und EPG-Daten täglich automatisch. Neue Sender und VOD-Neuerscheinungen werden ohne manuelle Konfiguration direkt in Ihrer Player-App sichtbar.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Gibt es auch Sportsender in 4K und 60 FPS?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, alle Bundesliga-, Champions League-, Formel 1- und Premier League-Übertragungen stehen in hochauflösendem 4K/FHD mit flüssigen 60 FPS bereit.'
            }
          }
        ]
      }
    ]
  },
  '/installation': {
    path: '/installation',
    ogImage: `${SITE_URL}/images/iptv-installation-preview.webp`,
    imageAlt: 'IPTV Installation Anleitung - Firestick und Smart TV in 3 Minuten einrichten',
    view: 'installation',
    title: 'IPTV Installationsanleitung: Schritt-für-Schritt Guide',
    description: 'Schritt-für-Schritt IPTV Installationsanleitung für Firestick, Smart TV, Android und Apple TV. Einfach einrichten und sofort schauen.',
    keywords: 'iptv installation, iptv einrichten, firestick iptv anleitung',
    canonicalUrl: `${SITE_URL}/installation`,
    h1: 'IPTV Installationsanleitung: Schritt-für-Schritt Guide',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Installation', 'item': `${SITE_URL}/installation` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        'name': 'IPTV Installation auf Smart TV und Fire TV Stick',
        'description': 'Vollständige Schritt-für-Schritt Anleitung zur Installation und Einrichtung von IPTV auf allen gängigen Geräten.',
        'step': [
          {
            '@type': 'HowToStep',
            'position': 1,
            'name': 'App installieren',
            'text': 'Laden Sie IPTV Smarters Pro, TiviMate oder IBO Player auf Ihr Streaming-Gerät herunter.'
          },
          {
            '@type': 'HowToStep',
            'position': 2,
            'name': 'Xtream Codes Zugangsdaten eingeben',
            'text': 'Öffnen Sie die App, wählen Sie Login with Xtream Codes API und geben Sie die Zugangsdaten aus Ihrer Bestätigungs-E-Mail ein.'
          },
          {
            '@type': 'HowToStep',
            'position': 3,
            'name': 'Streams laden und genießen',
            'text': 'Klicken Sie auf Add User oder Login. Die Kanäle, EPG und VODs werden automatisch synchronisiert.'
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Wie installiere ich das IPTV Abonnement auf dem Amazon Fire TV Stick?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Laden Sie die \'Downloader\'-App aus dem Amazon App Store herunter, installieren Sie IPTV Smarters Pro oder TiviMate und loggen Sie sich mit Ihren Xtream Codes Zugangsdaten ein.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie richte ich IPTV auf Samsung und LG Smart TVs ein?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Laden Sie im App Store Ihres Smart TVs Apps wie IPTV Smarters Pro oder IBO Player herunter und hinterlegen Sie die M3U Playlist URL oder Ihre Server-Login-Daten.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie lange dauert die IPTV Installation?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Die Ersteinrichtung dauert im Durchschnitt lediglich 3 bis 5 Minuten.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Bietet IPTV Kaufen Deutsch kostenlose Hilfe bei der Ersteinrichtung an?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, unser deutschsprachiges Support-Team unterstützt Sie 24/7 kostenlos per WhatsApp und Live-Chat bei allen Installationsschritten.'
            }
          }
        ]
      }
    ]
  },
  '/blog': {
    path: '/blog',
    ogImage: `${SITE_URL}/images/iptv-blog-preview.webp`,
    imageAlt: 'IPTV Blog Deutschland 2026 - Experten-Tipps, Streaming Guides und App Tests',
    view: 'blog',
    title: 'IPTV Blog: Experten-Tipps, Guides & News | IPTV Deutschland',
    description: 'Der IPTV Kaufen Deutsch Blog: Experten-Tipps zur Installation, News zu neuen Sendern, App-Tests und hilfreiche Guides für IPTV in Deutschland.',
    keywords: 'iptv blog, iptv news, iptv tipps, iptv guides',
    canonicalUrl: `${SITE_URL}/blog`,
    h1: 'Unser IPTV Blog: Experten-Tipps & Ratgeber',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        'name': 'IPTV Kaufen Deutsch Ratgeber & News Blog',
        'description': 'Experten-Tipps, Installationsanleitungen und News rund um modernes IPTV Streaming in Deutschland.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Welche Ratgeber und Guides bietet der IPTV Kaufen Deutsch Blog?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Unser Blog liefert ausführliche Schritt-für-Schritt Anleitungen zur IPTV Einrichtung, App-Vergleiche (IPTV Smarters Pro, TiviMate, IBO Player), Hardware-Tests und Spartipps für günstige IPTV Abos.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Gibt es für Blog-Leser einen kostenlosen IPTV Testzugang?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, über unseren WhatsApp Support können Leser direkt einen unverbindlichen 2-stündigen IPTV Testzugang anfordern.'
            }
          }
        ]
      }
    ]
  },
  '/blog/iptv-kostenlos': {
    path: '/blog/iptv-kostenlos',
    ogImage: `${SITE_URL}/images/iptv-kostenlos.webp`,
    imageAlt: 'IPTV kostenlos testen 2026: Ratgeber zu Gratis-Streams, M3U Playlists und unverbindlichem 24h IPTV Test',
    view: 'blog-post',
    slug: 'iptv-kostenlos',
    title: 'IPTV kostenlos 2026: Die Wahrheit über Gratis-Streams & Tests',
    description: 'IPTV kostenlos 2026: Alle Risiken von Gratis-M3U-Listen, woran seriöse Anbieter erkennbar sind & wie Sie IPTV 24h unverbindlich gratis testen.',
    keywords: 'iptv kostenlos, iptv kostenlos testen, iptv gratis, iptv test 24 stunden kostenlos, iptv probeabo kostenlos, iptv m3u kostenlos, iptv deutschland kostenlos',
    canonicalUrl: `${SITE_URL}/blog/iptv-kostenlos`,
    h1: 'IPTV kostenlos 2026: Die Wahrheit über Gratis-Streams, Risiken & legale Testzugänge',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'IPTV kostenlos', 'item': `${SITE_URL}/blog/iptv-kostenlos` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'IPTV kostenlos 2026: Die Wahrheit über Gratis-Streams, Risiken & legale Testzugänge',
        'datePublished': '2026-10-16',
        'dateModified': '2026-10-16',
        'image': `${SITE_URL}/images/iptv-kostenlos.webp`,
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Ist IPTV kostenlos in Deutschland legal?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Kostenlose Angebote öffentlich-rechtlicher Sender (wie ARD oder ZDF) sind vollkommen legal. Unlizenzierte M3U-Playlists im Internet, die urheberrechtlich geschützte Pay-TV-Sender kostenlos anbieten, bewegen sich jedoch in illegalen Gefilden. Ein unverbindlicher Testzugang bei einem seriösen Anbieter ist hingegen 100% sicher und risikofrei.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie kann ich IPTV kostenlos und seriös testen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Über unsere Test-Seite können Sie einen unverbindlichen 24-Stunden-Testzugang anfordern. Sie erhalten vollen Zugriff auf über 25.000 Sender und 90.000 VODs in 4K, ohne Bank- oder Kreditkartendaten angeben zu müssen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Brauche ich für den IPTV kostenlos Test eine Kreditkarte?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein! Für unseren 24h IPTV Test werden keinerlei Zahlungsdaten oder Kreditkarten benötigt. Der Testzugang endet nach 24 Stunden automatisch ohne Verlängerung.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Warum puffern IPTV kostenlos M3U-Listen aus dem Internet ständig?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Kostenlose M3U-Streams laufen auf ungeschützten, überlasteten Servern ohne Lastverteilung. Bei beliebten Live-Sport-Events greifen zehntausende Nutzer gleichzeitig darauf zu, was unweigerlich zu Pufferung und Verbindungsabbrüchen führt.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Was kostet IPTV nach Ablauf der kostenlosen Testphase?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Wenn Sie nach dem Test ein reguläres Abonnement abschließen möchten, beginnen unsere flexiblen Monatstarife bei 14,99 €. Im 12-Monats-Jahrespaket sinkt der Preis auf rechnerisch nur 4,99 € pro Monat.'
            }
          }
        ]
      }
    ]
  },
  '/blog/billige-iptv-kaufen': {
    path: '/blog/billige-iptv-kaufen',
    ogImage: `${SITE_URL}/images/billige-iptv-kaufen.webp`,
    imageAlt: 'Billige IPTV kaufen Test 2026 - Günstige IPTV Abonnements im Vergleich mit 25.000+ Sendern in 4K',
    view: 'blog-post',
    slug: 'billige-iptv-kaufen',
    title: 'Billige IPTV kaufen 2026: Test & Ratgeber | IPTV Kaufen DE',
    description: 'Billige IPTV kaufen 2026: Günstige IPTV Abos in Deutschland ab 14,99 €/Monat. 25.000+ Sender in 4K, Anti-Freeze Server & kostenloser 24h WhatsApp Test.',
    keywords: 'billige iptv kaufen, günstiges iptv, iptv abonnement deutschland, iptv test whatsapp',
    canonicalUrl: `${SITE_URL}/blog/billige-iptv-kaufen`,
    h1: 'Billige IPTV kaufen: Der ultimative Ratgeber & Test für günstige IPTV Abos 2026',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'Billige IPTV kaufen', 'item': `${SITE_URL}/blog/billige-iptv-kaufen` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'Billige IPTV kaufen: Der ultimative Ratgeber & Test für günstige IPTV Abos 2026',
        'datePublished': '2026-01-20',
        'dateModified': '2026-01-20',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Wo kann ich sicher und seriös billige IPTV kaufen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Bei IPTV Kaufen Deutsch können Sie ab 14,99 €/Monat billige IPTV kaufen. Sie profitieren von 25.000+ Sendern, 4K UHD Qualität, deutscher Anti-Freeze Technologie und persönlichem 24/7 WhatsApp Kundensupport.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Gibt es beim billige IPTV kaufen einen kostenlosen Testzugang?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja! Wir bieten Ihnen einen kostenlosen 2-stündigen IPTV Testzugang an. Sie können diesen ganz einfach über unseren WhatsApp Support anfordern und vor dem Kauf alle Sender und Filme unverbindlich testen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Zahlungsmethoden gibt es für günstige IPTV Abos?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sie können sicher via PayPal, Kreditkarte (Visa/Mastercard) und Kryptowährungen ohne versteckte Zusatzgebühren zahlen.'
            }
          }
        ]
      }
    ]
  },
  '/blog/iptv-einrichtung-2026': {
    path: '/blog/iptv-einrichtung-2026',
    ogImage: `${SITE_URL}/images/iptv-einrichtung-anleitung.webp`,
    imageAlt: 'IPTV Einrichtung 2026 Anleitung - Schritt-für-Schritt IPTV Installation auf Smart TV und Firestick',
    view: 'blog-post',
    slug: 'iptv-einrichtung-2026',
    title: 'IPTV Einrichtung 2026: Schritt-für-Schritt | IPTV Kaufen DE',
    description: 'Schritt-für-Schritt IPTV Einrichtung 2026: So installieren Sie IPTV auf Smart TV, Firestick und Android für ein perfektes 4K Streaming-Erlebnis.',
    keywords: 'IPTV Einrichtung, iptv anleitung, smart tv iptv einrichten',
    canonicalUrl: `${SITE_URL}/blog/iptv-einrichtung-2026`,
    h1: 'IPTV Einrichtung: Die ultimative Anleitung für 2026',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'IPTV Einrichtung 2026', 'item': `${SITE_URL}/blog/iptv-einrichtung-2026` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'IPTV Einrichtung: Die ultimative Anleitung für 2026',
        'datePublished': '2026-01-12',
        'dateModified': '2026-01-12',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Wie lange dauert die IPTV Einrichtung im Jahr 2026?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'In der Regel dauert die Ersteinrichtung weniger als 10 Minuten, sobald Sie Ihre Zugangsdaten per Mail oder WhatsApp erhalten haben.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Hardware benötige ich für die IPTV Einrichtung?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sie benötigen lediglich ein internetfähiges Endgerät wie einen Smart TV, Fire TV Stick oder ein Smartphone sowie eine stabile Internetverbindung ab 20 Mbit/s.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Kann ich die IPTV Einrichtung auf mehreren Geräten durchführen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, Sie können die Einrichtung auf beliebig vielen Geräten vornehmen. Die parallele Wiedergabe richtet sich nach Ihrem gewählten Tarif.'
            }
          }
        ]
      }
    ]
  },
  '/blog/beste-iptv-apps': {
    path: '/blog/beste-iptv-apps',
    ogImage: `${SITE_URL}/images/beste-iptv-apps.webp`,
    imageAlt: 'Beste IPTV Apps für Samsung & LG Smart TV - TiviMate, IPTV Smarters Pro und IBO Player Test 2026',
    view: 'blog-post',
    slug: 'beste-iptv-apps',
    title: 'Die 5 besten IPTV Apps für Smart TVs 2026 | IPTV Kaufen DE',
    description: 'Die besten IPTV Apps für Samsung und LG Smart TVs 2026 im Vergleich: IPTV Smarters Pro, IBO Player und Flix IPTV für maximale Stabilität und 4K.',
    keywords: 'Beste IPTV Apps, iptv smarters pro, tivimate, flix iptv',
    canonicalUrl: `${SITE_URL}/blog/beste-iptv-apps`,
    h1: 'Die 5 besten IPTV Apps für Samsung & LG Smart TVs 2026',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'Beste IPTV Apps', 'item': `${SITE_URL}/blog/beste-iptv-apps` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'Die 5 besten IPTV Apps für Samsung & LG Smart TVs 2026',
        'datePublished': '2026-01-05',
        'dateModified': '2026-01-05',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Welche IPTV Apps sind 2026 die besten für Samsung und LG Smart TVs?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Die besten Apps für Smart TVs sind IPTV Smarters Pro, IBO Player Pro, Flix IPTV und Nanomid Player aufgrund ihrer nativen Tizen- und WebOS-Optimierung.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Sind IPTV Player Apps kostenlos oder kostenpflichtig?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Einige Apps wie IPTV Smarters Pro sind kostenlos nutzbar, während spezialisierte Player wie IBO Player nach einer Testphase eine geringe einmalige Lizenzgebühr erfordern.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Ist TiviMate auch auf Samsung oder LG Smart TVs verfügbar?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'TiviMate ist primär für Android TV und Amazon Fire TV Sticks optimiert; auf Samsung und LG Smart TVs werden IPTV Smarters Pro oder IBO Player als direkte Alternativen empfohlen.'
            }
          }
        ]
      }
    ]
  },
  '/blog/4k-streaming-voraussetzungen': {
    path: '/blog/4k-streaming-voraussetzungen',
    ogImage: `${SITE_URL}/images/4k-streaming-speed.webp`,
    imageAlt: '4K IPTV Streaming Voraussetzungen - Mindest-Internetgeschwindigkeit und Bandbreite für ruckelfreies UHD',
    view: 'blog-post',
    slug: '4k-streaming-voraussetzungen',
    title: '4K Streaming Voraussetzungen für IPTV | IPTV Kaufen DE',
    description: '4K Streaming Voraussetzungen für IPTV: Internetgeschwindigkeit, Hardware und Stabilität für ruckelfreies deutsches Ultra HD Fernsehen im Test.',
    keywords: '4K Streaming Voraussetzungen, iptv 4k internetgeschwindigkeit',
    canonicalUrl: `${SITE_URL}/blog/4k-streaming-voraussetzungen`,
    h1: '4K Streaming Voraussetzungen: Was Sie für IPTV in UHD wissen müssen',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': '4K Streaming Voraussetzungen', 'item': `${SITE_URL}/blog/4k-streaming-voraussetzungen` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': '4K Streaming Voraussetzungen: Was Sie für IPTV in UHD wissen müssen',
        'datePublished': '2025-12-28',
        'dateModified': '2025-12-28',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Welche Internetgeschwindigkeit ist die Mindestvoraussetzung für 4K IPTV?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Für flüssiges 4K UHD Streaming empfehlen wir eine konstante Download-Geschwindigkeit von mindestens 40 bis 50 Mbit/s.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Hardware-Voraussetzungen gelten für 4K Streaming?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ihr Empfangsgerät muss HEVC (H.265) Hardware-Dekodierung unterstützen und über einen HDMI 2.0 Port mit HDCP 2.2 an einen 4K TV angeschlossen sein.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Warum puffert 4K Streaming trotz schnellem Internet?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Häufige Ursachen sind WLAN-Störungen oder hoher Jitter. Ein physisches LAN-Kabel zum Router löst in 95 % der Fälle alle Pufferungsprobleme.'
            }
          }
        ]
      }
    ]
  },
  '/blog/iptv-vorteile-gegenueber-kabel': {
    path: '/blog/iptv-vorteile-gegenueber-kabel',
    ogImage: `${SITE_URL}/images/iptv-vorteile-kabel.webp`,
    imageAlt: 'IPTV Vorteile gegenüber Kabelfernsehen - Günstiges 4K Streaming mit 25.000+ Sendern weltweit',
    view: 'blog-post',
    slug: 'iptv-vorteile-gegenueber-kabel',
    title: 'IPTV Vorteile gegenüber Kabelfernsehen | IPTV Kaufen DE',
    description: 'Alle IPTV Vorteile gegenüber klassischem Kabel- oder Satellitenfernsehen 2026: 25.000+ Sender, 90.000 VODs, Replay & bis zu 70% Kosten sparen.',
    keywords: 'IPTV Vorteile, streaming vorteile, iptv vs kabel',
    canonicalUrl: `${SITE_URL}/blog/iptv-vorteile-gegenueber-kabel`,
    h1: 'IPTV Vorteile: Warum Streaming die Zukunft des Fernsehens ist',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'IPTV Vorteile', 'item': `${SITE_URL}/blog/iptv-vorteile-gegenueber-kabel` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'IPTV Vorteile: Warum Streaming die Zukunft des Fernsehens ist',
        'datePublished': '2025-12-20',
        'dateModified': '2025-12-20',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Welche wesentlichen Vorteile bietet IPTV gegenüber herkömmlichem Kabelfernsehen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'IPTV bietet über 25.000 Sender weltweit, integriertes Video-on-Demand mit 90.000 Titeln, interaktives Catch-up Replay, ortsunabhängiges Streaming und bis zu 70 % Kostenersparnis gegenüber Kabel- und Pay-TV-Verträgen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Benötige ich für IPTV eine Satellitenschüssel oder einen Kabelanschluss?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein, IPTV läuft zu 100 % über Ihre bestehende Internetverbindung – ganz ohne Schüssel, Kabeldose oder Bohrarbeiten.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Funktioniert IPTV auch auf Reisen oder im Ausland?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, Sie können Ihr IPTV Abonnement weltweit auf Reisen, im Urlaub oder im Hotel mit jedem Internetanschluss nutzen.'
            }
          }
        ]
      }
    ]
  },
  '/blog/iptv-firestick-installation': {
    path: '/blog/iptv-firestick-installation',
    ogImage: `${SITE_URL}/images/firestick-iptv-installation.webp`,
    imageAlt: 'IPTV Firestick Installation - Amazon Fire TV Stick in unter 3 Minuten einrichten',
    view: 'blog-post',
    slug: 'iptv-firestick-installation',
    title: 'IPTV Firestick Installation 2026: Anleitung | IPTV Kaufen DE',
    description: 'IPTV Firestick Installation Guide 2026: Schritt-für-Schritt IPTV Smarters Pro und TiviMate auf dem Amazon Fire TV Stick einrichten & sofort streamen.',
    keywords: 'IPTV Firestick, fire tv stick iptv anleitung',
    canonicalUrl: `${SITE_URL}/blog/iptv-firestick-installation`,
    h1: 'IPTV Firestick: So installieren Sie IPTV auf dem Amazon Fire TV Stick',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'IPTV Firestick Installation', 'item': `${SITE_URL}/blog/iptv-firestick-installation` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'IPTV Firestick: So installieren Sie IPTV auf dem Amazon Fire TV Stick',
        'datePublished': '2025-12-15',
        'dateModified': '2025-12-15',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Welcher Amazon Fire TV Stick eignet sich am besten für IPTV?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Wir empfehlen den Amazon Fire TV Stick 4K Max für maximale Performance, Wi-Fi 6 Unterstützung und schnellste App-Ladezeiten.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie installiere ich IPTV Apps auf dem Fire TV Stick per Sideloading?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Aktivieren Sie die Entwickleroptionen unter Mein Fire TV, installieren Sie die Downloader-App und laden Sie den gewünschten Player (z.B. IPTV Smarters oder TiviMate) direkt herunter.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Ist ein VPN für die IPTV Nutzung auf dem Firestick erforderlich?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ein VPN ist nicht zwingend notwendig, kann aber bei Provider-Drosselungen oder für maximale Anonymität problemlos auf dem Firestick eingerichtet werden.'
            }
          }
        ]
      }
    ]
  },
  '/blog/iptv-smarters-pro-anleitung': {
    path: '/blog/iptv-smarters-pro-anleitung',
    ogImage: `${SITE_URL}/images/iptv-smarters-pro-setup.webp`,
    imageAlt: 'IPTV Smarters Pro einrichten Anleitung - Xtream Codes API und M3U Konfiguration auf Smart TV',
    view: 'blog-post',
    slug: 'iptv-smarters-pro-anleitung',
    title: 'IPTV Smarters Pro einrichten 2026: Anleitung | IPTV Kaufen DE',
    description: 'IPTV Smarters Pro einrichten: Schritt-für-Schritt Anleitung 2026 für Firestick, Smart TV & Android. Xtream Codes, EPG & Puffer optimal konfigurieren.',
    keywords: 'iptv smarters pro einrichten, iptv smarters pro anleitung, xtream codes api smarters pro, iptv smarters pro fire tv, iptv smarters pro smart tv',
    canonicalUrl: `${SITE_URL}/blog/iptv-smarters-pro-anleitung`,
    h1: 'IPTV Smarters Pro einrichten: Die ultimative Anleitung für 2026',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'IPTV Smarters Pro Anleitung', 'item': `${SITE_URL}/blog/iptv-smarters-pro-anleitung` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'IPTV Smarters Pro einrichten: Schritt-für-Schritt Anleitung 2026',
        'datePublished': '2026-02-01',
        'dateModified': '2026-02-01',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        'name': 'IPTV Smarters Pro mit Xtream Codes API einrichten',
        'description': 'So richten Sie die IPTV Smarters Pro App in wenigen Schritten ein.',
        'totalTime': 'PT4M',
        'step': [
          {
            '@type': 'HowToStep',
            'position': 1,
            'name': 'App installieren',
            'text': 'Laden Sie IPTV Smarters Pro auf Ihr Empfangsgerät herunter.',
            'url': `${SITE_URL}/blog/iptv-smarters-pro-anleitung`
          },
          {
            '@type': 'HowToStep',
            'position': 2,
            'name': 'Xtream Codes Login wählen',
            'text': 'Öffnen Sie die App und wählen Sie Login with Xtream Codes API.',
            'url': `${SITE_URL}/blog/iptv-smarters-pro-anleitung`
          },
          {
            '@type': 'HowToStep',
            'position': 3,
            'name': 'Zugangsdaten eintragen',
            'text': 'Geben Sie Namen, Benutzername, Passwort und Server-URL ein.',
            'url': `${SITE_URL}/blog/iptv-smarters-pro-anleitung`
          }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Funktioniert IPTV Smarters Pro auf Samsung & LG TVs?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, IPTV Smarters Pro steht für die meisten Samsung (Tizen OS) und LG (webOS) Smart TVs direkt im jeweiligen App Store zur Verfügung.'
            }
          }
        ]
      }
    ]
  },
  '/blog/iptv-bundesliga-sport-streaming': {
    path: '/blog/iptv-bundesliga-sport-streaming',
    ogImage: `${SITE_URL}/images/bundesliga-iptv-4k.webp`,
    imageAlt: 'IPTV Bundesliga Sport Streaming in 4K 60FPS - Alle Bundesliga und Champions League Spiele live streamen',
    view: 'blog-post',
    slug: 'iptv-bundesliga-sport-streaming',
    title: 'IPTV Bundesliga & Live-Sport 2026: 4K 60FPS | IPTV Kaufen DE',
    description: 'Bundesliga, Champions League & Formel 1 über IPTV streamen: Sky Sport, DAZN in 4K UHD mit 60 FPS ohne Buffering. Alle Sender und Tipps für Sportfans!',
    keywords: 'iptv bundesliga, iptv live sport, dazn iptv, sky sport iptv, champions league streaming iptv, fussball iptv 4k',
    canonicalUrl: `${SITE_URL}/blog/iptv-bundesliga-sport-streaming`,
    h1: 'IPTV Bundesliga & Live-Sport: Alle Spiele in nativem 4K mit 60 FPS',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': `${SITE_URL}/blog` },
          { '@type': 'ListItem', 'position': 3, 'name': 'IPTV Bundesliga & Sport', 'item': `${SITE_URL}/blog/iptv-bundesliga-sport-streaming` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': 'IPTV Bundesliga & Live-Sport 2026: Alle Spiele in 4K 60FPS streamen',
        'datePublished': '2026-02-10',
        'dateModified': '2026-02-10',
        'author': { '@type': 'Organization', 'name': 'IPTV Kaufen Deutsch Redaktion' },
        'publisher': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Werden alle Bundesliga-Spiele in 60 FPS übertragen?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Ja, alle Sky Sport Bundesliga und DAZN Kanäle werden mit flüssigen 50 bis 60 Vollbildern pro Sekunde (Progressive Scan) übertragen, um ein ruckelfreies Ball- und Spielerlebnis ohne Schlierenbildung zu garantieren.'
            }
          }
        ]
      }
    ]
  },
  '/privacy-policy': {
    path: '/privacy-policy',
    ogImage: `${SITE_URL}/images/iptv-kaufen-deutschland-preview.webp`,
    imageAlt: 'Datenschutz - IPTV Kaufen Deutsch',
    view: 'privacy',
    title: 'Datenschutzerklärung | IPTV Kaufen Deutsch Deutschland',
    description: 'Datenschutzerklärung von IPTV Kaufen Deutsch. Erfahren Sie, wie wir Ihre Daten schützen und maximale Anonymität beim Streaming gewährleisten.',
    keywords: 'datenschutz, privatsphäre, iptv datenschutzerklärung',
    canonicalUrl: `${SITE_URL}/privacy-policy`,
    h1: 'Datenschutzerklärung: IPTV Kaufen Deutsch',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Datenschutz', 'item': `${SITE_URL}/privacy-policy` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Werden bei IPTV Kaufen Deutsch Nutzerdaten oder Streaming-Logs gespeichert?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Nein, IPTV Kaufen Deutsch verfolgt eine strikte No-Logs-Richtlinie. Es werden weder Surf- noch Streaming-Aktivitäten protokolliert.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie werden Zahlungen auf IPTV Kaufen Deutsch geschützt?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Alle Zahlungen erfolgen über 256-Bit SSL-verschlüsselte Gateways bei zertifizierten Zahlungsdienstleistern (PayPal, Kreditkarten-Acquirer).'
            }
          }
        ]
      }
    ]
  },
  '/refund-policy': {
    path: '/refund-policy',
    ogImage: `${SITE_URL}/images/iptv-kaufen-deutschland-preview.webp`,
    imageAlt: 'Rückerstattungsrichtlinie - IPTV Kaufen Deutsch',
    view: 'refund',
    title: 'Rückerstattungsrichtlinie & Garantie | IPTV Kaufen Deutsch',
    description: 'Unsere faire Rückerstattungsrichtlinie: 7 Tage Geld-zurück-Garantie für Ihr IPTV Abonnement, falls Sie nicht zu 100% zufrieden sind.',
    keywords: 'rückerstattung, garantie, iptv geld zurück',
    canonicalUrl: `${SITE_URL}/refund-policy`,
    h1: 'Rückerstattungsrichtlinie & Geld-zurück-Garantie',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Rückerstattungsrichtlinie', 'item': `${SITE_URL}/refund-policy` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Wie funktioniert die 7-Tage-Geld-zurück-Garantie?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Sollte unser IPTV Service auf Ihren Geräten nicht wie erwartet funktionieren, können Sie innerhalb von 7 Tagen nach dem Kauf eine vollständige Rückerstattung beantragen.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie beantrage ich eine Rückerstattung?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Kontaktieren Sie einfach unseren WhatsApp Support oder schreiben Sie eine E-Mail mit Ihrer Bestellnummer – die Rückabwicklung erfolgt innerhalb von 24 bis 48 Stunden.'
            }
          }
        ]
      }
    ]
  },
  '/ueber-uns': {
    path: '/ueber-uns',
    ogImage: `${SITE_URL}/images/iptv-ueber-uns-preview.webp`,
    imageAlt: 'Über uns - IPTV Kaufen Deutsch Premium Streaming Server und 24/7 Support in Deutschland',
    view: 'ueber-uns',
    title: 'Über uns | IPTV Kaufen Deutsch Deutschland – Ihr Premium IPTV Anbieter',
    description: 'Über IPTV Kaufen Deutsch: Führender deutscher IPTV Anbieter mit 25.000+ Sendern, 4K UHD, Anti-Freeze 10.0 Servern und persönlichem 24/7 WhatsApp Support.',
    keywords: 'über uns iptv kaufen deutsch, iptv anbieter deutschland, iptv kaufen deutschland erfahrungen, premium iptv deutschland, iptv anbieter über uns',
    canonicalUrl: `${SITE_URL}/ueber-uns`,
    h1: 'Über IPTV Kaufen Deutsch: Ihr führender IPTV Anbieter in Deutschland',
    schemas: [
      baseOrgSchema,
      {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        'name': 'Über uns - IPTV Kaufen Deutsch Deutschland',
        'description': 'Informationen über IPTV Kaufen Deutsch, unsere Mission, Server-Infrastruktur und Engagement für erstklassiges 4K IPTV Streaming.',
        'mainEntity': baseOrgSchema
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE_URL}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Über uns', 'item': `${SITE_URL}/ueber-uns` }
        ]
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Wer steht hinter IPTV Kaufen Deutsch?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'IPTV Kaufen Deutsch ist ein führender deutscher IPTV Anbieter, der sich auf hochqualitatives 4K/UHD Streaming, Anti-Freeze Server-Stabilität und erstklassigen deutschsprachigen Kundensupport spezialisiert hat.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Welche Server-Infrastruktur nutzt IPTV Kaufen Deutsch?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Wir betreiben redundante High-End-Serverknotenpunkte in europäischen Rechenzentren mit direkter Glasfaseranbindung und 99.9 % Verfügbarkeitsgarantie.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Wie erreiche ich den Kundendienst von IPTV Kaufen Deutsch?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Unser Support-Team ist 24/7 über WhatsApp und unseren Live-Chat erreichbar – mit durchschnittlichen Antwortzeiten von unter 5 Minuten.'
            }
          }
        ]
      }
    ]
  },
  '/404': {
    path: '/404',
    ogImage: `${SITE_URL}/images/iptv-kaufen-deutschland-preview.webp`,
    imageAlt: '404 Seite nicht gefunden - IPTV Kaufen Deutsch',
    view: '404',
    title: '404 - Seite nicht gefunden | IPTV Kaufen Deutsch',
    description: 'Die gewünschte Seite konnte nicht gefunden werden. Entdecken Sie unsere IPTV Pakete und Senderlisten auf IPTV Kaufen Deutsch Deutschland.',
    keywords: '404, seite nicht gefunden, iptv kaufen deutsch',
    canonicalUrl: `${SITE_URL}/404`,
    h1: '404 - Seite nicht gefunden',
    noIndex: true,
    schemas: [baseOrgSchema]
  }
};

export function getRouteMeta(pathname: string): RouteMeta {
  let cleanPath = pathname || '/';
  try {
    cleanPath = decodeURIComponent(cleanPath);
  } catch {}
  cleanPath = cleanPath.trim().replace(/\/+$/, '') || '/';

  // Handle common path aliases & umlaut transliterations
  if (cleanPath === '/über-uns' || cleanPath === '/%C3%BCber-uns' || cleanPath === '/%c3%bcber-uns' || cleanPath === '/about' || cleanPath === '/about-us') {
    cleanPath = '/ueber-uns';
  }
  if (cleanPath === '/blog/iptv-vorteile-gegenüber-kabel' || cleanPath === '/blog/iptv-vorteile-gegen%C3%BCber-kabel' || cleanPath === '/blog/iptv-vorteile-gegen%c3%bcber-kabel') {
    cleanPath = '/blog/iptv-vorteile-gegenueber-kabel';
  }

  if (ROUTES_METADATA[cleanPath]) {
    return ROUTES_METADATA[cleanPath];
  }
  
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const meta = ROUTES_METADATA[cleanPath];
    if (meta) return meta;
    
    // Unknown blog slug -> return 404
    return {
      ...ROUTES_METADATA['/404'],
      path: cleanPath,
      canonicalUrl: `${SITE_URL}${cleanPath}`
    };
  }

  // Fallback to 404 Not Found for any unknown route
  return {
    ...ROUTES_METADATA['/404'],
    path: cleanPath,
    canonicalUrl: `${SITE_URL}${cleanPath}`
  };
}

export function getViewFromPath(pathname: string): { view: string; slug?: string } {
  const meta = getRouteMeta(pathname);
  return { view: meta.view, slug: meta.slug };
}

// 21 indexable routes for sitemap.xml
export const ALL_INDEXABLE_ROUTES = Object.keys(ROUTES_METADATA).filter(p => !ROUTES_METADATA[p].noIndex);

// All static HTML pages to pre-render (includes /404 for 404.html)
export const ALL_STATIC_PATHS = Object.keys(ROUTES_METADATA);

export function generateSitemapXml(): string {
  const today = new Date().toISOString().split('T')[0];

  const indexableRoutes = Object.keys(ROUTES_METADATA).filter(route => {
    const meta = ROUTES_METADATA[route];
    return meta && !meta.noIndex;
  });

  const urlsXml = indexableRoutes.map(route => {
    const encodedPath = encodeURI(route);
    const fullUrl = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${encodedPath}`;

    let priority = '0.8';
    let changefreq = 'weekly';

    if (route === '/') {
      priority = '1.0';
      changefreq = 'daily';
    } else if (route === '/blog') {
      priority = '0.9';
      changefreq = 'daily';
    } else if (['/preise', '/iptv-test', '/senderliste', '/installation', '/funktionen', '/bewertungen', '/kompatibilitaet', '/faq', '/ueber-uns'].includes(route)) {
      priority = '0.9';
      changefreq = 'weekly';
    } else if (route.startsWith('/blog/')) {
      priority = '0.8';
      changefreq = 'weekly';
    } else if (route === '/privacy-policy' || route === '/refund-policy') {
      priority = '0.5';
      changefreq = 'monthly';
    }

    return `  <url>
    <loc>${fullUrl}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;
}


