export const getVideos = async () => {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/photos?_limit=24',
  )

  if (!response.ok) {
    throw new Error(
      'Failed to fetch videos',
    )
  }

  const data = await response.json()

  return data.map(item => ({
    id: item.id,

    title: item.title,

    thumbnail: `https://picsum.photos/600/300?random=${item.id}`,

    channelLogo: `https://i.pravatar.cc/50?img=${item.id}`,

    channelName: 'Video Channel',

    views:
      Math.floor(
        Math.random() * 500,
      ) + 'K Views',

    publishedAt: '1 year ago',
  }))
}