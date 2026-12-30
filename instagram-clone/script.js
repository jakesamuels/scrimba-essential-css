const posts = [
  {
    avatar: "./images/avatar-vangogh.jpg",
    fullName: "Vincent van Gogh",
    location: "Zudert, Netherlands",
    postImg: "./images/post-vangogh.jpg",
    likes: "21,492",
    commentAuthor: "vincey1853",
    comment: "just took a few mushrooms lol",
  },
  {
    avatar: "./images/avatar-courbet.jpg",
    fullName: "Gustave Courbet",
    location: "Ornans, France",
    postImg: "./images/post-courbet.jpg",
    likes: "12,502",
    username: "gus1819",
    comment: "i'm feeling a bit stressed tbh",
  },
  {
    avatar: "./images/avatar-ducreux.jpg",
    fullName: "Joseph Ducreux",
    location: "Paris, France",
    postImg: "./images/post-ducreux.jpg",
    likes: "15,137",
    username: "jd1735",
    comment:
      "gm friends! which coin are YOU stacking up today?? post below and WAGM!!",
  },
];

const postsContainer = document.getElementById("posts-container");

function createPost(user) {
  return `
    <div class="post-card">
      <header class="post-header">
        <img
          src=${user.avatar}
          alt="Post users avatar"
          class="post-avatar"
        />

        <div class="post-user-info">
          <p class="post-author-name">${user.fullName}</p>
          <p class="post-location">${user.location}</p>
        </div>
      </header>

      <img src=${user.postImg} alt="" class="post-image" />

      <div class="post-footer">
        <div class="post-actions">
          <img
            src="./images/icon-heart.png"
            alt="Heart icon"
            class="post-action-icon"
          />
          <img
            src="./images/icon-comment.png"
            alt="Comment icon"
            class="post-action-icon"
          />
          <img
            src="./images/icon-dm.png"
            alt="Direct message icon"
            class="post-action-icon"
          />
        </div>

        <p class="post-likes">${user.likes} likes</p>

        <p class="post-comment">
          <span class="post-comment-author">${user.username}</span> ${user.comment}
        </p>
      </div>
    </div>`;
}

function renderPosts() {
  let postsStr = "";

  for (let i = 0; i < posts.length; i++) {
    postsStr += createPost(posts[i]);
  }

  postsContainer.innerHTML = postsStr;
}

renderPosts();
