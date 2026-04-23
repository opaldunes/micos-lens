import InfiniteGallery from '@/components/InfiniteGallery';

export default function Home() {
	const sampleImages = [
		{ src: '/gallery/1.jpeg', alt: 'Soccer player Soares #28' },
		{ src: '/gallery/2.jpeg', alt: 'Woman in yellow sweater with motion blur crowd' },
		{ src: '/gallery/3.jpeg', alt: 'Sailboat on lake with mountains' },
		{ src: '/gallery/4.jpeg', alt: 'Women chatting at social event' },
		{ src: '/gallery/5.jpeg', alt: 'Elderly man with cap and mustache' },
		{ src: '/gallery/6.jpeg', alt: 'Woman in yellow on street' },
		{ src: '/gallery/7.jpeg', alt: 'Person sitting with soccer ball' },
		{ src: '/gallery/8.jpeg', alt: 'Soccer player celebrating' },
		{ src: '/gallery/9.jpeg', alt: 'Man in conversation outdoors' },
		{ src: '/gallery/10.jpeg', alt: 'Man holding soccer ball' },
		{ src: '/gallery/11.jpeg', alt: 'Goalkeeper in yellow uniform' },
		{ src: '/gallery/12.jpeg', alt: 'Sailboat on calm lake' },
		{ src: '/gallery/13.jpeg', alt: 'Man speaking at podium' },
		{ src: '/gallery/14.jpeg', alt: 'Woman leaning on stone ledge black and white' },
		{ src: '/gallery/15.jpeg', alt: 'Woman in yellow sweater portrait' },
		{ src: '/gallery/16.jpeg', alt: 'Woman portrait with hands clasped' },
		{ src: '/gallery/17.jpeg', alt: 'Man speaking side profile' },
		{ src: '/gallery/18.jpeg', alt: 'Sailboat on serene lake' },
		{ src: '/gallery/19.jpeg', alt: 'Woman with scarf and sunglasses' },
		{ src: '/gallery/20.jpeg', alt: 'Portrait photography' },
	];

	return (
		<main className="min-h-screen">
			{/* Gallery - behind everything */}
			<div className="fixed inset-0 z-0">
				<InfiniteGallery
				images={sampleImages}
				speed={1.2}
				zSpacing={3}
				visibleCount={16}
				falloff={{ near: 0.8, far: 14 }}
				className="h-screen w-full"
				/>
			</div>

			{/* Header - on top */}
			<header className="fixed top-0 left-0 right-0 z-50 flex items-start justify-between p-6 md:p-8">
				{/* Left - Title */}
				<h1 className="text-sm md:text-base font-bold text-black font-mono uppercase tracking-wide">
					Mico&apos;s Lens
				</h1>

				{/* Right - Contact Info */}
				<div className="text-right text-black text-[11px] md:text-xs font-mono uppercase">
					<p className="font-semibold">Michael Adhanom</p>
					<p>+41 76 818 61 17</p>
					<a 
						href="mailto:michael.adhanom10@gmail.com" 
						className="hover:underline transition-all"
					>
						michael.adhanom10@gmail.com
					</a>
				</div>
			</header>
			<div className="h-screen inset-0 pointer-events-none fixed flex items-center justify-center text-center px-3 mix-blend-exclusion text-white">
				<h1 className="font-serif text-4xl md:text-7xl tracking-tight">
					<span className="italic">I create;</span> therefore I am
				</h1>
			</div>

			<div className="text-center fixed bottom-10 left-0 right-0 font-mono uppercase text-[11px] font-semibold">
				<p>Use mouse wheel, arrow keys, or touch to navigate</p>
				<p className=" opacity-60">
					Auto-play resumes after 3 seconds of inactivity
				</p>
			</div>
		</main>
	);
}
