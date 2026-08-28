const JAMENDO_CLIENT_ID = 'c9bf3604'; // <-- paste your real client_id here

const JAMENDO_MODULE = {
    id: 'jamendo-source',
    name: 'Jamendo',
    version: '1.0.0',
    labels: ['CC', 'FREE'],

    searchTracks: async (query, limit) => {
        const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&search=${encodeURIComponent(query)}&limit=${limit}`;
        const res = await fetch(url);
        const data = await res.json();

        const tracks = data.results.map(item => ({
            id: item.id,
            title: item.name,
            artist: item.artist_name,
            album: item.album_name,
            duration: item.duration,
            albumCover: item.album_image,
            // Jamendo gives us the playable URL directly in search results
            _directAudioUrl: item.audio
        }));

        return { tracks, total: tracks.length };
    },

    getTrackStreamUrl: async (trackId, quality) => {
        // Jamendo doesn't need a second lookup for most cases —
        // but if you only stored the id, fetch the track again here:
        const url = `https://api.jamendo.com/v3.0/tracks/?client_id=${JAMENDO_CLIENT_ID}&format=json&id=${trackId}`;
        const res = await fetch(url);
        const data = await res.json();
        const track = data.results[0];

        return {
            streamUrl: track.audio,
            track: {
                id: trackId,
                audioQuality: 'HIGH' // Jamendo streams are typically MP3 ~192kbps
            }
        };
    }
};

module.exports = JAMENDO_MODULE;