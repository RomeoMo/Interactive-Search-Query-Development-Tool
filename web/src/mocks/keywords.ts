export type KeywordGroup = {
  name: string
  items: string[]
}

const climate: KeywordGroup[] = [{
  name: 'General climate change',
  items: ['climate', 'climatic', 'climatically', 'climatology', 'climatogenic', "global warming", "global heating", "greenhouse effect", "greenhouse effects"]
},
{
  name: 'Greenhouse gasses',
  items: ["greenhouse gas",'"greenhouse gases"','GHG','"carbon dioxide"','co2','co2e','methane','ch4','"nitrous oxide"','n2o','no2','"nitric oxide"','"nitrogen dioxide"','nox','perfluorocarbons','PFCs','"sulfur hexafluoride"','SF6','"nitrogen trifluoride"','NF3','"fluorinated ethers"','HFEs','chlorofluorocarbon','chlorofluorocarbons','cfc','cfcs','refrigerant','refrigerants','hydrofluorocarbon','hydrofluorocarbons','hfc','hfcs','chlorocarbon','chlorocarbons','"carbon tetrachloride"','ccl4','"methyl chloroform"','"methyl bromide"','bromochlormethane','halons','halogen','halogens','halogenated','ozone','o3','ammonia','nh3','"carbon monoxide"','"volatile organic compound"','"volatile organic compounds"','VOCs','nmvoc','"hydroxyl radical"','"oh"','aerosol','aerosols','"black carbon"','soot','"organic carbon"','"sulfur dioxide"','"sulphur dioxide"','"oxidized sulfur"','"oxidized sulphur"','so2','sox','"sulphuric acid"','"sulfuric acid"','so4','sulfate','sulfates','"fluorinated gas"','"fluorinated gases"','"radiative forcing gas"','"radiative forcing gases"','"f gases"','"particulate matter"','pm01','"pm 01"','"pm0.1"','"pm 0.1"','pm10','"pm 10"','pm2','"pm 2"','"pm2.5"','"pm 2.5"','"pm25"','"pm 25"','"carbon emissions"','slcf','slcp','slcfs','slcps','"air pollution"','"air pollutants"','"fine particles"','"ultrafine particles"','"airborne particles"','"suspended particles"','dust','"PM emissions"','smoke','haze']
}];

const health: KeywordGroup[] = [{
    name: 'General health terms',
    items: ['health','"well being"','wellbeing','medical','medically','medicine','medicinal','clinic','clinics','hospital','hospitals','emergency','emergencies','ICU','ICUs','"intensive care"','"stroke unit"','"stroke units"','"stroke center"','"stroke centers"','"burn unit"','"burn units"','"burn center"','"burn centers"','doctor','doctors','clinician','clinicians','physician','physicians','surgeon','surgeons','surgery','surgeries','"general practitioner"','"general practitioners"','"general practice"','"general practices"','nurse','nurses','nursing','midwife','midwives','"primary care"','"secondary care"','"tertiary care"','healthcare']
  },
  {
    name: 'General health outcomes',
    items: ['mortality','fatalities','daly','dalys','disease', 'diseased','morbidity','morbidities','comorbidity','comorbidities','injury','injuries','injured','death','deaths','accident','accidents','epidemic','epidemica','epidemics','pandemic','pandemics','wound','wounds','wounded','burn','burns','burned','burnt','"quality of life"','qol','hrqol','ill','illness','illnesses','syndrome','syndromes','symptom','symptoms','infection','infections','infectious','infected']
  }
];

export const keywordCategories = {
  climate,
  health,
}