import './App.css';

function Navbar() {
  return (
    <nav>
      <h2>IPL TICKETS</h2>
      <div>
        <a href="#matches">Matches</a>
        <a href="#booking">Book Ticket</a>
        <a href="#bookings">My Bookings</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <h1>Experience The Stadium Energy Live!</h1>
      <p>Watch your favourite IPL teams compete. Book your match tickets today!</p>
      <a href="#matches">View Matches</a>
    </section>
  );
}

function MatchCard({ team1, team2, date, venue }) {
  return (
    <div className="match-card">
      <h2>{team1} vs {team2}</h2>
      <p>Date: {date}</p>
      <p>Venue: {venue}</p>
      <button>Book Ticket</button>
    </div>
  );
}

function App() {
  const matches = [
    { team1: 'RCB', team2: 'CSK', date: '15 April 2026', venue: 'Bengaluru' },
    { team1: 'MI', team2: 'KKR', date: '16 April 2026', venue: 'Mumbai' },
    { team1: 'SRH', team2: 'RR', date: '17 April 2026', venue: 'Hyderabad' }
  ];

  return (
    <>
      <Navbar />
      <Hero />
      <section id="matches">
        <h2>Upcoming IPL Matches</h2>
        <div className="match-container">
          {matches.map((match, index) => (
            <MatchCard key={index} {...match} />
          ))}
        </div>
      </section>
      <section id="booking">
        <h2>Book Your Ticket</h2>
        <p>Select your favourite match and book your seat!</p>
      </section>
      <section id="bookings">
        <h2>My Bookings</h2>
      </section>
    </>
  );
}

export default App;