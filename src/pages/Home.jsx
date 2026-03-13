import Container from '../shared/Container';
import pokeBallImg from '../assets/Ball.PNG';

const Home = () => {
  return (
    <Container title="Welcome, Trainer!">
      <div style={{ textAlign: 'center', padding: '20px' }}>
        <img 
          src={pokeBallImg} 
          alt="Pokeball" 
          style={{ width: '100px' }}
        />
        <p>This is your personal Pokémon Journal.</p>
        <p>Browse the Pokédex to find Pokémon and log your catches to your Airtable database!</p>
      </div>
    </Container>
  );
};

export default Home; 