const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const dataFile = path.join(__dirname, 'details.txt');

// Initialize data file if it doesn't exist
if (!fs.existsSync(dataFile)) {
  const initialData = {
    users: [
      {
        id: '1',
        username: 'rahul_kumar',
        email: 'rahul@example.com',
        displayName: 'Rahul Kumar',
        avatar: 'https://i.pravatar.cc/150?img=1',
        bio: 'Developer & Tech Enthusiast',
        followers: ['2', '3', '4'],
        following: ['2', '3'],
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        username: 'ananya_sharma',
        email: 'ananya@example.com',
        displayName: 'Ananya Sharma',
        avatar: 'https://i.pravatar.cc/150?img=2',
        bio: 'Photography & Travel',
        followers: ['1', '3', '4'],
        following: ['1', '4'],
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        username: 'arjun_verma',
        email: 'arjun@example.com',
        displayName: 'Arjun Verma',
        avatar: 'https://i.pravatar.cc/150?img=3',
        bio: 'Designer & Creator',
        followers: ['1', '2'],
        following: ['1', '2', '4'],
        createdAt: new Date().toISOString()
      },
      {
        id: '4',
        username: 'priya_patel',
        email: 'priya@example.com',
        displayName: 'Priya Patel',
        avatar: 'https://i.pravatar.cc/150?img=4',
        bio: 'Content Creator',
        followers: ['1', '2', '3'],
        following: ['1', '2'],
        createdAt: new Date().toISOString()
      }
    ],
    posts: [
      {
        id: '1',
        userId: '1',
        content: 'Just launched my new project! 🚀',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=500&fit=crop',
        likes: ['2', '3', '4'],
        comments: [
          { id: '1', userId: '2', text: 'Looks amazing!', createdAt: new Date().toISOString() }
        ],
        createdAt: new Date(Date.now() - 3600000).toISOString()
      },
      {
        id: '2',
        userId: '2',
        content: 'Beautiful sunset today 🌅',
        image: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=500&h=500&fit=crop',
        likes: ['1', '3'],
        comments: [],
        createdAt: new Date(Date.now() - 7200000).toISOString()
      },
      {
        id: '3',
        userId: '3',
        content: 'New design system is ready! 🎨',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=500&fit=crop',
        likes: ['1', '2', '4'],
        comments: [
          { id: '2', userId: '1', text: 'Perfect design!', createdAt: new Date().toISOString() }
        ],
        createdAt: new Date(Date.now() - 86400000).toISOString()
      }
    ]
  };
  fs.writeFileSync(dataFile, JSON.stringify(initialData, null, 2));
  console.log('✅ details.txt created with sample data');
}

// Helper functions
const readData = () => {
  try {
    const rawData = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(rawData);
  } catch (error) {
    console.error('Error reading data:', error);
    return { users: [], posts: [] };
  }
};

const writeData = (data) => {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing data:', error);
  }
};

// Routes

// Get all posts
app.get('/api/posts', (req, res) => {
  try {
    const data = readData();
    const postsWithUser = data.posts.map(post => {
      const user = data.users.find(u => u.id === post.userId);
      return {
        ...post,
        user: {
          id: user.id,
          username: user.username,
          displayName: user.displayName,
          avatar: user.avatar
        }
      };
    }).reverse();
    res.json(postsWithUser);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});

// Get single post
app.get('/api/posts/:id', (req, res) => {
  try {
    const data = readData();
    const post = data.posts.find(p => p.id === req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    const user = data.users.find(u => u.id === post.userId);
    res.json({ ...post, user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch post' });
  }
});

// Create post
app.post('/api/posts', (req, res) => {
  try {
    const { userId, content, image } = req.body;
    const data = readData();
    
    const newPost = {
      id: Date.now().toString(),
      userId,
      content,
      image: image || null,
      likes: [],
      comments: [],
      createdAt: new Date().toISOString()
    };
    
    data.posts.push(newPost);
    writeData(data);
    
    const user = data.users.find(u => u.id === userId);
    res.status(201).json({ ...newPost, user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create post' });
  }
});

// Like post
app.post('/api/posts/:id/like', (req, res) => {
  try {
    const { userId } = req.body;
    const data = readData();
    const post = data.posts.find(p => p.id === req.params.id);
    
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    const likeIndex = post.likes.indexOf(userId);
    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
    } else {
      post.likes.push(userId);
    }
    
    writeData(data);
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Failed to like post' });
  }
});

// Add comment
app.post('/api/posts/:id/comment', (req, res) => {
  try {
    const { userId, text } = req.body;
    const data = readData();
    const post = data.posts.find(p => p.id === req.params.id);
    
    if (!post) return res.status(404).json({ error: 'Post not found' });
    
    const comment = {
      id: Date.now().toString(),
      userId,
      text,
      createdAt: new Date().toISOString()
    };
    
    post.comments.push(comment);
    writeData(data);
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

// Get all users
app.get('/api/users', (req, res) => {
  try {
    const data = readData();
    res.json(data.users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get single user
app.get('/api/users/:id', (req, res) => {
  try {
    const data = readData();
    const user = data.users.find(u => u.id === req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Follow user
app.post('/api/users/:id/follow', (req, res) => {
  try {
    const { currentUserId } = req.body;
    const data = readData();
    
    const targetUser = data.users.find(u => u.id === req.params.id);
    const currentUser = data.users.find(u => u.id === currentUserId);
    
    if (!targetUser || !currentUser) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const followIndex = currentUser.following.indexOf(req.params.id);
    if (followIndex > -1) {
      currentUser.following.splice(followIndex, 1);
      const followerIndex = targetUser.followers.indexOf(currentUserId);
      if (followerIndex > -1) {
        targetUser.followers.splice(followerIndex, 1);
      }
    } else {
      currentUser.following.push(req.params.id);
      targetUser.followers.push(currentUserId);
    }
    
    writeData(data);
    res.json({ currentUser, targetUser });
  } catch (error) {
    res.status(500).json({ error: 'Failed to follow user' });
  }
});

// Get suggested users
app.get('/api/users/:id/suggested', (req, res) => {
  try {
    const data = readData();
    const user = data.users.find(u => u.id === req.params.id);
    
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const suggested = data.users.filter(u => 
      u.id !== req.params.id && !user.following.includes(u.id)
    ).slice(0, 5);
    
    res.json(suggested);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch suggested users' });
  }
});

// Get trending
app.get('/api/trending', (req, res) => {
  try {
    const trending = [
      { id: 1, hashtag: '#WebDevelopment', count: 12500 },
      { id: 2, hashtag: '#JavaScript', count: 8700 },
      { id: 3, hashtag: '#ReactJS', count: 7100 },
      { id: 4, hashtag: '#NodeJS', count: 5900 }
    ];
    res.json(trending);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch trending' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 RAS Social Media Backend Running`);
  console.log(`📍 Server: http://localhost:${PORT}`);
  console.log(`💾 Database: details.txt`);
  console.log(`✅ Ready for frontend connection\n`);
});
