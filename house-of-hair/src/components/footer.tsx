import { siteConfig } from '@/data/sitedata';

export default function Footer() {
	return (
		<footer className="bg-emerald-900 text-cream py-12 border-t border-gold-400/30">
			<div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
				<div>
					<h3 className="text-xl font-serif text-gold-400 mb-4">The Emerald House</h3>
					<p className="text-sm opacity-80">{siteConfig.description}</p>
				</div>
				<div>
					<h3 className="text-xl font-serif text-gold-400 mb-4">Contact</h3>
					<p className="text-sm mb-2">{siteConfig.address}</p>
					<p className="text-sm mb-2">{siteConfig.phone}</p>
					<p className="text-sm">{siteConfig.email}</p>
				</div>
				<div>
					<h3 className="text-xl font-serif text-gold-400 mb-4">Hours</h3>
					<p className="text-sm mb-1">Mon - Fri: 9am - 7pm</p>
					<p className="text-sm mb-1">Saturday: 10am - 5pm</p>
					<p className="text-sm">Sunday: Closed</p>
				</div>
			</div>
			<div className="text-center text-xs opacity-50 mt-12">
				&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
			</div>
		</footer>
	);
}