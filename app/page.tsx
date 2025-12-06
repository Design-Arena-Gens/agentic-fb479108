'use client';

export default function Home() {
  const hakiTypes = [
    {
      name: "Presence Sensing",
      description: "The basic form of Observation Haki - detecting the presence, location, and number of enemies.",
      level: "Basic to Advanced",
      examples: [
        "Sensing enemies through walls or obstacles",
        "Detecting hidden or invisible opponents",
        "Determining the number of enemies in an area",
        "Tracking movement and location of targets"
      ],
      users: "Sanji, Usopp, Koby, Most Haki users",
      skillType: "Detection"
    },
    {
      name: "Emotion/Intent Sensing",
      description: "Reading the emotions and intentions of others, understanding their state of mind.",
      level: "Intermediate",
      examples: [
        "Sensing hostility or killing intent",
        "Reading emotional states",
        "Understanding true intentions",
        "Detecting lies or deception"
      ],
      users: "Coby (specializes in this), Aisa, Otohime",
      skillType: "Perception"
    },
    {
      name: "Future Sight (Kenbunshoku Advanced)",
      description: "The most advanced form - seeing briefly into the future to predict enemy movements and attacks.",
      level: "Master Level",
      examples: [
        "Seeing seconds into the future",
        "Predicting exact attack trajectories",
        "Anticipating complex combat sequences",
        "Reacting to attacks before they happen"
      ],
      users: "Katakuri, Luffy (post-WCI), Kaido, Shanks",
      skillType: "Precognition"
    },
    {
      name: "Range & Scope",
      description: "The area and distance over which Observation Haki can be effectively used.",
      level: "Varies by User",
      examples: [
        "Enel: Entire Skypiea with Goro Goro no Mi boost",
        "Fujitora: Detecting meteors in space",
        "Coby: Sensing voices across vast distances",
        "Usopp: Sniping from extreme range"
      ],
      users: "Varies - each user has different range",
      skillType: "Range"
    }
  ];

  const characterComparison = [
    {
      character: "Luffy",
      presenceSensing: "Intermediate",
      futuresight: "Advanced",
      range: "Limited",
      specialty: "Future Sight after Katakuri battle, but limited range/presence detection"
    },
    {
      character: "Sanji",
      presenceSensing: "Advanced",
      futuresight: "Basic/None",
      range: "Very Good",
      specialty: "Excellent at detecting and locating enemies over distance"
    },
    {
      character: "Katakuri",
      presenceSensing: "Advanced",
      futuresight: "Master",
      range: "Good",
      specialty: "Perfected Future Sight, can see further ahead than Luffy"
    },
    {
      character: "Fujitora",
      presenceSensing: "Master",
      futuresight: "Unknown",
      range: "Extreme",
      specialty: "Can sense meteors in space, compensates for blindness"
    },
    {
      character: "Coby",
      presenceSensing: "Advanced",
      futuresight: "Basic/None",
      range: "Extreme",
      specialty: "Emotion sensing, heard voices across Marineford"
    }
  ];

  return (
    <div className="container">
      <div className="header">
        <h1>One Piece: Observation Haki Explained</h1>
        <p>Understanding Luffy's Haki in Episode 1012 and the Different Types</p>
      </div>

      <div className="answer-box">
        <h2>Answer to Your Question</h2>
        <p>
          <strong>Yes, you're absolutely correct!</strong> There are different skills within Observation Haki, and they're somewhat independent of each other.
        </p>
        <p>
          <strong>What happened with Luffy in Episode 1012:</strong> Luffy developed <strong>Future Sight</strong> (advanced prediction) after fighting Katakuri, which lets him see a few seconds into the future during combat. However, this is different from <strong>presence detection and tracking</strong>, which is what you need to locate someone like Sanji who's moved to a different location.
        </p>
        <p>
          Think of it like this: Future Sight is like having a crystal ball that shows you what's about to happen right in front of you in battle, while presence sensing is like having a radar that tells you where people are over a large area. Luffy trained the "crystal ball" extensively with Katakuri, but his "radar" range is still limited.
        </p>
        <p>
          <strong>Sanji</strong>, on the other hand, specializes in the detection/tracking aspect of Observation Haki - he's excellent at sensing presences and locations over distance, which is why he's often the scout. <strong>Jinbei</strong> also has strong area sensing abilities, which is why Luffy relies on him for tracking in this situation.
        </p>
        <p>
          It's similar to how someone might be great at chess (tactical prediction) but poor at finding their keys (detection/location) - they're related but different skills!
        </p>
      </div>

      <div className="comparison-table">
        <h2>Character Observation Haki Comparison</h2>
        <table>
          <thead>
            <tr>
              <th>Character</th>
              <th>Presence Sensing</th>
              <th>Future Sight</th>
              <th>Range</th>
              <th>Specialty</th>
            </tr>
          </thead>
          <tbody>
            {characterComparison.map((char, index) => (
              <tr key={index}>
                <td><strong>{char.character}</strong></td>
                <td><span className={`level-indicator level-${char.presenceSensing.toLowerCase()}`}>{char.presenceSensing}</span></td>
                <td><span className={`level-indicator level-${char.futuresight.toLowerCase().replace('/', '-')}`}>{char.futuresight}</span></td>
                <td><span className={`level-indicator level-${char.range.toLowerCase()}`}>{char.range}</span></td>
                <td>{char.specialty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid">
        {hakiTypes.map((type, index) => (
          <div key={index} className="card">
            <h3>{type.name}</h3>
            <p><strong>Description:</strong> {type.description}</p>
            <p><strong>Level:</strong> {type.level}</p>
            <p><strong>Examples:</strong></p>
            <ul>
              {type.examples.map((example, i) => (
                <li key={i}>{example}</li>
              ))}
            </ul>
            <p><strong>Notable Users:</strong> {type.users}</p>
            <span className="skill-type">{type.skillType}</span>
          </div>
        ))}
      </div>

      <div className="answer-box" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
        <h2>Key Takeaway</h2>
        <p>
          Observation Haki has multiple specialized applications, and users can be strong in one aspect while being average or weak in others. Luffy's Future Sight doesn't automatically make him good at long-range detection or tracking - those are separate skills that require their own training and natural aptitude.
        </p>
        <p>
          This is why we see specialists like Sanji (tracking/detection), Coby (emotion sensing), and Katakuri (future sight) who excel in different aspects of the same fundamental ability.
        </p>
      </div>
    </div>
  );
}
