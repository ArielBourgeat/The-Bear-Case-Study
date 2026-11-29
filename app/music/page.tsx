"use client";

import { useState } from "react";
import { soundtracks } from "@/data/soundtracks";
import { MaskedHero } from "@/components/masked-hero";
import { asset } from "@/lib/asset";

function clock(percent: number, label: string) {
  const [minutes, seconds] = label.split(":").map(Number);
  if (!Number.isFinite(minutes) || !Number.isFinite(seconds)) return "0:00";
  const total = minutes * 60 + seconds;
  const now = Math.round((percent / 100) * total);
  return `${Math.floor(now / 60)}:${String(now % 60).padStart(2, "0")}`;
}

export default function MusicPage() {
  const [open, setOpen] = useState(soundtracks[0].id);
  const [seasonId, setSeasonId] = useState(soundtracks[0].id);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const season = soundtracks.find((item) => item.id === seasonId) ?? soundtracks[0];
  const track = season.tracks[current] ?? season.tracks[0];

  return (
    <>
      <MaskedHero
        lines={["Music"]}
        image="/media/soundtracks/landing-soundtracks.jpg"
        cue
        label="Music"
      />
      <img className="notes-photo" src={asset("/media/soundtracks/notes-image.jpg")} alt="A lined note that reads Every second counts!" />
      <section className="notebook" aria-label="Soundtrack notes">
        <p className="notes-label">Notes</p>
        {soundtracks.map((item) => {
          const expanded = open === item.id;
          return (
            <div className="season-block" key={item.id}>
              <button
                type="button"
                className="season-row"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? "" : item.id)}
              >
                {item.label}
              </button>
              {expanded ? (
                <div className="season-panel">
                  <img src={asset(item.image)} alt={item.alt} />
                  <div>
                    <p className="track-head">{item.tracks.length} tracks</p>
                    <p className="track-note">{item.note}</p>
                    <div className="track-list">
                      {item.tracks.map((song, index) => (
                        <button
                          type="button"
                          key={`${item.id}-${song.title}-${index}`}
                          className={`track ${item.id === seasonId && index === current ? "is-current" : ""}`}
                          onClick={() => {
                            setSeasonId(item.id);
                            setCurrent(index);
                            setPlaying(false);
                            setProgress(0);
                          }}
                        >
                          <strong>{song.title}</strong>
                          <em>{song.artist}</em>
                          <b>{song.time ?? "—"}</b>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </section>

      <section className="player" aria-label="Player">
        <div className="player-top">
          <p>
            <strong>{track.title}</strong>
            <span>{track.artist}</span>
          </p>
          <div className="player-controls">
            <button
              type="button"
              className={playing ? "icon-pause" : "icon-play"}
              aria-label={playing ? "Pause" : "Play"}
              onClick={() => setPlaying((value) => !value)}
            />
            <span>
              {track.time ? `${clock(progress, track.time)} / ${track.time}` : season.label}
            </span>
          </div>
        </div>
        <label className="scrub">
          <span className="sr-only">Progress</span>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            aria-valuetext={`${progress} percent`}
            onChange={(event) => setProgress(Number(event.target.value))}
          />
        </label>
        <p className="player-note">The audio files go here when you add them. This list is the soundtrack for each season.</p>
      </section>

      <footer className="photo-footer">
        <img src={asset("/media/soundtracks/footer-soundtracks.jpg")} alt="The kitchen crew in black and white" />
        <p>The Bear</p>
      </footer>
    </>
  );
}
