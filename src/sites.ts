export type Site = {
  id: string
  name: string
  place: string
  point: [number, number]
  year: number
  stop: string
  stage: string
  today: string
  story: string[]
  photo: string
  caption: string
  credit: string
  license: string
  file: string
  records: [string, string][]
}

export const sites: Site[] = [
  {
    id: 'zwentendorf',
    name: 'Zwentendorf',
    place: 'Lower Austria, Austria',
    point: [15.8847, 48.3544],
    year: 1972,
    stop: '1978 referendum',
    stage: 'Complete',
    today: 'Training centre and film location',
    story: [
      'Austria put its first nuclear power station to a vote. On 5 November 1978 the plant was already standing beside the Danube. The question was whether to switch it on.',
      'The “no” side won with 50.47%. That sliver of a majority gave Zwentendorf a strange second life. Technicians can practise inside parts of a reactor that would be radioactive anywhere else. A film crew can walk in and do another take.',
    ],
    photo: 'at0',
    caption: 'The completed station on the Danube, 2018.',
    credit: 'C.Stadler/Bwag',
    license: 'CC BY-SA 4.0',
    file: 'Zwentendorf_-_Kraftwerk_(1).JPG',
    records: [
      ['Station history', 'https://www.zwentendorf.com/SpecialPages/Gestern'],
      ['Film location', 'https://zwentendorf.com/SpecialPages/Filmlocation'],
      ['Training centre', 'https://windows2008.zwentendorf.com/en/training-centre/'],
    ],
  },
  {
    id: 'kalkar',
    name: 'Kalkar',
    place: 'North Rhine-Westphalia, Germany',
    point: [6.32694, 51.76306],
    year: 1973,
    stop: 'Licensing impasse, 1991',
    stage: 'Built and tested',
    today: 'Wunderland amusement park',
    story: [
      'Look closely at the mountains. Someone painted them on the cooling tower. A climber can scale the outside of a concrete Alp on the flat banks of the Rhine.',
      'The SNR-300 was supposed to breed more fuel than it used. Germany, Belgium and the Netherlands ordered it in 1972. Safety changes drove up the cost, protesters gathered at the gates and the state government resisted licensing. The finished plant waited years for permission to run. Then the partners gave up.',
    ],
    photo: 'park0',
    caption: 'The climbing wall at Wunderland Kalkar, 2008.',
    credit: 'Koetjuh',
    license: 'Public domain',
    file: 'Koeltoren_als_klimwand_in_Wunderland_Kalkar.jpg',
    records: [
      ['IAEA project history', 'https://www-pub.iaea.org/MTCD/Publications/PDF/te_1691_web.pdf#page=184'],
      ['The Guardian', 'https://www.theguardian.com/culture/1999/nov/22/artsfeatures'],
      ['SNR-300 timeline', 'https://en.wikipedia.org/wiki/SNR-300'],
    ],
  },
  {
    id: 'zarnowiec',
    name: 'Żarnowiec',
    place: 'Pomerania, Poland',
    point: [18.0889, 54.74323],
    year: 1982,
    stop: 'Liquidation, 1990',
    stage: 'Eight years of work',
    today: 'Ruins and a floating solar proposal',
    story: [
      'Before they could build Poland’s first nuclear station, the crews built a small town’s worth of ordinary things. A canteen. A boiler house. A sewage works. Beside the lake they raised a weather mast 205 metres tall.',
      'After Chernobyl, protests grew. Poland’s financial crisis starved the site of money. On 17 December 1990 the government ordered liquidation. Workers dismantled equipment for scrap. In 2023 the local economic zone announced a plan to float solar panels on the rainwater ponds.',
    ],
    photo: 'pl1',
    caption: 'Unfinished reactor buildings beside Lake Żarnowiec, 2006.',
    credit: 'Michał Kotas',
    license: 'CC BY 2.5',
    file: 'Ejz_bloki.jpg',
    records: [
      ['Polish government', 'https://www.gov.pl/web/polski-atom/polska-elektrownia-jadrowa-w-zarnowcu'],
      [
        'Solar proposal',
        'https://www.strefa.gda.pl/aktualnosci/1468-z-elektrowni-w-zarnowcu-wreszcie-poplynie-prad',
      ],
    ],
  },
  {
    id: 'bataan',
    name: 'Bataan',
    place: 'Morong, Philippines',
    point: [120.314, 14.6291],
    year: 1976,
    stop: 'Shelved in 1986',
    stage: 'Built by 1984',
    today: 'Mothballed and maintained',
    story: [
      'Oil had become painfully expensive. On a headland west of Manila, the Marcos government set out to give Luzon another way to keep the lights on. It took eight years to build the station. No one ever loaded the fuel.',
      'Questions about cost and earthquake risk followed the project into a new presidency. On 30 April 1986, four days after Chernobyl, Corazon Aquino’s cabinet decided to leave the reactor idle. The Philippines kept paying for the plant until 2007. For more than two decades, the bill arrived without the electricity.',
    ],
    photo: 'ph0',
    caption: 'The reactor building at Napot Point, 2011.',
    credit: 'Jiru27',
    license: 'CC BY-SA 3.0',
    file: 'Bataan_Nuclear_Powerplant.jpg',
    records: [
      [
        'World Nuclear Association',
        'https://world-nuclear.org/Information-Library/Country-Profiles/Countries-O-S/Philippines',
      ],
      ['Cabinet decision', 'https://elibrary.judiciary.gov.ph/thebookshelf/showdocs/5/6393'],
      ['Plant history', 'https://en.wikipedia.org/wiki/Bataan_Nuclear_Power_Plant'],
    ],
  },
  {
    id: 'bellefonte',
    name: 'Bellefonte',
    place: 'Hollywood, Alabama, USA',
    point: [-85.92917, 34.70861],
    year: 1975,
    stop: 'Work suspended, 1988',
    stage: 'Unit 1 estimated at 88%',
    today: 'Unfinished, permits lapsed in 2021',
    story: [
      'From the air it looks as though someone could turn a key. Two cooling towers stand beside two reactor buildings. Beyond them the Tennessee River bends away into the hills.',
      'Electricity demand fell short of forecasts. When the Tennessee Valley Authority suspended work, it put the first unit at about 88% complete. Then the percentage ran backwards. Crews removed pumps, motors and pipes for sale or for use at other plants.',
    ],
    photo: 'al0',
    caption: 'The twin units at Bellefonte, seen from above.',
    credit: 'Tennessee Valley Authority',
    license: 'Public domain',
    file: 'Bellefonte_Nuclear_Power_Plant.jpg',
    records: [
      ['Project history', 'https://en.wikipedia.org/wiki/Bellefonte_Nuclear_Plant'],
      ['NRC permit record', 'https://www.govinfo.gov/content/pkg/FR-2023-10-13/pdf/2023-22628.pdf'],
      [
        'TVA extension request',
        'https://world-nuclear-news.org/Articles/TVA-requests-extension-to-Bellefonte-1-permit',
      ],
    ],
  },
  {
    id: 'zimmer',
    name: 'Zimmer',
    place: 'Moscow, Ohio, USA',
    point: [-84.22806, 38.86639],
    year: 1972,
    stop: 'Conversion agreed, 1984',
    stage: 'Once put at 97%',
    today: 'Coal station retired in 2022',
    story: [
      'There is a smokestack in this picture. The station on the Ohio River finally began producing electricity in 1991. It burned coal for the next three decades.',
      'At one point the owners thought the nuclear plant was 97% finished. Inspectors found serious problems with construction and quality control. The cost of proving the work sound helped sink the project. The owners kept the site, changed the fuel and built a smokestack.',
    ],
    photo: 'us0',
    caption: 'The coal-fired station on the Ohio River, 2017.',
    credit: 'Antony-22',
    license: 'CC BY-SA 4.0',
    file: 'William_H._Zimmer_Power_Station_aerial_2017a.jpg',
    records: [
      ['NRC evaluation', 'https://ntrl.ntis.gov/NTRL/dashboard/searchResults/titleDetail/NUREG0969.xhtml'],
      ['Ohio Supreme Court', 'https://www.supremecourt.ohio.gov/rod/docs/pdf/0/1993/1993-Ohio-67.pdf'],
      ['Station history', 'https://en.wikipedia.org/wiki/William_H._Zimmer_Power_Station'],
    ],
  },
  {
    id: 'shoreham',
    name: 'Shoreham',
    place: 'Long Island, New York, USA',
    point: [-72.865, 40.96111],
    year: 1973,
    stop: 'Shutdown deal, 1989',
    stage: 'Low-power tests',
    today: 'Decommissioned',
    story: [
      'One exception to our title sits on Long Island Sound. Shoreham did go critical. In 1985 the operators ran the reactor at low power. It never entered commercial service.',
      'Long Island is narrow. The bridges to the mainland are far to the west. Imagine asking everyone near the plant to leave at once. Suffolk County officials concluded they couldn’t guarantee a safe evacuation. In 1992 the local power authority took ownership of a multibillion-dollar plant for one dollar.',
    ],
    photo: 'ny0',
    caption: 'Shoreham from the water’s edge, 2007.',
    credit: 'Paul Searing (meta nemegi)',
    license: 'CC BY 2.0',
    file: 'Shoreham_Nuclear_Power_Plant.jpg',
    records: [
      [
        'New York State commission',
        'https://www.lipower.org/wp-content/uploads/2023/11/20231117-NYS-Legislative-Commission-Final-Report.pdf#page=27',
      ],
      ['First criticality', 'https://world-nuclear.org/nuclear-reactor-database/details/SHOREHAM'],
      ['Shoreham history', 'https://en.wikipedia.org/wiki/Shoreham_Nuclear_Power_Plant'],
    ],
  },
]
