import { useScrollStore } from '@store/scroll.store'

const Logo = () => {
	const { scrollToSection } = useScrollStore()

	return (
		<button
			type="button"
			className="text-left cursor-pointer select-none flex items-center gap-3"
			onClick={() => scrollToSection('root')}
		>
			<img
				src="/ce-logo.svg"
				alt=""
				width={48}
				height={48}
				className="h-10 w-auto md:h-12 object-contain"
			/>

			<span className="ce-wordmark leading-[110%] font-bold uppercase text-red-600 text-[16px] md:text-[20px]">
				Collision <br /> Experts
			</span>
		</button>
	)
}

export default Logo
