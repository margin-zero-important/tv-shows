import { getShowData, getEpisodeList } from "./services/tvmaze.js";

const ID = "30";

const show = await getShowData(ID);
const seasons = await getEpisodeList(ID);

const $header = document.querySelector("header");
const $episodes = document.querySelector(".episodes");
$header.setHTMLUnsafe(/* html */ `
  <img class="poster" src="${show.image}">
  <h1>${show.name}</h1>
`);

// Cada episodio
const createEpisodeHTML = (episode) => {
  return /* html */`
    <div 
      class="episode episode-${episode.number} rating-${Math.floor(episode.rating)}" 
    >
      ${episode.rating}
    </div>
  `;
};

// Cada temporada (data = array de episodios, number = temporada)
const createSeasonHTML = (data, number) => {
  // Convierte el array de episodios en un solo string de HTML
  const episodesHTML = data.map(episode => createEpisodeHTML(episode)).join('');

  return /* html */`
    <article class="season">
      <header class="season-header">T${number}</header>
      
      <div class="season-episodes">
        ${episodesHTML}
      </div>
    </article>
  `;
};

// Recorre cada temporada y llama a createSeasonHTML
const list = Object.values(seasons).map((season, index) => createSeasonHTML(season, index + 1));
$episodes.setHTMLUnsafe(list.join(""));
