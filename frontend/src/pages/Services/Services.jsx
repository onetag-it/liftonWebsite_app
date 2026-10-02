import React, { useState } from 'react';
import {
  Shield,
  Zap,
  Wind,
  VolumeX,
  TrendingUp,
  Building2,
  Phone,
  Palette,
  AlertTriangle,
  Cpu,
  Wifi,
  BarChart3,
  Clock,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Sparkles,
  Leaf,
  Thermometer,
  Weight,
  Pin,
  X,
  Wrench,
  Settings,
  RefreshCw,
  Gauge,
  LockKeyhole,
  Camera,
  Lightbulb,
  Radio,
  Accessibility,
  Cog,
  DoorOpen,
  BatteryCharging,
  ClipboardCheck,
  Hammer,
  FileCheck,
  Search,
  Activity,
  MonitorSmartphone
} from 'lucide-react';

const BRAND = '#155dfc';
const BRAND_DARK = '#0f46c7';
const BRAND_LIGHT = '#e8effe';
const BRAND_MID = '#c7d8fd';

const ServicesPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const scrollDown = () => {
    window.scrollBy({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const scrollToProcess = () => {
    document.getElementById('process')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const serviceCategories = [
    {
      id: 'amc',
      number: '01',
      title: 'Annual Maintenance Contract — AMC',
      shortTitle: 'AMC',
      subtitle: 'Preventive Maintenance for Reliable Elevator Performance',
      icon: Shield,
      description:
        'Regular maintenance is essential for safe and dependable elevator operation. Lifton Elevators offers structured AMC programs designed to identify potential problems before they become major breakdowns.',
      items: [
        'Regular preventive maintenance visits',
        'Inspection of elevator safety systems',
        'Checking of traction machine and motor',
        'Controller and electrical system inspection',
        'Door operator inspection and adjustment',
        'Landing door and cabin door inspection',
        'Rope and sheave inspection',
        'Brake inspection and adjustment',
        'Overspeed governor inspection',
        'Safety gear inspection',
        'Guide shoe and roller inspection',
        'Limit switch inspection',
        'Leveling accuracy checking',
        'Cabin lighting and fan checking',
        'Emergency alarm inspection',
        'Intercom/GSM system checking',
        'Battery and ARD system inspection',
        'Lubrication and adjustment of required components',
        'Cleaning of critical elevator components',
        'Breakdown support',
        'Preventive maintenance reports',
        'Safety recommendations and service records'
      ],
      options: [
        {
          title: 'Basic AMC',
          description:
            'Routine preventive maintenance and breakdown support.'
        },
        {
          title: 'Comprehensive AMC',
          description:
            'Preventive maintenance, breakdown service and agreed replacement of specified consumable/wear components.'
        },
        {
          title: 'Semi-Comprehensive AMC',
          description:
            'Service plans designed according to building usage, elevator age, traffic and customer requirements.'
        }
      ]
    },
    {
      id: 'repair',
      number: '02',
      title: 'Elevator Repair & Breakdown Service',
      shortTitle: 'Repair & Breakdown',
      subtitle: 'Fast Response When Your Elevator Needs Attention',
      icon: Wrench,
      description:
        'Unexpected elevator breakdowns can affect residents, employees, customers and building operations. Lifton Elevators provides systematic troubleshooting and repair services to restore elevator operation efficiently.',
      items: [
        'Elevator breakdown troubleshooting',
        'Electrical fault diagnosis',
        'Controller fault inspection',
        'Drive and VVVF troubleshooting',
        'Door system troubleshooting',
        'Landing door inspection',
        'Cabin door inspection',
        'Brake system inspection',
        'Motor and traction system checking',
        'Leveling fault correction',
        'Safety circuit inspection',
        'Limit switch checking',
        'Emergency system inspection',
        'Fault diagnosis and corrective action',
        'Component replacement where required',
        'Post-repair testing',
        'Operational verification',
        'Breakdown service support'
      ]
    },
    {
      id: 'partial',
      number: '03',
      title: 'Partial Elevator Modernization',
      shortTitle: 'Partial MOD',
      subtitle: 'Upgrade What You Need — Without Replacing the Entire Elevator',
      icon: Settings,
      description:
        'Partial modernization is an economical solution when the existing elevator structure and major components are still suitable for continued use. We assess the existing elevator and replace or upgrade selected components that are outdated, inefficient or difficult to maintain.',
      groups: [
        {
          title: 'Controller Upgrade',
          icon: Cpu,
          items: [
            'New-generation elevator controller',
            'Improved control logic',
            'Better leveling accuracy',
            'Improved diagnostic functions',
            'Compatibility with modern safety systems'
          ]
        },
        {
          title: 'Drive / VFD Upgrade',
          icon: Gauge,
          items: [
            'Modern variable-frequency drive',
            'Smoother acceleration and deceleration',
            'Improved ride comfort',
            'Better motor control',
            'Potential energy-efficiency improvements'
          ]
        },
        {
          title: 'Door Operator Upgrade',
          icon: DoorOpen,
          items: [
            'Automatic door operator',
            'Smooth opening and closing',
            'Improved door performance',
            'Reduced door-related breakdowns'
          ]
        },
        {
          title: 'COP / LOP Upgrade',
          icon: MonitorSmartphone,
          items: [
            'New cabin operating panel',
            'New landing operating panels',
            'Touch or button options',
            'Floor indicators',
            'Emergency buttons',
            'Modern stainless-steel finishes'
          ]
        },
        {
          title: 'Cabin Upgrade',
          icon: Building2,
          items: [
            'New cabin interiors',
            'Stainless-steel panels',
            'Ceiling and LED lighting',
            'Handrails',
            'Flooring',
            'Mirrors',
            'Decorative finishes'
          ]
        },
        {
          title: 'Safety Upgrade',
          icon: Shield,
          items: [
            'Overspeed governor',
            'Safety gear',
            'Door locks',
            'Emergency alarm',
            'Intercom',
            'ARD',
            'Light curtain',
            'Rope guard',
            'Other applicable safety components'
          ]
        }
      ]
    },
    {
      id: 'full',
      number: '04',
      title: 'Full Elevator Modernization — Full MOD',
      shortTitle: 'Full MOD',
      subtitle: 'Transform Your Existing Elevator into a Modern Vertical Transportation System',
      icon: RefreshCw,
      description:
        'When an elevator has reached the end of its economical service life or multiple major systems are outdated, a complete modernization can provide a practical alternative to replacing the entire installation.',
      groups: [
        {
          title: 'Control & Drive',
          icon: Cpu,
          items: [
            'New elevator controller',
            'VVVF/VFD drive',
            'New control panels',
            'Modern control technology',
            'Fault diagnostics',
            'Improved leveling'
          ]
        },
        {
          title: 'Machine & Traction',
          icon: Cog,
          items: [
            'Traction machine assessment/replacement',
            'Motor-related upgrades',
            'Brake system upgrade',
            'Traction sheave assessment',
            'Rope replacement where required'
          ]
        },
        {
          title: 'Door System',
          icon: DoorOpen,
          items: [
            'Automatic door operator',
            'Cabin door',
            'Landing doors',
            'Door locks',
            'Door safety sensors/light curtain'
          ]
        },
        {
          title: 'Cabin',
          icon: Building2,
          items: [
            'Complete cabin refurbishment',
            'Stainless-steel interior',
            'New ceiling',
            'LED lighting',
            'Handrails',
            'Flooring',
            'Mirrors',
            'COP',
            'Floor display'
          ]
        },
        {
          title: 'Safety',
          icon: Shield,
          items: [
            'Overspeed governor',
            'Progressive safety gear where applicable',
            'Buffers',
            'Door locks',
            'Emergency alarm',
            'Intercom',
            'ARD',
            'Emergency lighting',
            'Safety switches and circuits'
          ]
        },
        {
          title: 'Access & Security',
          icon: LockKeyhole,
          items: [
            'RFID/smart card',
            'Biometric access',
            'PIN/password access',
            'Face recognition',
            'CCTV integration',
            'Floor-wise access control'
          ]
        }
      ]
    },
    {
      id: 'upgradation',
      number: '05',
      title: 'Elevator Upgradation',
      shortTitle: 'Upgradation',
      subtitle: 'Bring Your Existing Elevator Up to Modern Standards',
      icon: TrendingUp,
      description:
        'Lifton Elevators provides targeted upgrades to improve the performance, safety, appearance, convenience and technology of existing elevators.',
      groups: [
        {
          title: 'Safety Upgrades',
          icon: Shield,
          items: [
            'Door safety systems',
            'Light curtains',
            'Emergency alarm',
            'Intercom',
            'ARD',
            'Overspeed governor',
            'Safety gear',
            'Emergency lighting'
          ]
        },
        {
          title: 'Technology Upgrades',
          icon: Cpu,
          items: [
            'Touchscreen COP',
            'Touchless operation',
            'RFID access',
            'Smart card access',
            'Biometric access',
            'PIN access',
            'Face recognition',
            'GSM communication',
            'CCTV',
            'Remote monitoring options'
          ]
        },
        {
          title: 'Performance Upgrades',
          icon: Activity,
          items: [
            'VVVF drive',
            'Controller modernization',
            'Door operator modernization',
            'Improved leveling',
            'Ride-comfort improvement',
            'Energy-efficient components'
          ]
        },
        {
          title: 'Aesthetic Upgrades',
          icon: Palette,
          items: [
            'New cabin interiors',
            'SS mirror/hairline finishes',
            'New ceiling',
            'LED lighting',
            'New flooring',
            'Handrails',
            'COP/LOP',
            'Digital indicators'
          ]
        }
      ]
    },
    {
      id: 'aesthetic',
      number: '06',
      title: 'Elevator Aesthetic Renovation',
      shortTitle: 'Aesthetic Renovation',
      subtitle: 'Give Your Existing Elevator a Completely New Look',
      icon: Palette,
      description:
        'If the elevator is mechanically sound but its interior has become outdated, Lifton Elevators can renovate the cabin without necessarily replacing the complete elevator system.',
      items: [
        'Stainless-steel cabin panels',
        'Decorative laminates',
        'Mirror finishes',
        'Hairline finishes',
        'Gold/rose-gold decorative finishes',
        'New false ceiling',
        'LED lighting',
        'New flooring',
        'Designer handrails',
        'Mirrors',
        'New COP',
        'Digital floor indicators',
        'Customized cabin designs'
      ]
    },
    {
      id: 'energy',
      number: '07',
      title: 'Energy & Performance Upgrades',
      shortTitle: 'Energy & Performance',
      subtitle: 'Better Efficiency. Smoother Operation. Lower Operating Costs',
      icon: Leaf,
      description:
        'Older elevator systems may consume more energy and require frequent maintenance. Modernization can improve the overall operating performance of suitable installations.',
      items: [
        'VVVF/VFD drive systems',
        'Energy-efficient motors where applicable',
        'LED cabin lighting',
        'Automatic cabin lighting/fan controls',
        'Modern door operators',
        'Improved controller technology',
        'Regenerative drive options where technically suitable',
        'Improved standby/energy-saving functions'
      ]
    },
    {
      id: 'safety',
      number: '08',
      title: 'Safety Modernization',
      shortTitle: 'Safety',
      subtitle: 'Upgrade Safety. Protect Passengers. Improve Reliability',
      icon: Shield,
      description:
        'Safety modernization focuses on replacing outdated or deteriorated safety components and improving the elevator’s safety systems according to the applicable requirements for the installation.',
      items: [
        'Overspeed Governor — OSG',
        'Safety gear',
        'Progressive safety systems',
        'Buffers',
        'Door locks',
        'Light curtain',
        'Emergency alarm',
        'Intercom',
        'ARD',
        'Emergency lighting',
        'Door safety circuit',
        'Limit switches',
        'Rope guard',
        'Emergency stop arrangements',
        'Safety circuit monitoring'
      ]
    },
    {
      id: 'smart',
      number: '09',
      title: 'Smart Elevator Upgrades',
      shortTitle: 'Smart Upgrades',
      subtitle: 'Turn Your Existing Elevator into a Smarter Elevator',
      icon: Wifi,
      description:
        'Modern technology can be integrated into suitable existing elevators to improve security, convenience and building management.',
      items: [
        'RFID & Smart Card Access',
        'Biometric Fingerprint Access',
        'PIN/Password Access',
        'Face Recognition',
        'CCTV Surveillance',
        'Wireless GSM',
        'Intercom',
        'Touchless Controls',
        'Touchscreen COP',
        'Remote Monitoring',
        'Floor-wise Access Control'
      ]
    }
  ];

  const filteredServices =
    activeCategory === 'all'
      ? serviceCategories
      : serviceCategories.filter(service => service.id === activeCategory);

  const processSteps = [
    {
      num: '01',
      title: 'Site Inspection',
      icon: Search,
      desc: 'Our technical team evaluates the existing elevator, its age, condition, usage and major components.'
    },
    {
      num: '02',
      title: 'Technical Assessment',
      icon: ClipboardCheck,
      desc: 'We identify outdated, damaged, inefficient or difficult-to-maintain components.'
    },
    {
      num: '03',
      title: 'Modernization Proposal',
      icon: FileCheck,
      desc: 'We provide a customized recommendation covering AMC, repair, partial MOD or full MOD, depending on the elevator’s condition.'
    },
    {
      num: '04',
      title: 'Transparent Planning',
      icon: BarChart3,
      desc: 'Components, scope of work, expected downtime and technical requirements are discussed before execution.'
    },
    {
      num: '05',
      title: 'Professional Installation',
      icon: Hammer,
      desc: 'Our service team carries out the modernization work systematically.'
    },
    {
      num: '06',
      title: 'Testing & Commissioning',
      icon: Gauge,
      desc: 'The upgraded elevator is tested for appropriate operation and safety functions before handover.'
    },
    {
      num: '07',
      title: 'Service Support',
      icon: RefreshCw,
      desc: 'We continue to support the modernized elevator through maintenance and service programs.'
    }
  ];

  const whyChoose = [
    'Experienced Technical Team',
    'Complete Elevator Solutions',
    'Customized Modernization Packages',
    'Genuine & Quality Components',
    'Modern Safety Technology',
    'Advanced Access-Control Options',
    'Transparent Scope of Work',
    'Preventive Maintenance Support',
    'Quick Breakdown Assistance',
    'Long-Term Service Support',
    'Residential & Commercial Expertise',
    'Solutions for Different Elevator Makes and Models'
  ];

  return (
    <div
      style={{
        fontFamily: "'Poppins', sans-serif",
        color: '#202020',
        backgroundColor: '#fff'
      }}
      className="mt-[-22px] overflow-x-hidden"
    >
      {/* HERO */}
      <section
        className="min-h-screen w-full top-6 flex items-center justify-center relative overflow-hidden pb-20"
        style={{
          background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 50%, #dce8ff 100%)`
        }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-30">
          <div
            className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-50"
            style={{ background: BRAND_MID }}
          />
          <div
            className="absolute bottom-20 right-10 w-96 h-96 rounded-full blur-3xl opacity-40"
            style={{ background: BRAND_LIGHT }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8 border"
              style={{
                background: `${BRAND_LIGHT}cc`,
                borderColor: BRAND_MID
              }}
            >
              <Sparkles size={20} style={{ color: BRAND }} />
              <span
                className="text-sm font-medium"
                style={{ color: BRAND }}
              >
                Service & Modernization Excellence
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight"
              style={{ color: '#202020' }}
            >
              Revive, Upgrade, Modernize,{' '}
              <span
                style={{
                  background: `linear-gradient(90deg, ${BRAND}, ${BRAND_DARK})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Elevate
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
              Complete elevator service and modernization solutions designed
              to make your existing elevator safer, smarter, smoother and
              ready for the future.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={scrollToServices}
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:scale-105"
                style={{
                  background: BRAND,
                  color: '#fff',
                  boxShadow: `0 8px 32px ${BRAND}44`
                }}
              >
                Explore Services
                <ArrowRight size={20} />
              </button>

              <button
                onClick={scrollToProcess}
                className="px-8 py-4 bg-white rounded-full font-semibold text-lg transition-all border-2"
                style={{
                  color: BRAND,
                  borderColor: BRAND_MID
                }}
              >
                Our Process
              </button>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              {[
                ['AMC', 'Structured Contracts'],
                ['Partial / Full', 'Modernization'],
                ['24/7', 'Breakdown Support']
              ].map(([val, label]) => (
                <div
                  key={label}
                  className="text-center p-4 bg-white/60 backdrop-blur rounded-2xl border"
                  style={{ borderColor: BRAND_MID }}
                >
                  <div
                    className="text-xl sm:text-2xl font-bold"
                    style={{ color: BRAND }}
                  >
                    {val}
                  </div>
                  <div className="text-xs sm:text-sm text-gray-500">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={scrollDown}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        >
          <ChevronDown size={32} style={{ color: BRAND }} />
        </button>
      </section>

      {/* INTRODUCTION */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: BRAND_LIGHT }}
            >
              <Building2 size={18} style={{ color: BRAND }} />
              <span
                className="text-sm font-semibold"
                style={{ color: BRAND }}
              >
                Complete Elevator Service Solutions
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Tailored Solutions for Every Elevator Age & Condition
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              At Lifton Elevators, we provide comprehensive elevator service
              and modernization solutions designed to keep your elevators
              safe, reliable, efficient and technologically updated. Whether
              your elevator needs routine maintenance, immediate repair,
              selected component replacement or complete modernization, our
              experienced service team provides solutions tailored to the age,
              condition and usage of your elevator.
            </p>

            <p className="text-gray-600 leading-relaxed">
              From Annual Maintenance Contracts (AMC) to complete elevator
              modernization, we help extend equipment life, improve passenger
              comfort and upgrade existing systems with modern technology.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE OVERVIEW */}
      <section
        id="services"
        className="w-full py-20"
        style={{
          background: `linear-gradient(180deg, #fff 0%, ${BRAND_LIGHT} 100%)`
        }}
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Our Elevator Services
            </h2>

            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From preventive maintenance and emergency repairs to complete
              modernization, smart technology and aesthetic upgrades, we offer
              solutions for your existing elevator system.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-14">
            <button
              onClick={() => setActiveCategory('all')}
              className="px-5 py-3 rounded-full text-sm font-semibold transition-all"
              style={{
                background:
                  activeCategory === 'all' ? BRAND : '#fff',
                color:
                  activeCategory === 'all' ? '#fff' : BRAND,
                border:
                  activeCategory === 'all'
                    ? `1px solid ${BRAND}`
                    : `1px solid ${BRAND_MID}`
              }}
            >
              All Services
            </button>

            {serviceCategories.map(service => (
              <button
                key={service.id}
                onClick={() => setActiveCategory(service.id)}
                className="px-5 py-3 rounded-full text-sm font-semibold transition-all"
                style={{
                  background:
                    activeCategory === service.id ? BRAND : '#fff',
                  color:
                    activeCategory === service.id ? '#fff' : BRAND,
                  border:
                    activeCategory === service.id
                      ? `1px solid ${BRAND}`
                      : `1px solid ${BRAND_MID}`
                }}
              >
                {service.shortTitle}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {filteredServices.map(service => {
              const Icon = service.icon;

              return (
                <div
                  key={service.id}
                  className="bg-white rounded-3xl shadow-lg border overflow-hidden"
                  style={{ borderColor: BRAND_MID }}
                >
                  <div
                    className="p-7 md:p-10"
                    style={{
                      background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 70%)`
                    }}
                  >
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: BRAND,
                          color: '#fff'
                        }}
                      >
                        <Icon size={30} />
                      </div>

                      <div>
                        <div
                          className="text-sm font-semibold uppercase tracking-wider mb-2"
                          style={{ color: BRAND }}
                        >
                          {service.number}. Service
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold mb-3">
                          {service.title}
                        </h3>

                        <p
                          className="text-lg font-semibold mb-4"
                          style={{ color: BRAND }}
                        >
                          {service.subtitle}
                        </p>

                        <p className="text-gray-600 leading-relaxed max-w-4xl">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {service.groups ? (
                    <div className="p-7 md:p-10">
                      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {service.groups.map(group => {
                          const GroupIcon = group.icon;

                          return (
                            <div
                              key={group.title}
                              className="p-6 rounded-2xl border bg-white"
                              style={{ borderColor: BRAND_MID }}
                            >
                              <div className="flex items-center gap-3 mb-5">
                                <div
                                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                                  style={{
                                    background: BRAND_LIGHT,
                                    color: BRAND
                                  }}
                                >
                                  <GroupIcon size={20} />
                                </div>

                                <h4 className="font-bold">
                                  {group.title}
                                </h4>
                              </div>

                              <div className="space-y-3">
                                {group.items.map(item => (
                                  <div
                                    key={item}
                                    className="flex items-start gap-2 text-sm text-gray-600"
                                  >
                                    <CheckCircle2
                                      size={16}
                                      className="flex-shrink-0 mt-0.5"
                                      style={{ color: BRAND }}
                                    />
                                    <span>{item}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="p-7 md:p-10">
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {service.items.map(item => (
                          <div
                            key={item}
                            className="flex items-start gap-3 p-4 rounded-xl"
                            style={{
                              background: BRAND_LIGHT
                            }}
                          >
                            <CheckCircle2
                              size={18}
                              className="flex-shrink-0 mt-0.5"
                              style={{ color: BRAND }}
                            />
                            <span className="text-sm text-gray-700">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      {service.options && (
                        <div className="mt-10">
                          <h4
                            className="text-xl font-bold mb-5"
                            style={{ color: BRAND }}
                          >
                            AMC Options
                          </h4>

                          <div className="grid md:grid-cols-3 gap-5">
                            {service.options.map(option => (
                              <div
                                key={option.title}
                                className="p-6 rounded-2xl border"
                                style={{
                                  borderColor: BRAND_MID,
                                  background: '#fff'
                                }}
                              >
                                <div className="flex items-center gap-2 mb-3">
                                  <Shield
                                    size={20}
                                    style={{ color: BRAND }}
                                  />

                                  <h5 className="font-bold">
                                    {option.title}
                                  </h5>
                                </div>

                                <p className="text-sm text-gray-600 leading-relaxed">
                                  {option.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODERNIZATION HIGHLIGHTS */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
              style={{ background: BRAND_LIGHT }}
            >
              <Sparkles size={18} style={{ color: BRAND }} />
              <span
                className="text-sm font-semibold"
                style={{ color: BRAND }}
              >
                Modernization Solutions
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Upgrade Your Existing Elevator
            </h2>

            <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Improve safety, performance, passenger comfort, appearance,
              energy efficiency and building security without necessarily
              replacing the complete elevator installation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: 'Safety',
                desc: 'Upgrade critical safety systems, emergency systems, door protection and safety circuits.'
              },
              {
                icon: Zap,
                title: 'Performance',
                desc: 'Improve ride quality, acceleration, deceleration, leveling and overall elevator operation.'
              },
              {
                icon: Cpu,
                title: 'Technology',
                desc: 'Integrate smart access, monitoring, touchless controls and modern elevator electronics.'
              },
              {
                icon: Palette,
                title: 'Appearance',
                desc: 'Transform outdated cabins with modern finishes, lighting, flooring and control panels.'
              }
            ].map(item => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="p-7 rounded-3xl border transition-all hover:shadow-xl hover:-translate-y-1"
                  style={{ borderColor: BRAND_MID }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{
                      background: BRAND,
                      color: '#fff'
                    }}
                  >
                    <Icon size={26} />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SMART FEATURES */}
      <section
        className="w-full py-20"
        style={{
          background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 100%)`
        }}
      >
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{ background: '#fff' }}
              >
                <Cpu size={18} style={{ color: BRAND }} />
                <span
                  className="text-sm font-semibold"
                  style={{ color: BRAND }}
                >
                  Smart Elevator Technology
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Turn Your Existing Elevator into a Smarter Elevator
              </h2>

              <p className="text-gray-600 leading-relaxed mb-8">
                Modern technology can be integrated into suitable existing
                elevators to improve security, convenience and building
                management.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: LockKeyhole,
                    text: 'RFID & Smart Card Access'
                  },
                  {
                    icon: Accessibility,
                    text: 'Biometric Fingerprint Access'
                  },
                  {
                    icon: Pin,
                    text: 'PIN / Password Access'
                  },
                  {
                    icon: Camera,
                    text: 'Face Recognition'
                  },
                  {
                    icon: Camera,
                    text: 'CCTV Surveillance'
                  },
                  {
                    icon: Radio,
                    text: 'Wireless GSM'
                  },
                  {
                    icon: Phone,
                    text: 'Intercom'
                  },
                  {
                    icon: MonitorSmartphone,
                    text: 'Touchless Controls'
                  },
                  {
                    icon: MonitorSmartphone,
                    text: 'Touchscreen COP'
                  },
                  {
                    icon: Wifi,
                    text: 'Remote Monitoring'
                  },
                  {
                    icon: Building2,
                    text: 'Floor-wise Access Control'
                  }
                ].map(feature => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.text}
                      className="flex items-center gap-3 bg-white p-4 rounded-2xl border"
                      style={{ borderColor: BRAND_MID }}
                    >
                      <Icon
                        size={20}
                        className="flex-shrink-0"
                        style={{ color: BRAND }}
                      />

                      <span className="text-sm font-medium text-gray-700">
                        {feature.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="p-8 md:p-10 rounded-3xl border shadow-xl"
              style={{
                borderColor: BRAND_MID,
                background: '#fff'
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{
                  background: BRAND_LIGHT,
                  color: BRAND
                }}
              >
                <Wifi size={30} />
              </div>

              <h3 className="text-2xl font-bold mb-4">
                Connected Elevator Experience
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                Add modern access, communication, surveillance and monitoring
                capabilities to suitable elevator installations.
              </p>

              <div className="space-y-4">
                {[
                  'Improved building security',
                  'Controlled floor access',
                  'Modern passenger interface',
                  'Remote monitoring capabilities',
                  'Emergency communication',
                  'Integration with building security systems'
                ].map(item => (
                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={18}
                      style={{ color: BRAND }}
                    />
                    <span className="text-sm text-gray-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAFETY */}
      <section className="w-full py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div
              className="p-8 md:p-10 rounded-3xl border shadow-xl order-2 lg:order-1"
              style={{
                borderColor: BRAND_MID,
                background: `linear-gradient(135deg, ${BRAND_LIGHT} 0%, #fff 100%)`
              }}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Overspeed Governor — OSG',
                  'Safety gear',
                  'Progressive safety systems',
                  'Buffers',
                  'Door locks',
                  'Light curtain',
                  'Emergency alarm',
                  'Intercom',
                  'ARD',
                  'Emergency lighting',
                  'Door safety circuit',
                  'Limit switches',
                  'Rope guard',
                  'Emergency stop arrangements',
                  'Safety circuit monitoring'
                ].map(item => (
                  <div
                    key={item}
                    className="bg-white p-4 rounded-xl shadow-sm flex items-start gap-3"
                  >
                    <Shield
                      size={17}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: BRAND }}
                    />

                    <span className="text-xs font-medium text-gray-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{ background: BRAND_LIGHT }}
              >
                <Shield size={18} style={{ color: BRAND }} />
                <span
                  className="text-sm font-semibold"
                  style={{ color: BRAND }}
                >
                  Safety Modernization
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Upgrade Safety. Protect Passengers. Improve Reliability.
              </h2>

              <p className="text-gray-600 leading-relaxed mb-6">
                Safety modernization focuses on replacing outdated or
                deteriorated safety components and improving the elevator’s
                safety systems according to the applicable requirements for
                the installation.
              </p>

              <p className="text-gray-600 leading-relaxed">
                Our technical team assesses the existing safety systems and
                recommends applicable upgrades based on the elevator
                condition, configuration and requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ENERGY */}
      <section
        className="w-full py-20"
        style={{
          background: `linear-gradient(180deg, #fff 0%, ${BRAND_LIGHT} 100%)`
        }}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
              style={{ background: '#fff' }}
            >
              <Leaf size={18} style={{ color: BRAND }} />
              <span
                className="text-sm font-semibold"
                style={{ color: BRAND }}
              >
                Energy & Performance
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-5">
              Better Efficiency. Smoother Operation. Lower Operating Costs.
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Older elevator systems may consume more energy and require
              frequent maintenance. Modernization can improve the overall
              operating performance of suitable installations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              'VVVF/VFD drive systems',
              'Energy-efficient motors where applicable',
              'LED cabin lighting',
              'Automatic cabin lighting/fan controls',
              'Modern door operators',
              'Improved controller technology',
              'Regenerative drive options where technically suitable',
              'Improved standby/energy-saving functions'
            ].map(item => (
              <div
                key={item}
                className="bg-white p-6 rounded-2xl border shadow-sm"
                style={{ borderColor: BRAND_MID }}
              >
                <Zap
                  size={22}
                  className="mb-4"
                  style={{ color: BRAND }}
                />

                <p className="text-sm font-semibold text-gray-700">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section
        id="process"
        className="w-full py-20 bg-white"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
              style={{ background: BRAND_LIGHT }}
            >
              <RefreshCw size={18} style={{ color: BRAND }} />
              <span
                className="text-sm font-semibold"
                style={{ color: BRAND }}
              >
                Our Modernization Process
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Inspect → Recommend → Upgrade → Test → Deliver
            </h2>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A systematic process designed to understand your elevator,
              recommend the right solution and complete the work professionally.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map(step => {
              const Icon = step.icon;

              return (
                <div
                  key={step.num}
                  className="bg-white p-7 rounded-3xl shadow-lg border relative overflow-hidden"
                  style={{ borderColor: BRAND_MID }}
                >
                  <div
                    className="absolute -right-3 -top-4 text-7xl font-black opacity-10"
                    style={{ color: BRAND }}
                  >
                    {step.num}
                  </div>

                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 relative"
                    style={{
                      background: BRAND_LIGHT,
                      color: BRAND
                    }}
                  >
                    <Icon size={23} />
                  </div>

                  <div
                    className="text-sm font-bold mb-2"
                    style={{ color: BRAND }}
                  >
                    STEP {step.num}
                  </div>

                  <h4 className="font-bold text-lg mb-3">
                    {step.title}
                  </h4>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="w-full py-20">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
              style={{ background: BRAND_LIGHT }}
            >
              <Sparkles size={18} style={{ color: BRAND }} />
              <span
                className="text-sm font-semibold"
                style={{ color: BRAND }}
              >
                Why Lifton Elevators
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Lifton Elevators for Modernization?
            </h2>

            <p className="text-gray-600">
              Expertise across different elevator makes and models.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {whyChoose.map(benefit => (
              <div
                key={benefit}
                className="flex items-center gap-3 p-5 rounded-2xl border"
                style={{
                  borderColor: BRAND_LIGHT,
                  background: BRAND_LIGHT
                }}
              >
                <CheckCircle2
                  size={19}
                  style={{ color: BRAND }}
                  className="flex-shrink-0"
                />

                <span className="text-sm font-semibold text-gray-700">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="w-full py-20 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${BRAND} 0%, ${BRAND_DARK} 100%)`
        }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white opacity-5 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-white opacity-5 blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <div
            className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-6"
            style={{
              background: 'rgba(255,255,255,0.15)'
            }}
          >
            <Wrench size={30} />
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Revive. Upgrade. Modernize. Elevate.
          </h2>

          <p className="text-lg md:text-xl mb-10 opacity-90 max-w-3xl mx-auto">
            Complete elevator service and modernization solutions designed
            to make your existing elevator safer, smarter, smoother and
            ready for the future.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="px-8 py-4 bg-white rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl"
              style={{ color: BRAND }}
            >
              Schedule Free Site Survey
            </button>

            <button className="px-8 py-4 rounded-full font-bold text-lg transition-all border-2 border-white text-white hover:bg-white hover:text-blue-600">
              Download Service Brochure
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;