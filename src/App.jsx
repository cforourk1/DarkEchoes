//pull in state from react
import { useState } from "react";
import { episodeList} from "./data";

//function to export episodes and list into use state
export default function App() {
  const [episodes] = useState(episodeList);
  const [selectedEpisode, setSelectedEpisode] = useState();


  /** Detailed information about the selected episode  */
  function EpisodeDetails() {
    if (!selectedEpisode) {
      return (
        <section className="details">
        </section>
      );
    }

    return (
      <div className="detailCard">
        <h2>{selectedEpisode.title}</h2>
        <p>
         <strong>Episode # </strong>{selectedEpisode.id}
        </p>
        <p>
          <strong>Episode Details</strong>:<br></br>{selectedEpisode.description}
        </p>
        <button className="watch">Watch Now</button>
      </div>
    );
  }
 /** List of episodes that a user can select from */
  function SeasonDetails() {
    return (
      <div className="epList">
        <h2>Dark Echoes</h2>
        <p>Please select an episode</p>
          {episodes.map((episode) => (
            <button key={episode.id} onClick={() => setSelectedEpisode(episode)}>
              {episode.title}
            </button>
          ))}
        </div>
    );
  }

  return (
    <>
      <header>
        <h1></h1>
      </header>
      <main>
        <SeasonDetails />
        <EpisodeDetails />
      </main>
    </>
  );
}