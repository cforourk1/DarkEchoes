import { useState } from "react";
import { episodeList } from "./data";

export default function App() {
const [episodes] = useState(episodeList);
const [selectedEpisode, setSelectedEpisode] = useState();

function EpisodeDetails () {
  if (!selectedEpisode) {
    return (
      <section className="details">
        <h2>Episode Details</h2>
        <p>Select an episode to learn more</p>
      </section>
    );
  }

  return (
      <section className="details">
        <h2>{selectedEpisode.title}</h2>
        <p>
         <strong>Episode Number</strong>{selectedEpisode.id}
        </p>
        <p>
          <strong>Episode Details</strong>{selectedEpisode.description}
        </p>
      </section>
    );
  }

function SeasonList() {
  return (
    <section className="SeasonList">
      <h2>Episode List</h2>
      <ul className= "SeasonList">
        {episodes.map((episode) => (
          <li key={episode.id} onClick = {() => setSelectedEpisode(episode)}>
            {episode.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

return (
  <>
    <header>
      <h1></h1>
    </header>
    <main>
      <SeasonList />
      <EpisodeDetails />
    </main>
    </>
  );
}