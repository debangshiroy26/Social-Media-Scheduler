import axios from "axios";

let cachedToken = { value: "", expiresAt: 0 };

// App-only token (Client Credentials flow), cached until shortly before it expires
const getSpotifyToken = async (): Promise<string> => {
  if (cachedToken.value && Date.now() < cachedToken.expiresAt) {
    return cachedToken.value;
  }
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;
  if (!id || !secret) {
    throw new Error(
      "Spotify credentials are missing. Add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to server/.env.",
    );
  }
  const { data } = await axios.post(
    "https://accounts.spotify.com/api/token",
    "grant_type=client_credentials",
    {
      headers: {
        Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
    },
  );
  cachedToken = {
    value: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  };
  return cachedToken.value;
};

export const searchSpotifyTracks = async (
  query: string,
  limit = 10,
  broaden = true,
) => {
  const token = await getSpotifyToken();
  const { data } = await axios.get("https://api.spotify.com/v1/search", {
    params: { q: query, type: "track", limit },
    headers: { Authorization: `Bearer ${token}` },
  });
  let items: any[] = data.tracks?.items || [];

  // Narrow keyword queries can return only a few tracks, so top up with a
  // broader search on the first two keywords.
  const broader = query.split(/\s+/).slice(0, 2).join(" ");
  if (broaden && items.length < limit && broader && broader !== query) {
    const more = await axios.get("https://api.spotify.com/v1/search", {
      params: { q: broader, type: "track", limit },
      headers: { Authorization: `Bearer ${token}` },
    });
    const seen = new Set(items.map((t) => t.id));
    items = [
      ...items,
      ...(more.data.tracks?.items || []).filter((t: any) => !seen.has(t.id)),
    ].slice(0, limit);
  }

  const tracks = items.map((t: any) => ({
    id: t.id,
    name: t.name,
    artists: t.artists.map((a: any) => a.name).join(", "),
    album: t.album?.name || "",
    image: t.album?.images?.at(-1)?.url || "",
    url: t.external_urls?.spotify || "",
    durationMs: t.duration_ms,
    previewUrl: t.preview_url || "",
  }));

  // New Spotify apps no longer receive preview_url, so attach a public
  // 30-second preview when one can be matched by title and artist.
  await Promise.all(
    tracks.map(async (track) => {
      if (track.previewUrl) return;
      track.previewUrl = await findPreviewUrl(track.name, track.artists);
    }),
  );

  return tracks;
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "");

const findPreviewUrl = async (name: string, artists: string) => {
  const artist = artists.split(",")[0]?.trim() || "";
  const term = `${name} ${artist}`.trim();
  try {
    const res = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=8`,
    );
    if (!res.ok) return "";
    const data: any = await res.json();
    const wantName = normalize(name);
    const wantArtist = normalize(artist);
    const candidates = (data.results || []).filter((track: any) => {
      const trackArtist = normalize(track.artistName || "");
      const artistOk =
        !wantArtist ||
        trackArtist.includes(wantArtist) ||
        wantArtist.includes(trackArtist);
      return artistOk && track.previewUrl;
    });
    const exact = candidates.find(
      (track: any) => normalize(track.trackName || "") === wantName,
    );
    const close = candidates.find((track: any) => {
      const trackName = normalize(track.trackName || "");
      return (
        trackName.startsWith(wantName) ||
        wantName.startsWith(trackName)
      );
    });
    return exact?.previewUrl || close?.previewUrl || "";
  } catch {
    return "";
  }
};
