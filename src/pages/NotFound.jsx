import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const NotFound = () => (
    <div className="w-full bg-brand-surface pt-40 pb-24 min-h-screen">
        <SEO
            title="Page Not Found"
            description="The page you are looking for does not exist or has moved."
            noindex
        />
        <div className="max-w-3xl mx-auto px-6 md:px-12 text-center">
            <p className="font-mono text-brand-clay tracking-widest uppercase text-sm mb-6">Error 404</p>
            <h1 className="text-5xl md:text-6xl font-display italic text-brand-charcoal mb-6">Page not found</h1>
            <p className="text-lg text-brand-charcoal/80 font-sans leading-relaxed mb-10">
                The page you are looking for does not exist or has moved. These pages may help:
            </p>
            <ul className="flex flex-wrap justify-center gap-6 font-mono text-sm uppercase tracking-widest">
                <li><Link to="/" className="text-brand-moss hover:text-brand-clay underline">Home</Link></li>
                <li><Link to="/products" className="text-brand-moss hover:text-brand-clay underline">Products</Link></li>
                <li><Link to="/blog" className="text-brand-moss hover:text-brand-clay underline">Insights</Link></li>
                <li><Link to="/quote" className="text-brand-moss hover:text-brand-clay underline">Request a Quote</Link></li>
            </ul>
        </div>
    </div>
);

export default NotFound;
