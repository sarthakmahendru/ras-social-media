<<<<<<< HEAD
# 🚀 RAS Social Media - Quick Start Guide

Complete social media platform with HTML, CSS, JavaScript frontend and Node.js backend!

---

## 📁 Project Structure

```
ras_social_media/
├── backend/
│   ├── server.js          (Express API server)
│   ├── package.json       (Dependencies)
│   └── details.txt        (Text file database)
│
├── frontend/
│   └── index.html         (Complete web app)
│
└── README.md
```

---

## ⚡ Quick Start (3 Steps)

### Step 1: Install Backend Dependencies
```bash
cd ras_social_media/backend
npm install
```

### Step 2: Start Backend Server
```bash
npm start
```

You should see:
```
🚀 RAS Social Media Backend Running
📍 Server: http://localhost:3000
💾 Database: details.txt
✅ Ready for frontend connection
```

**Keep this terminal open!**

### Step 3: Open Frontend
```bash
cd ras_social_media/frontend
# Then open index.html in your browser
# Or use: npx http-server
```

Go to: `http://localhost:8000` (if using http-server)

---

## 🎯 Features

✅ Create posts with images
✅ Like/unlike posts
✅ Add comments to posts
✅ Follow/unfollow users
✅ See suggested users
✅ View trending hashtags
✅ Beautiful modern UI
✅ Responsive design

---

## 📊 Database (details.txt)

All data stored in text file with JSON format:

```
{
  "users": [ ... user data ... ],
  "posts": [ ... post data with comments ... ]
}
```

**Includes:**
- User profiles (4 sample users)
- Posts with images
- Comments on posts
- Followers/Following lists

---

## 🔌 API Endpoints

Backend runs on: `http://localhost:3000`

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create post
- `POST /api/posts/:id/like` - Like post
- `POST /api/posts/:id/comment` - Add comment

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user
- `GET /api/users/:id/suggested` - Get suggestions
- `POST /api/users/:id/follow` - Follow user

### Trending
- `GET /api/trending` - Get trending hashtags

---

## 🎨 UI Features

- Modern gradient design
- Purple & pink theme
- Responsive layout
- Smooth animations
- Easy navigation
- Beautiful cards

---

## 📝 Default Users

You can login as any of these users (change `currentUserId` in frontend):

1. **Rahul Kumar** (ID: 1) - Developer
2. **Ananya Sharma** (ID: 2) - Photographer
3. **Arjun Verma** (ID: 3) - Designer
4. **Priya Patel** (ID: 4) - Content Creator

---

## 🔧 Troubleshooting

**Backend won't start?**
- Make sure Node.js is installed
- Run: `npm install` first
- Check if port 3000 is available

**Frontend won't connect?**
- Start backend first
- Check API URL: `http://localhost:3000/api`
- Check browser console (F12)

**Want to reset data?**
- Delete `details.txt`
- Restart backend
- Fresh data will be created

---

## 💡 Tips

- Keep both terminal and browser open
- Use Ctrl+Shift+R to refresh browser cache
- Check DevTools (F12) for any errors
- All data saves to details.txt automatically

---

## 📚 Technology Stack

**Frontend:**
- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome Icons

**Backend:**
- Node.js
- Express.js
- File system (fs) for data storage

**Database:**
- Text file (details.txt)
- JSON format

---

## 🎉 Ready to Go!

Your RAS Social Media app is complete and ready to use!

Enjoy! 🚀
=======
# ras-social-media
>>>>>>> f693a1186a08eddc37708f876f24265da3bc595b
