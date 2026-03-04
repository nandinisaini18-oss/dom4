var reels = [
  {
    username: "Aarav Sharma",
    profilePic: "https://i.pravatar.cc/150?img=1",
    description: "Exploring nature! 🌿✨",
    likes: 1200,
    comments: 210,
    shares: 45,
    video: "./7565637-hd_1080_1920_25fps.mp4"
  },
  {
    username: "Meera Gupta",
    profilePic: "https://i.pravatar.cc/150?img=2",
    description: "Quick recipe for pasta lovers 🍝",
    likes: 3400,
    comments: 420,
    shares: 130,
    video: "./8371594-uhd_2160_4096_25fps.mp4"
  },
  {
    username: "Rohan Verma",
    profilePic: "https://i.pravatar.cc/150?img=3",
    description: "Workout motivation 💪🔥",
    likes: 2500,
    comments: 300,
    shares: 60,
    video: "./8604914-hd_1080_1920_30fps.mp4"
  },
  {
    username: "Isha Singh",
    profilePic: "https://i.pravatar.cc/150?img=4",
    description: "Sunset vibes 🌅❤️",
    likes: 1800,
    comments: 195,
    shares: 40,
    video: "./13303232_1080_1920_60fps.mp4"
  },
  {
    username: "Kabir Arora",
    profilePic: "https://i.pravatar.cc/150?img=5",
    description: "Learning guitar chords 🎸",
    likes: 2200,
    comments: 260,
    shares: 70,
    video: "./14829823_1080_1920_60fps.mp4"
  },
  {
    username: "Simran Kaur",
    profilePic: "https://i.pravatar.cc/150?img=6",
    description: "Street fashion lookbook 👗🔥",
    likes: 4100,
    comments: 520,
    shares: 160,
    video: "./14838770_1080_1920_30fps.mp4"
  },
  {
    username: "Aditya Mehta",
    profilePic: "https://i.pravatar.cc/150?img=7",
    description: "Coding never stops 👨‍💻⚡",
    likes: 3050,
    comments: 370,
    shares: 88,
    video: "./14852301_1440_2560_30fps.mp4"
  },
  {
    username: "Tanya Kapoor",
    profilePic: "https://i.pravatar.cc/150?img=8",
    description: "Morning coffee & peace ☕🌼",
    likes: 1700,
    comments: 190,
    shares: 33,
    video: "./14853479_2160_3840_30fps.mp4"
  },
  {
    username: "Dev Rathore",
    profilePic: "https://i.pravatar.cc/150?img=9",
    description: "Car spotting day 🚗🔥",
    likes: 4700,
    comments: 610,
    shares: 214,
    video: "./17982228-uhd_2160_3840_40fps.mp4"
  },
  {
    username: "Khushi Jain",
    profilePic: "https://i.pravatar.cc/150?img=10",
    description: "Dancing is my therapy 💃❤️",
    likes: 5200,
    comments: 750,
    shares: 340,
    video: "./18468563-hd_1080_1920_24fps.mp4"
  }
];
var section = document.querySelector('section')
var sum = ''
reels.forEach(function(elem){
    sum += `<div class="all-reels">
             <div class="reel">
                 <video autoplay muted loop playsinline src="${elem.video}"></video>
                <div class="right">
                    <i class="ri-heart-3-line"></i>
                    <h6>${elem.likes}</h6>
                    <i class="ri-chat-1-line"></i>
                    <h6>${elem.comments}</h6>
                    <i class="ri-share-line"></i>
                    <h6>${elem.shares}</h6>
                    <i class="ri-more-2-fill"></i>
                </div>
                <div class="bottom">
                    <img src="${elem.profilePic}" alt="">
                    <h1>${elem.username}</h1>
                    <button>Follow</button> 
                    <h2>${elem.description}</h2>
                </div>
            </div>`
    
})
section.innerHTML = sum;