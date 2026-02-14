import Section from '../components/Section'
import Separator from '../components/Separator'

const Home = () => {
	return (
		<div className='main'>
			<Section
				redirection={'particle-simulation'}
				top={'85%'}
				left={'100%'}
				background={'orange'}
			>Particle Simulation</Section>

			<Separator />

			<Section
				redirection={'flight'}
				top={'90%'}
				left={'10%'}
				background={'green'}
			>Flight</Section>

			<Separator />

			<Section
				redirection={'messages'}
				top={'2rem'}
				left={'50%'}
				background={'gray'}
			>Messages</Section>

			<Separator />

			<Section
				redirection={'playground'}
				top={'0'}
				left={'0'}
				background={'blue'}
			>Playground</Section>

			<Separator />

			<Section
				redirection={'flappy-bird'}
				top={'2rem'}
				left={'100%'}
				background={'purple'}
			>Flappy-bird</Section>
		</div>
	)
}

export default Home