export function buildMusicSearchLinks(searchKeywords) {
  const query = typeof searchKeywords === 'string' ? searchKeywords.trim() : ''

  if (!query) return []

  const encodedQuery = encodeURIComponent(query)

  return [
    {
      platform: 'youtube',
      label: 'YouTube',
      url: `https://www.youtube.com/results?search_query=${encodedQuery}`
    },
    {
      platform: 'spotify',
      label: 'Spotify',
      url: `https://open.spotify.com/search/${encodedQuery}`
    },
    {
      platform: 'netease',
      label: '网易云音乐',
      url: `https://music.163.com/#/search/m/?s=${encodedQuery}`
    }
  ]
}
