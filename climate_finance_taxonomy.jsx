import React, { useState } from 'react';
import { ChevronDown, ChevronRight, ExternalLink, Search, Filter, DollarSign, Users, Building, Globe, FileText, TrendingUp } from 'lucide-react';

const ClimateFinanceTaxonomy = () => {
  const [expandedCategories, setExpandedCategories] = useState({});
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  // Taxonomy Structure based on research and CARA project context
  const taxonomy = {
    blendedFinance: {
      id: 'blendedFinance',
      title: 'Blended Finance Mechanisms',
      icon: <TrendingUp className="w-5 h-5" />,
      description: 'Public-private-philanthropic capital structures (most relevant to Vietnam CARA project)',
      color: 'bg-blue-50 border-blue-200',
      instruments: [
        {
          name: 'Concessional Debt',
          eligibility: 'National Societies with established fiduciary systems',
          typicalSize: '€500k - €5M',
          examples: ['IFC 30 by 30 Zero', 'EIB Agricultural Programs', 'AfricaGrow Fund'],
          accessRoute: 'Through DFIs (KfW, IFC, World Bank Group)',
          keyPlayers: ['Development Finance Institutions', 'IFC', 'EIB', 'KfW'],
          relevanceToNS: 'HIGH - Vietnam pilot exploring this model',
          evidenceNeeded: ['Cost-benefit analysis of NbS', 'Track record of climate programming', 'Fiduciary capacity']
        },
        {
          name: 'First-Loss Capital',
          eligibility: 'NS with investment-ready projects',
          typicalSize: '€100k - €2M (as risk buffer)',
          examples: ['Landscape Resilience Fund', 'Green Climate Fund equity tranches'],
          accessRoute: 'Partnered with private investors + development banks',
          keyPlayers: ['Philanthropic foundations', 'DFIs', 'GCF'],
          relevanceToNS: 'MEDIUM - Requires private sector partnerships',
          evidenceNeeded: ['Bankable project pipeline', 'ROI projections', 'Risk mitigation strategy']
        },
        {
          name: 'Technical Assistance Facilities',
          eligibility: 'All NS with climate programming ambitions',
          typicalSize: '€50k - €500k',
          examples: ['AfricaGrow TA Facility', 'ADAPTA support windows'],
          accessRoute: 'Bundled with larger blended finance deals OR standalone',
          keyPlayers: ['DFIs', 'Climate Centre', 'IFRC'],
          relevanceToNS: 'VERY HIGH - Immediate access point for capacity building',
          evidenceNeeded: ['Capacity gaps assessment', 'Project preparation needs']
        },
        {
          name: 'Guarantee Structures',
          eligibility: 'NS accessing commercial loans',
          typicalSize: 'Variable (covers % of loan)',
          examples: ['Multilateral guarantees for climate SMEs', 'FIRA Mexico agricultural guarantees'],
          accessRoute: 'Through DFIs or specialized guarantee funds',
          keyPlayers: ['World Bank', 'Regional development banks', 'National development banks'],
          relevanceToNS: 'MEDIUM - For mature NS with borrowing capacity',
          evidenceNeeded: ['Credit history', 'Project cashflows', 'Collateral']
        }
      ]
    },
    philanthropicClimate: {
      id: 'philanthropicClimate',
      title: 'Philanthropic Climate Funds',
      icon: <Users className="w-5 h-5" />,
      description: 'Grant-based, flexible funding from foundations and family offices',
      color: 'bg-green-50 border-green-200',
      instruments: [
        {
          name: 'Climate Justice Funds',
          eligibility: 'Community-based organizations, NS working with vulnerable communities',
          typicalSize: '€20k - €200k',
          examples: ['Climate Justice Resilience Fund', 'Howden Foundation', 'Wellcome Trust climate grants'],
          accessRoute: 'Direct application (competitive)',
          keyPlayers: ['CJRF', 'Howden', 'Wellcome', 'CIFF', 'Family offices'],
          relevanceToNS: 'HIGH - Aligns with locally-led adaptation',
          evidenceNeeded: ['Community engagement proof', 'GESI integration', 'Local leadership']
        },
        {
          name: 'Adaptation Innovation Labs',
          eligibility: 'NS testing innovative climate finance models',
          typicalSize: '€100k - €1M',
          examples: ['Adaptation Finance Innovation Lab (EU)', 'Convergence blended finance design grants'],
          accessRoute: 'Competitive calls (typically annual)',
          keyPlayers: ['EU Horizon Europe', 'Convergence', 'Climate-KIC'],
          relevanceToNS: 'MEDIUM - For pilot/innovation phase',
          evidenceNeeded: ['Innovation thesis', 'Scalability plan', 'Partnership strategy']
        },
        {
          name: 'Princess Margriet Fund (Netherlands RC)',
          eligibility: 'IFRC network partners',
          typicalSize: '€50k - €300k',
          examples: ['Prevention and resilience projects across NS network'],
          accessRoute: 'Through Netherlands Red Cross partnership',
          keyPlayers: ['Netherlands Red Cross', 'IFRC'],
          relevanceToNS: 'VERY HIGH - Movement-specific, prevention-focused',
          evidenceNeeded: ['Project concept note', 'IFRC coordination', 'Prevention angle']
        }
      ]
    },
    paramenticInsurance: {
      id: 'parametricInsurance',
      title: 'Parametric Insurance & Risk Transfer',
      icon: <DollarSign className="w-5 h-5" />,
      description: 'Pre-agreed payouts triggered by climate thresholds (not traditional "business as usual")',
      color: 'bg-purple-50 border-purple-200',
      instruments: [
        {
          name: 'Multi-Country Risk Pools',
          eligibility: 'National governments (NS as implementing partner)',
          typicalSize: '€500k - €10M+ payouts',
          examples: ['African Risk Capacity (ARC)', 'Caribbean CCRIF', 'Pacific PCRAFI', 'SEADRIF'],
          accessRoute: 'Government membership + NS implementation partnerships',
          keyPlayers: ['ARC', 'CCRIF', 'World Bank', 'Start Network'],
          relevanceToNS: 'HIGH - NS auxiliary role ideal for rapid disbursement',
          evidenceNeeded: ['Government MOU', 'Rapid response protocols', 'Absorption capacity']
        },
        {
          name: 'Index-Based Microinsurance',
          eligibility: 'NS working with farmers, informal workers',
          typicalSize: '€20k - €200k (premium subsidies)',
          examples: ['SEWA heat insurance India', 'Kenya Livestock Insurance', 'Weather-indexed crop insurance'],
          accessRoute: 'Partnerships with microfinance + subsidy from donors',
          keyPlayers: ['InsuResilience Partnership', 'UNDP IRFF', 'Insurance Innovation Challenge winners'],
          relevanceToNS: 'MEDIUM - Requires technical insurance expertise',
          evidenceNeeded: ['Community trust structures', 'Weather data access', 'Distribution channels']
        },
        {
          name: 'Forecast-Based Financing Insurance',
          eligibility: 'NS with FbF protocols',
          typicalSize: '€50k - €500k',
          examples: ['German RC FbF', 'British RC anticipatory action', 'DREF Anticipatory Pillar'],
          accessRoute: 'Existing FbF partnerships OR DREF application',
          keyPlayers: ['German RC', 'British RC', 'Netherlands RC', 'Start Network', 'IFRC'],
          relevanceToNS: 'VERY HIGH - Movement expertise already exists',
          evidenceNeeded: ['FbF trigger protocols', 'EAPs', 'Historical trigger validation']
        }
      ]
    },
    bilateralWindows: {
      id: 'bilateralWindows',
      title: 'Bilateral & Partner NS Grants',
      icon: <Globe className="w-5 h-5" />,
      description: 'Direct funding from Partner National Societies (25k-200k typical range)',
      color: 'bg-orange-50 border-orange-200',
      instruments: [
        {
          name: 'British Red Cross Small Grants',
          eligibility: 'NS in BRC program countries',
          typicalSize: '€25k - €100k',
          examples: ['Urban resilience grants', 'FbA seed funding', 'CARA Vietnam blended finance pilot'],
          accessRoute: 'Through BRC country programs OR thematic calls',
          keyPlayers: ['British Red Cross'],
          relevanceToNS: 'HIGH - Vietnam example shows climate finance appetite',
          evidenceNeeded: ['Country relationship', 'Strategic alignment', 'Concept note']
        },
        {
          name: 'German RC Climate Resilience Funding',
          eligibility: 'NS with FbF or climate adaptation programs',
          typicalSize: '€50k - €500k',
          examples: ['FbF expansion', 'Multi-hazard early warning', 'Community adaptation'],
          accessRoute: 'Direct partnership OR through IFRC coordination',
          keyPlayers: ['German Red Cross'],
          relevanceToNS: 'VERY HIGH - Active in climate finance space',
          evidenceNeeded: ['FbF protocols OR adaptation track record']
        },
        {
          name: 'Netherlands RC / Princess Margriet',
          eligibility: 'NS focusing on prevention',
          typicalSize: '€50k - €300k',
          examples: ['Disaster prevention', 'Climate resilience', 'NbS'],
          accessRoute: 'Contact: ldekoning@redcross.nl',
          keyPlayers: ['Netherlands Red Cross', 'Princess Margriet Fund'],
          relevanceToNS: 'VERY HIGH - Prevention mandate aligns with adaptation',
          evidenceNeeded: ['Prevention/adaptation project', 'IFRC connection']
        },
        {
          name: 'Nordic RC Climate Partnerships',
          eligibility: 'NS in Nordic focus regions',
          typicalSize: '€30k - €150k',
          examples: ['Arctic adaptation', 'Regional climate programs'],
          accessRoute: 'Through Nordic bilateral programs',
          keyPlayers: ['Danish RC', 'Norwegian RC', 'Swedish RC', 'Finnish RC'],
          relevanceToNS: 'MEDIUM - Geographic focus constraints',
          evidenceNeeded: ['Regional alignment', 'Partnership history']
        }
      ]
    },
    multilateralFunds: {
      id: 'multilateralFunds',
      title: 'Multilateral Climate Funds (Beyond GCF)',
      icon: <Building className="w-5 h-5" />,
      description: 'Global funds with NS access potential (not just Green Climate Fund)',
      color: 'bg-red-50 border-red-200',
      instruments: [
        {
          name: 'Adaptation Fund',
          eligibility: 'NS as implementing entities (requires accreditation)',
          typicalSize: '€500k - €10M',
          examples: ['Regional adaptation programs', 'Community-based adaptation'],
          accessRoute: 'National Implementing Entity accreditation OR through accredited partners',
          keyPlayers: ['Adaptation Fund Board', 'UNEP', 'UNDP'],
          relevanceToNS: 'MEDIUM - High accreditation barrier',
          evidenceNeeded: ['Fiduciary standards', 'Environmental/social safeguards', 'Track record']
        },
        {
          name: 'GEF Small Grants Programme',
          eligibility: 'Community-based organizations (NS as partner)',
          typicalSize: '€30k - €50k',
          examples: ['Community conservation', 'Climate-smart agriculture', 'Ecosystem restoration'],
          accessRoute: 'Country-specific application windows',
          keyPlayers: ['UNDP', 'GEF'],
          relevanceToNS: 'MEDIUM - Small size, community focus',
          evidenceNeeded: ['Community engagement', 'Environmental focus']
        },
        {
          name: 'Loss & Damage Fund (FRLD)',
          eligibility: 'NS in vulnerable countries (evolving eligibility)',
          typicalSize: 'TBD (fund operational 2025+)',
          examples: ['Nov 2025 call for proposals', 'Non-economic L&D focus'],
          accessRoute: 'Direct access OR through implementing entities',
          keyPlayers: ['FRLD Board', 'Santiago Network', 'Norwegian RC advisory role'],
          relevanceToNS: 'HIGH - Emerging opportunity, NS well-positioned',
          evidenceNeeded: ['L&D programming', 'Vulnerable community access', 'Non-economic loss expertise']
        },
        {
          name: 'Climate Investment Funds (CIF)',
          eligibility: 'Through national governments or MDBs',
          typicalSize: '€1M - €50M+',
          examples: ['Pilot Program for Climate Resilience', 'Scaling Up Renewable Energy'],
          accessRoute: 'Government-led OR MDB partnership',
          keyPlayers: ['World Bank', 'AfDB', 'ADB', 'IDB'],
          relevanceToNS: 'LOW-MEDIUM - Large scale, government-led',
          evidenceNeeded: ['Government partnership', 'Large-scale implementation capacity']
        }
      ]
    },
    innovativeModels: {
      id: 'innovativeModels',
      title: 'Innovative Climate Finance Models',
      icon: <FileText className="w-5 h-5" />,
      description: 'Emerging mechanisms National Societies should track',
      color: 'bg-yellow-50 border-yellow-200',
      instruments: [
        {
          name: 'Payment for Ecosystem Services (PES)',
          eligibility: 'NS implementing NbS with measurable environmental benefits',
          typicalSize: '€100k - €2M',
          examples: ['Blue carbon credits + parametric insurance (Philippines mangroves)', 'Watershed protection payments'],
          accessRoute: 'Carbon credit markets OR bilateral PES agreements',
          keyPlayers: ['Conservation International', 'TNC', 'Carbon credit platforms'],
          relevanceToNS: 'MEDIUM - NbS programs could monetize this',
          evidenceNeeded: ['NbS with measurable carbon/biodiversity impact', 'MRV capacity']
        },
        {
          name: 'Resilience Bonds',
          eligibility: 'NS in partnership with municipalities',
          typicalSize: '€500k - €10M',
          examples: ['DC Water Environmental Impact Bond', 'Forest resilience bonds'],
          accessRoute: 'Municipal partnerships + impact investors',
          keyPlayers: ['Impact investors', 'Municipal governments', 'Development banks'],
          relevanceToNS: 'LOW-MEDIUM - Complex structuring required',
          evidenceNeeded: ['Measurable resilience outcomes', 'Municipal partnerships', 'Investment-grade metrics']
        },
        {
          name: 'Climate Catalysts Programme (UNDP)',
          eligibility: 'Organizations in Asia-Pacific',
          typicalSize: '€50k - €200k (grant + technical support)',
          examples: ['Resilience innovations', 'Climate entrepreneurship support'],
          accessRoute: 'Annual application cycles',
          keyPlayers: ['UNDP Asia-Pacific'],
          relevanceToNS: 'MEDIUM - Geographic focus on Asia-Pacific',
          evidenceNeeded: ['Innovation component', 'Asia-Pacific presence']
        },
        {
          name: 'National Climate Facilities',
          eligibility: 'NS in countries establishing these',
          typicalSize: '€200k - €5M',
          examples: ['Malaysia National Energy Transition Facility', 'Pentagreen Capital Singapore'],
          accessRoute: 'Country-specific application to facility',
          keyPlayers: ['National governments', 'Temasek', 'National development banks'],
          relevanceToNS: 'MEDIUM - Emerging model, track for replication',
          evidenceNeeded: ['In-country presence', 'Bankable projects', 'National priorities alignment']
        }
      ]
    }
  };

  const allInstruments = Object.values(taxonomy).flatMap(category => 
    category.instruments.map(instrument => ({
      ...instrument,
      category: category.title,
      categoryId: category.id,
      color: category.color
    }))
  );

  const filteredInstruments = allInstruments.filter(instrument => {
    const matchesSearch = searchTerm === '' || 
      instrument.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      instrument.examples.some(ex => ex.toLowerCase().includes(searchTerm.toLowerCase())) ||
      instrument.keyPlayers.some(kp => kp.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = selectedFilter === 'all' || 
      (selectedFilter === 'high' && instrument.relevanceToNS.includes('HIGH')) ||
      (selectedFilter === 'medium' && instrument.relevanceToNS.includes('MEDIUM')) ||
      (selectedFilter === 'small' && parseInt(instrument.typicalSize.replace(/[€k-]/g, '')) < 100);
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border-2 border-red-100">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                Climate Finance Taxonomy for National Societies
              </h1>
              <p className="text-lg text-gray-600">
                "Non-Business-As-Usual" Climate Finance Research Framework
              </p>
            </div>
            <div className="bg-red-100 rounded-lg p-4">
              <div className="text-sm text-red-700 font-semibold">RCRC Climate Centre</div>
              <div className="text-xs text-red-600">Amy Campbell • Feb 2026</div>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-700">{Object.keys(taxonomy).length}</div>
              <div className="text-sm text-blue-600">Finance Categories</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-700">{allInstruments.length}</div>
              <div className="text-sm text-green-600">Funding Instruments</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-700">Vietnam CARA</div>
              <div className="text-sm text-purple-600">Pilot Case Study</div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search instruments, examples, or key players..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedFilter === 'all' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedFilter('high')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedFilter === 'high' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                High Priority
              </button>
              <button
                onClick={() => setSelectedFilter('small')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  selectedFilter === 'small' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Small Grants (&lt;€100k)
              </button>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            Showing {filteredInstruments.length} of {allInstruments.length} instruments
          </div>
        </div>

        {/* Taxonomy Categories */}
        <div className="space-y-6">
          {Object.values(taxonomy).map((category) => (
            <div key={category.id} className={`bg-white rounded-xl shadow-md overflow-hidden border-2 ${category.color}`}>
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-lg shadow-sm">
                    {category.icon}
                  </div>
                  <div className="text-left">
                    <h2 className="text-2xl font-bold text-gray-900">{category.title}</h2>
                    <p className="text-sm text-gray-600 mt-1">{category.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                    {category.instruments.length} instruments
                  </span>
                  {expandedCategories[category.id] ? 
                    <ChevronDown className="w-6 h-6 text-gray-400" /> : 
                    <ChevronRight className="w-6 h-6 text-gray-400" />
                  }
                </div>
              </button>

              {expandedCategories[category.id] && (
                <div className="p-6 bg-gray-50 border-t border-gray-200">
                  <div className="grid gap-6">
                    {category.instruments.map((instrument, idx) => (
                      <div key={idx} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{instrument.name}</h3>
                            <div className="flex gap-2 mb-3">
                              <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                                instrument.relevanceToNS.includes('VERY HIGH') ? 'bg-green-100 text-green-700' :
                                instrument.relevanceToNS.includes('HIGH') ? 'bg-blue-100 text-blue-700' :
                                instrument.relevanceToNS.includes('MEDIUM') ? 'bg-yellow-100 text-yellow-700' :
                                'bg-gray-100 text-gray-700'
                              }`}>
                                {instrument.relevanceToNS}
                              </span>
                              <span className="text-xs px-3 py-1 rounded-full font-medium bg-purple-100 text-purple-700">
                                {instrument.typicalSize}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="font-semibold text-gray-700 mb-1">Eligibility:</div>
                            <div className="text-gray-600">{instrument.eligibility}</div>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-700 mb-1">Access Route:</div>
                            <div className="text-gray-600">{instrument.accessRoute}</div>
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="font-semibold text-gray-700 mb-2">Key Players:</div>
                          <div className="flex flex-wrap gap-2">
                            {instrument.keyPlayers.map((player, i) => (
                              <span key={i} className="bg-gray-100 px-3 py-1 rounded-full text-xs text-gray-700">
                                {player}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4">
                          <div className="font-semibold text-gray-700 mb-2">Examples:</div>
                          <ul className="space-y-1">
                            {instrument.examples.map((example, i) => (
                              <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                                <span className="text-red-500 mt-1">•</span>
                                <span>{example}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                          <div className="font-semibold text-yellow-900 text-sm mb-2">Evidence Needed for NS Access:</div>
                          <ul className="space-y-1">
                            {instrument.evidenceNeeded.map((evidence, i) => (
                              <li key={i} className="text-sm text-yellow-800 flex items-start gap-2">
                                <span className="text-yellow-600 mt-1">✓</span>
                                <span>{evidence}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Key Insights Footer */}
        <div className="mt-8 bg-gradient-to-r from-red-600 to-red-700 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Key Research Insights</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <span className="bg-white text-red-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                Immediate Access Points for NS
              </h3>
              <ul className="space-y-2 text-sm ml-10">
                <li>• Partner NS bilateral grants (€25-200k)</li>
                <li>• FbF/Anticipatory action funding (existing networks)</li>
                <li>• Technical assistance facilities (capacity building)</li>
                <li>• Princess Margriet Fund (prevention focus)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <span className="bg-white text-red-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                Medium-Term Opportunities
              </h3>
              <ul className="space-y-2 text-sm ml-10">
                <li>• Blended finance pilots (Vietnam CARA model)</li>
                <li>• Loss & Damage Fund (Nov 2025 onwards)</li>
                <li>• Parametric insurance partnerships</li>
                <li>• Climate justice philanthropic funds</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <span className="bg-white text-red-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                Barriers to Overcome
              </h3>
              <ul className="space-y-2 text-sm ml-10">
                <li>• Fiduciary capacity for larger funds</li>
                <li>• Evidence of cost-benefit (CBA) for NbS</li>
                <li>• Investment-grade project pipelines</li>
                <li>• MRV (monitoring, reporting, verification) systems</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <span className="bg-white text-red-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                Vietnam CARA Project Role
              </h3>
              <ul className="space-y-2 text-sm ml-10">
                <li>• Blended finance proof-of-concept</li>
                <li>• Cost-benefit analysis methodology for NbS</li>
                <li>• Training on climate finance tools</li>
                <li>• Template for other NS to replicate</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-8 border-2 border-blue-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recommended Next Steps for Climate Centre</h2>
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-blue-50 rounded-lg">
              <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">1</div>
              <div>
                <div className="font-bold text-gray-900">Create NS Climate Finance Readiness Tracker</div>
                <div className="text-sm text-gray-600 mt-1">Map 10-15 NS against eligibility criteria for each instrument type</div>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-green-50 rounded-lg">
              <div className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">2</div>
              <div>
                <div className="font-bold text-gray-900">Develop "Small Grants Access Pack"</div>
                <div className="text-sm text-gray-600 mt-1">Templates, concept note guide, budget formats for €25-100k opportunities (fastest path to funding)</div>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-purple-50 rounded-lg">
              <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">3</div>
              <div>
                <div className="font-bold text-gray-900">Document Vietnam CARA Learnings</div>
                <div className="text-sm text-gray-600 mt-1">Extract replicable model from blended finance pilot + CBA methodology for NbS</div>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-yellow-50 rounded-lg">
              <div className="bg-yellow-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">4</div>
              <div>
                <div className="font-bold text-gray-900">Engage Loss & Damage Fund</div>
                <div className="text-sm text-gray-600 mt-1">Connect with Norwegian RC, track Nov 2025 call, position NS for L&D access</div>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-red-50 rounded-lg">
              <div className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">5</div>
              <div>
                <div className="font-bold text-gray-900">Build Funder Engagement Strategy</div>
                <div className="text-sm text-gray-600 mt-1">Prioritize: Princess Margriet, Partner NS bilaterals, Climate justice funds, InsuResilience partnerships</div>
              </div>
            </div>
          </div>
        </div>

        {/* Methodology Note */}
        <div className="mt-6 bg-gray-100 rounded-lg p-6 text-sm text-gray-700">
          <h3 className="font-bold mb-2">Research Methodology:</h3>
          <p>This taxonomy was developed through: (1) Analysis of Vietnam CARA TORs from British Red Cross/Climate Centre/IFRC; (2) Review of past RCRC climate finance projects; (3) Web search of blended finance mechanisms, parametric insurance models, and philanthropic climate funds; (4) Identification of "non-business-as-usual" finance (beyond traditional GCF/multilateral windows). Focus on €25k-€5M range accessible to National Societies with varying levels of capacity.</p>
        </div>
      </div>
    </div>
  );
};

export default ClimateFinanceTaxonomy;
