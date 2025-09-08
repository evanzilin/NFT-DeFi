export type MenuType = 'users' | 'collections' | 'nft';
export type LeaderboardMetric = "all_stars" | "volume" | "level";

export type LeaderboardItemType = {
    rank: number;
    star?: number;
    level?: number;
    name: string;
    value: number;
    address: string;
    avatar?: string;
  }

  export const myLeaderboardData: Record<string, LeaderboardItemType> = {
    'users': 
      { rank: 1,star: 250, level: 100, name: 'Crypto Punk', value: 112, address: '0x1234...5678', avatar: '/assets/avatar.png' },
      'collections': 
      { rank: 1,star: 250, level: 100, name: 'Crypto Punk', value: 112, address: '0x1234...5678', avatar: '/assets/avatar.png' },
      'nft': 
      { rank: 1,star: 250, level: 100, name: 'Crypto Punk', value: 112, address: '0x1234...5678', avatar: '/assets/avatar.png' }
  }

  export const leaderboardData: Record<string, LeaderboardItemType[]> = {
    'users': [
      { rank: 1,star: 250, level: 100, name: 'Crypto Punk', value: 112, address: '0x1234...5678', avatar: '/assets/avatar.png' },
      { rank: 2, star: 210, level: 90, name: 'Bored Ape', value: 97, address: '0x8765...4321', avatar: '/assets/avatar2.png' },
      { rank: 3, star: 200, level: 80, name: 'Doodles', value: 64, address: '0x2468...1357', avatar: '/assets/avatar3.png' },
      { rank: 4, star: 120, level: 70, name: 'Azuki', value: 38, address: '0x1357...2468', avatar: '/assets/avatar.png' },
      { rank: 5, star: 110, level: 60, name: 'CloneX', value: 20, address: '0x9876...5432', avatar: '/assets/avatar2.png' },
      { rank: 6, star: 100, level: 50, name: 'Crypto Punk', value: 112, address: '0x1234...5678', avatar: '/assets/avatar.png' },
      { rank: 7, star: 90, level: 40, name: 'Bored Ape', value: 97, address: '0x8765...4321', avatar: '/assets/avatar2.png' },
      { rank: 8, star: 80, level: 30, name: 'Doodles', value: 64, address: '0x2468...1357', avatar: '/assets/avatar3.png' },
      { rank: 9, star: 70, level: 20, name: 'Azuki', value: 38, address: '0x1357...2468', avatar: '/assets/avatar.png' },
      { rank: 10, star: 60, level: 10, name: 'CloneX', value: 20, address: '0x9876...5432', avatar: '/assets/avatar2.png' }
    ],
    'collections': [
      { rank: 1,star: 250, level: 100, name: 'Azuki', value: 1245, address: '0x1357...2468', avatar: '/assets/avatar3.png' },
      { rank: 2, star: 210, level: 90, name: 'Doodles', value: 987, address: '0x2468...1357', avatar: '/assets/avatar.png' },
      { rank: 3, star: 200, level: 80, name: 'Crypto Punk', value: 856, address: '0x1234...5678', avatar: '/assets/avatar2.png' },
      { rank: 4, star: 120, level: 70, name: 'Bored Ape', value: 754, address: '0x8765...4321', avatar: '/assets/avatar3.png' },
      { rank: 5, star: 110, level: 60, name: 'CloneX', value: 623, address: '0x9876...5432', avatar: '/assets/avatar.png' },
    ],
    'nft': [
      { rank: 1, star: 250, level: 100, name: 'User#1234', value: 122, address: '0x5678...1234', avatar: '/assets/avatar2.png' },
      { rank: 2, star: 210, level: 90, name: 'User#5678', value: 100, address: '0x1234...5678', avatar: '/assets/avatar3.png' },
      { rank: 3, star: 200, level: 80, name: 'User#9012', value: 80, address: '0x9012...3456', avatar: '/assets/avatar.png' },
      { rank: 4, star: 120, level: 70, name: 'User#3456', value: 60, address: '0x3456...7890', avatar: '/assets/avatar2.png' },
      { rank: 5, star: 110, level: 60, name: 'User#7890', value: 40, address: '0x7890...1234', avatar: '/assets/avatar3.png' },
    ]
  }