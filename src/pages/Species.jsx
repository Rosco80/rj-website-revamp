import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import NotFound from './NotFound';
import SEO from '../components/SEO';
import { ShieldCheck, Ruler, Anchor, Leaf, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

// Competitor Intelligence: Focus heavily on 'Forest to Final Delivery' supply chain traceability
const speciesData = {
    balau: {
        name: 'Balau',
        seoTitle: 'Buy PEFC Certified Balau Decking Wholesale',
        seoDescription: 'Direct from traceable Malaysian reserves. Export-grade Balau timber, ideal for heavy structural applications, coastal climates, and high-durability decking.',
        keywords: ['PEFC Certified Balau', 'Wholesale Balau Decking', 'Coastal Climate Timber', 'Malaysian Hardwood Export', 'Forest to Delivery Traceability'],
        heroTagline: 'Engineered by Nature for Extreme Durability.',
        heroImage: '/hero-home.webp', // Using existing assets as placeholders
        description: 'Balau is an extremely dense, high-durability heavy hardwood. Its natural resistance to fungal decay and insect attacks makes it the undisputed choice for structural grading, extreme coastal climates, and high-traffic decking.',
        techSpecs: [
            { label: 'Classification', value: 'Heavy Hardwood' },
            { label: 'Air-Dry Density', value: '850 - 1105 kg/m³' },
            { label: 'MGR Grading', value: 'Select & Better / Standard' },
            { label: 'Moisture Content', value: 'Kiln Dried (KD) to <20%' }
        ],
        sellingPoints: [
            { title: 'Coastal Resilience', desc: 'Impervious to severe weathering, making it the premier choice for marine and coastal exposed architecture.', icon: Anchor },
            { title: 'Traceable Origin', desc: 'Forest to final delivery tracking. Replanted reserves meeting strict PEFC protocols.', icon: Leaf }
        ],
        related: [
            { label: 'Keruing: structural medium hardwood', to: '/products/keruing' },
            { label: 'Balau parquet and hardwood flooring', to: '/products/hardwood-flooring' },
            { label: 'Guide: top 5 Malaysian woods for luxury decking', to: '/blog/top-5-malaysian-woods-for-luxury-tropical-hardwood-decking' },
            { label: 'Compare species side by side', to: '/wood-comparison' }
        ]
    },
    merbau: {
        name: 'Merbau',
        seoTitle: 'Malaysian Merbau Flooring Export Supplier',
        seoDescription: 'Procure premium Merbau flooring and luxury joinery timber. Sustainably sourced from Vitrex managed reserves with exact MGR parameters.',
        keywords: ['Merbau Flooring Export', 'Luxury Timber Supply', 'Malaysian Merbau', 'Sustainable Hardwood', 'High-end Architectural Finish'],
        heroTagline: 'The Standard for Luxury Architectural Finish.',
        heroImage: '/products/flooring.webp', 
        description: 'Merbau stands as the pinnacle for luxury interiors. With a rich reddish-brown hue and excellent dimensional stability, it is highly sought after by premium B2B architects for custom flooring, high-end joinery, and exquisite furniture.',
        techSpecs: [
            { label: 'Classification', value: 'Heavy Hardwood (Premium)' },
            { label: 'Air-Dry Density', value: '510 - 1040 kg/m³' },
            { label: 'MGR Grading', value: 'Select & Better' },
            { label: 'Janka Hardness', value: 'Extremely High' }
        ],
        sellingPoints: [
            { title: 'Aesthetic Superiority', desc: 'Distinctive natural oils provide a rich, deep finish favored in high-end global markets.', icon: ShieldCheck },
            { title: 'Dimensional Stability', desc: 'Exceptionally stable under fluctuating temperatures, preventing luxury floor warping.', icon: Ruler }
        ],
        related: [
            { label: 'Merbau wide plank and hardwood flooring', to: '/products/hardwood-flooring' },
            { label: 'Balau: heavy hardwood for extreme exposure', to: '/products/balau' },
            { label: 'Guide: Merbau, Balau and Keruing compared', to: '/blog/exploring-merbau-balau-and-keruing-woods' }
        ]
    },
    teak: {
        name: 'Teak',
        seoTitle: 'Teak Wood Suppliers with Supply Chain Traceability',
        seoDescription: 'Direct suppliers of premium Teak. Secure, sustainable, and highly regulated harvest quotas ensuring unparalleled quality and ethical export.',
        keywords: ['Sustainable Teak Supply', 'Teak Export Traceability', 'Marine Grade Teak', 'Ethical Timber Trade'],
        heroTagline: 'Unparalleled Prestige and Marine Durability.',
        heroImage: '/hero-vitrex.webp', 
        description: 'The global gold standard for marine and exterior luxury. Our Teak is harvested under strict plantation quotas from Kelantan and Thailand, locking in its unmatched natural oil content and environmental resilience.',
        techSpecs: [
            { label: 'Classification', value: 'Premium Hardwood' },
            { label: 'Air-Dry Density', value: '610 - 750 kg/m³' },
            { label: 'Supply Origin', value: 'Malaysian & Thai Plantations' },
            { label: 'Yield Regulation', value: 'Strict 100cm+ Diameter Harvest' }
        ],
        sellingPoints: [
            { title: 'Marine Grade', desc: 'Naturally water-repellent owing to concentrated silica and oil content.', icon: Anchor },
            { title: 'Ethical Sourcing', desc: 'Completely verifiable supply chain, insulating B2B buyers from illicit logging risks.', icon: ShieldCheck }
        ],
        related: [
            { label: 'Teak herringbone & hardwood flooring', to: '/products/hardwood-flooring' },
            { label: 'Guide: the benefits of Teak, from plantation to finished product', to: '/blog/exploring-the-benefits-of-teak-wood-from-plantation-to-finished-product' },
            { label: 'Our plantations at Vitrex Timber Industries', to: '/vitrex' }
        ]
    },
    keruing: {
        name: 'Keruing',
        seoTitle: 'Keruing Timber Supplier: Kiln-Dried Malaysian Hardwood Export',
        seoDescription: 'Export-grade Malaysian Keruing in Standard & Better and Merchantable grades, rough-sawn or S4S, air-dried or kiln-dried, for structural, flooring and industrial use.',
        keywords: ['Keruing Timber Supplier', 'Malaysian Keruing Export', 'Kiln Dried Keruing', 'Keruing S4S', 'Dipterocarpus Hardwood', 'Structural Hardwood Supply'],
        heroTagline: 'Strength and Value for Heavy-Duty Construction.',
        heroImage: '/products/medium_hardwood_lumber.webp',
        description: 'Keruing (Dipterocarpus spp.) is Malaysia\'s workhorse medium hardwood: strong, straight-grained and cost-effective for large volumes. Buyers specify it for structural framing, heavy-duty and vehicle flooring and industrial applications, and it accepts preservative treatment readily for exterior use.',
        techSpecs: [
            { label: 'Classification', value: 'Medium Hardwood' },
            { label: 'Air-Dry Density', value: '690 - 945 kg/m³' },
            { label: 'MGR Grading', value: 'Standard & Better / Merchantable' },
            { label: 'Processing', value: 'Rough-Sawn or S4S, AD or KD' }
        ],
        sellingPoints: [
            { title: 'Structural Strength', desc: 'High bending and compression strength for beams, joists, heavy-duty flooring and industrial frames, at a lower cost per cubic metre than the heavy hardwoods.', icon: Ruler },
            { title: 'Treatable for Exterior Use', desc: 'Keruing takes up pressure-applied preservatives well, extending its service life for exterior and ground-contact applications.', icon: ShieldCheck }
        ],
        related: [
            { label: 'Balau: heavy hardwood for extreme exposure', to: '/products/balau' },
            { label: 'Guide: Merbau, Balau and Keruing compared', to: '/blog/exploring-merbau-balau-and-keruing-woods' },
            { label: 'Keruing for Middle East infrastructure projects', to: '/export/middle-east' },
            { label: 'Compare species side by side', to: '/wood-comparison' }
        ]
    },
    plywood: {
        name: 'Tropical Hardwood Plywood',
        productType: 'Plywood Supply',
        heroAlt: 'Tropical hardwood plywood panels',
        material: 'Tropical hardwood veneer plywood',
        seoTitle: 'Tropical Hardwood Plywood Supplier: Commercial & Structural Grade',
        seoDescription: 'Commercial and structural grade tropical hardwood plywood from Malaysia for construction, joinery, furniture and fit-out. Panel specifications quoted to each order.',
        keywords: ['Tropical Hardwood Plywood', 'Malaysian Plywood Supplier', 'Structural Plywood Export', 'Commercial Grade Plywood', 'Wholesale Plywood Panels'],
        heroTagline: 'Engineered Stability in Sheet Form.',
        heroImage: '/products/plywoodpng.webp',
        description: 'Cross-laminated from tropical hardwood veneers, our plywood gives buyers the stability of engineered panels with the strength of Malaysian hardwood. We supply commercial and structural grade panels for construction, joinery, furniture manufacturing and interior fit-out, with thickness and face grade specified per order.',
        techSpecs: [
            { label: 'Panel Grades', value: 'Commercial & Structural' },
            { label: 'Construction', value: 'Cross-Laminated Hardwood Veneers' },
            { label: 'Applications', value: 'Structural & Decorative' },
            { label: 'Specification', value: 'Thickness & Face Grade per Order' }
        ],
        sellingPoints: [
            { title: 'Dimensional Stability', desc: 'Alternating grain direction in each veneer layer resists splitting, cupping and seasonal movement better than solid boards of the same thickness.', icon: Ruler },
            { title: 'Traceable Veneers', desc: 'Veneers come from managed Malaysian forests, with the chain-of-custody documentation importers need for EUDR due diligence.', icon: Leaf }
        ],
        note: {
            text: 'Specifying plywood for boatbuilding or marine use? Our guide explains how to verify genuine BS 1088 marine plywood before you buy.',
            linkLabel: 'Read the BS 1088 verification guide',
            to: '/blog/bs-1088-marine-plywood'
        },
        related: [
            { label: 'Keruing: structural medium hardwood', to: '/products/keruing' },
            { label: 'Compliance and chain of custody', to: '/compliance' },
            { label: 'Guide: PEFC vs FSC and EUDR compliance', to: '/blog/pefc-vs-fsc-compliance-for-malaysian-hardwood' }
        ]
    },
    'hardwood-flooring': {
        name: 'Hardwood Flooring',
        productType: 'Flooring Supply',
        heroAlt: 'Tropical hardwood flooring in a residential interior',
        material: 'Balau, Merbau and Teak hardwood',
        seoTitle: 'Tropical Hardwood Flooring Supplier: Balau, Merbau & Teak',
        seoDescription: 'Wholesale tropical hardwood flooring from Malaysia: Balau parquet, Merbau wide plank and Teak herringbone for residential and commercial interiors. Export quotes per specification.',
        keywords: ['Tropical Hardwood Flooring Supplier', 'Merbau Flooring Wholesale', 'Balau Parquet', 'Teak Herringbone Flooring', 'Commercial Hardwood Flooring'],
        heroTagline: 'Dense Tropical Species for High-Traffic Interiors.',
        heroImage: '/products/flooring_lifestyle_1.webp',
        description: 'Solid hardwood flooring milled from dense Malaysian and plantation species that resist wear in demanding interiors. We supply Balau parquet, Merbau wide-plank and Teak herringbone flooring for residential and commercial projects, with species, profile and dimensions matched to each order.',
        techSpecs: [
            { label: 'Species', value: 'Balau, Merbau, Teak' },
            { label: 'Formats', value: 'Parquet, Wide Plank, Herringbone' },
            { label: 'Applications', value: 'Residential & Commercial' },
            { label: 'Specification', value: 'Profile & Dimensions per Order' }
        ],
        sellingPoints: [
            { title: 'Hard-Wearing Species', desc: 'Balau and Merbau are among the densest commercial hardwoods, so floors keep their surface in hotels, offices and busy homes.', icon: ShieldCheck },
            { title: 'Stable Through the Seasons', desc: 'Merbau\'s natural oils and dimensional stability limit movement where humidity changes through the year.', icon: Ruler }
        ],
        related: [
            { label: 'Merbau: the standard for luxury flooring', to: '/products/merbau' },
            { label: 'Balau: heavy hardwood for parquet and decking', to: '/products/balau' },
            { label: 'Teak: premium plantation hardwood', to: '/products/teak' },
            { label: 'Guide: finishing hardwoods in humid climates', to: '/blog/finishing-and-preserving-malaysian-hardwoods-in-humid-climates' }
        ]
    }
};

const Species = () => {
    const { id } = useParams();
    const speciesInfo = speciesData[id.toLowerCase()];

    useEffect(() => {
        if (speciesInfo) {
            gsap.fromTo('.silo-hero',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
            );
        }
    }, [id, speciesInfo]);

    if (!speciesInfo) {
        return <NotFound />;
    }

    const {
        name, seoTitle, seoDescription, keywords, heroTagline, heroImage, description, techSpecs, sellingPoints,
        productType = 'Premium Sawn Timber', heroAlt = `${name} timber`, material = name, note, related = [],
    } = speciesInfo;

    return (
        <div className="w-full bg-brand-cream pt-32 pb-24 min-h-screen">
            <SEO
                title={seoTitle}
                description={seoDescription}
                canonical={`/products/${id}`}
                breadcrumbs={['Products', name]}
                schemas={[
                    {
                        "@context": "https://schema.org",
                        "@type": "Service",
                        "name": `${name} - ${productType}`,
                        "url": `https://rjwoodtrading.com/products/${id}`,
                        "description": description,
                        "serviceType": "Wholesale Timber Supply",
                        "provider": { "@id": "https://rjwoodtrading.com/#organization" },
                        "areaServed": [
                            { "@type": "Place", "name": "Europe" },
                            { "@type": "Place", "name": "Middle East" },
                            { "@type": "Place", "name": "North America" },
                            { "@type": "Place", "name": "East Asia" }
                        ],
                        "material": material,
                        "countryOfOrigin": {
                            "@type": "Country",
                            "name": "Malaysia"
                        },
                        "additionalProperty": [
                            {
                                "@type": "PropertyValue",
                                "name": "Sourcing Certification",
                                "value": "PEFC Certified (Chain of Custody)"
                            },
                            {
                                "@type": "PropertyValue",
                                "name": "Regulatory Compliance",
                                "value": "EUDR Compliant (Deforestation-Free)"
                            }
                        ],
                        "keywords": keywords.join(', ')
                    }
                ]}
            />

            {/* Silo Hero */}
            <section className="silo-hero max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <Link to="/products" className="text-brand-clay font-mono text-xs tracking-widest uppercase mb-6 inline-flex hover:underline">
                            ← Back to Portfolio
                        </Link>
                        <h1 className="text-5xl md:text-7xl font-display italic text-brand-charcoal mb-4">
                            {name}
                        </h1>
                        <p className="font-mono text-brand-moss tracking-widest uppercase text-sm font-medium mb-8">
                            {heroTagline}
                        </p>
                        <p className="text-lg text-brand-charcoal/80 font-sans leading-relaxed mb-6">
                            {description}
                        </p>
                        <p className="text-md text-brand-charcoal/70 font-sans leading-relaxed border-l-2 border-brand-clay pl-4">
                            <strong>Forest to Final Delivery:</strong> We skip the brokers. This allows us to enforce strict PEFC benchmarks, verify origins, and guarantee immense B2B reliability.
                        </p>
                    </div>
                    <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                        <img src={heroImage} alt={heroAlt} title={`${name} supplied by R&J Wood Trading`} className="w-full h-full object-cover" fetchPriority="high" />
                        <div className="absolute inset-0 bg-brand-moss/10 mix-blend-multiply"></div>
                    </div>
                </div>
            </section>

            {/* Tech Specs */}
            <section className="bg-brand-charcoal text-brand-cream py-24 px-6 md:px-12 lg:px-24 mb-24">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-display mb-12 text-center text-brand-cream border-b border-brand-cream/10 pb-6">
                        Architectural & Grading Specifications
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {techSpecs.map((spec, i) => (
                            <div key={i} className="text-center p-6 bg-brand-surface/5 rounded-xl border border-brand-cream/5">
                                <p className="font-mono text-brand-clay text-xs tracking-widest uppercase mb-2">{spec.label}</p>
                                <p className="font-sans text-lg font-medium tracking-tight">{spec.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Targeted Sales Approach */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {sellingPoints.map((point, i) => (
                        <div key={i} className="flex gap-6 bg-white p-8 rounded-2xl shadow-sm border border-brand-charcoal/5 hover:border-brand-moss/30 transition-colors">
                            <div className="text-brand-moss shrink-0">
                                <point.icon size={32} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-sans font-medium text-brand-charcoal mb-3">{point.title}</h3>
                                <p className="text-brand-charcoal/70 leading-relaxed font-sans">{point.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {note && (
                <section className="max-w-4xl mx-auto px-6 mb-16">
                    <div className="border-l-4 border-brand-clay bg-white rounded-r-2xl p-8 shadow-sm">
                        <p className="text-brand-charcoal/80 font-sans leading-relaxed mb-4">{note.text}</p>
                        <Link to={note.to} className="inline-flex items-center gap-2 text-brand-moss font-medium hover:text-brand-clay transition-colors">
                            {note.linkLabel}
                            <ArrowRight size={16} />
                        </Link>
                    </div>
                </section>
            )}

            {related.length > 0 && (
                <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-24" aria-labelledby="related-heading">
                    <h2 id="related-heading" className="text-2xl md:text-3xl font-display italic text-brand-charcoal mb-8">
                        Related Products &amp; Guides
                    </h2>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {related.map((item) => (
                            <li key={item.to}>
                                <Link
                                    to={item.to}
                                    className="flex items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-brand-charcoal/5 hover:border-brand-moss/30 transition-colors font-sans text-brand-charcoal"
                                >
                                    {item.label}
                                    <ArrowRight size={18} className="text-brand-moss shrink-0" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* Procurement CTA */}
            <section className="max-w-4xl mx-auto px-6 text-center">
                <div className="bg-brand-moss/5 rounded-3xl p-12 border border-brand-moss/10">
                    <p className="font-mono text-brand-clay tracking-widest uppercase text-sm font-medium mb-4">
                        Secure Your Supply
                    </p>
                    <h2 className="text-3xl font-display italic text-brand-charcoal mb-6">
                        Request {name} Pricing
                    </h2>
                    <Link
                        to="/quote"
                        className="inline-flex items-center gap-3 bg-brand-clay text-white px-8 py-4 rounded-full font-sans font-medium hover:bg-[#a64526] transition-colors"
                    >
                        Export & Wholesale Quote
                        <ArrowRight size={20} />
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Species;
